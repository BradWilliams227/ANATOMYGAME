'use strict';

// Pure rules are shared by the browser and dependency-free Node tests.
const RULES = (() => {
  const ROUND_SIZE = 6;
  const MIN_LEVEL_POOL = 8;
  const DAILY_SECONDS = 25;
  const localDayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const areaIds = (ids) => [...new Set(ids)].sort();
  const dailyKey = (date, areas) => `anat-oops:v5:daily:${date}:${areaIds(areas).join('+')}`;
  const poolKey = (area, level) => `${area}:${level}`;
  const levelPool = (bank, area, level) => bank.filter((q) => q.area === area && q.level === level);
  const dailyPool = (bank, areas) => bank.filter((q) => areas.includes(q.area));
  const reviewPool = (bank, levels) => bank.filter((q) => levels[poolKey(q.area, q.level)]?.attempted === true);

  function shuffle(items, random = Math.random) {
    const sorted = [...items];
    for (let i = sorted.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
    }
    return sorted;
  }
  function seedRandom(seed) {
    let state = 2166136261;
    for (const ch of seed) state = Math.imul(state ^ ch.charCodeAt(0), 16777619);
    return () => {
      state = (state + 0x6D2B79F5) | 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // One per nonempty group per pass, keeping mixed rounds genuinely mixed.
  function mixedSet(pool, groupBy, random) {
    if (pool.length < ROUND_SIZE) return [];
    const groups = new Map();
    for (const q of shuffle(pool, random)) {
      const group = groupBy(q);
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(q);
    }
    const picked = [];
    while (picked.length < ROUND_SIZE) {
      for (const group of groups.values()) {
        if (group.length) picked.push(group.shift());
        if (picked.length === ROUND_SIZE) break;
      }
    }
    return shuffle(picked, random);
  }
  function dailySet(bank, date, areas) {
    const random = seedRandom(dailyKey(date, areas));
    const pool = dailyPool(bank, areas).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    return mixedSet(pool, (q) => q.area, random);
  }
  function trainingSet(pool, previous = [], random = Math.random) {
    if (pool.length < MIN_LEVEL_POOL) return [];
    const deck = shuffle(pool, random);
    const picked = deck.slice(0, ROUND_SIZE);
    const prior = new Set(previous);
    if (prior.size === ROUND_SIZE && picked.every((q) => prior.has(q.id))) {
      picked[Math.floor(random() * ROUND_SIZE)] = deck[ROUND_SIZE];
    }
    return picked;
  }
  const reviewSet = (pool, random = Math.random) => mixedSet(pool, (q) => poolKey(q.area, q.level), random);

  function normaliseAnswer(answer) {
    return String(answer).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase('en-GB').replace(/[‘’']/g, '')
      .replace(/\b(?:[a-z][.\s-]+){1,5}[a-z]\.?\b/g, (letters) => letters.replace(/[^a-z]/g, ''))
      .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  }
  function smallSlip(typed, expected) {
    if (typed === expected) return true;
    // No substitutions: a single changed letter can name a different structure.
    // Only long, alphabetic tokens from author-approved full terms can use this.
    if (expected.length < 7 || !/^[a-z]+$/.test(typed + expected)) return false;
    if (Math.abs(typed.length - expected.length) === 1) {
      const [longer, shorter] = typed.length > expected.length ? [typed, expected] : [expected, typed];
      for (let i = 1; i < longer.length; i++) {
        if (longer.slice(0, i) + longer.slice(i + 1) === shorter) return true;
      }
      return false;
    }
    if (typed.length !== expected.length) return false;
    const i = [...expected].findIndex((char, j) => char !== typed[j]);
    return i >= 1 && typed.slice(0, i) + typed[i + 1] + typed[i] + typed.slice(i + 2) === expected;
  }
  function isAccepted(question, answer) {
    const candidate = normaliseAnswer(answer);
    if (!candidate || (question.reject || []).some((term) => normaliseAnswer(term) === candidate)) return false;
    const aliases = question.accepted.map(normaliseAnswer);
    if (aliases.includes(candidate)) return true;
    const typed = candidate.split(' ');
    return (question.typoTerms || []).some((term) => {
      const normalisedTerm = normaliseAnswer(term);
      if (!aliases.includes(normalisedTerm)) return false;
      const expected = normalisedTerm.split(' ');
      const changed = expected.filter((token, i) => token !== typed[i]).length;
      return typed.length === expected.length && changed <= 2 &&
        expected.every((token, i) => smallSlip(typed[i], token));
    });
  }
  function mark(question, response) {
    if (question.type === 'text') return isAccepted(question, response);
    if (question.type === 'labels') {
      return Object.entries(question.correctPlacements).every(([slot, label]) => response?.[slot] === label);
    }
    if (question.type === 'reorder') {
      return Array.isArray(response) && response.length === question.correctOrder.length &&
        response.every((id, i) => id === question.correctOrder[i]);
    }
    if (question.type === 'region') return response === question.correctRegion;
    return response === question.correctTarget;
  }
  function submissionOutcome(mode, type, correct) {
    return correct ? 'correct' : mode === 'daily' && type === 'text' ? 'retry' : 'wrong';
  }
  function speedScore(remaining, duration) {
    return Math.round(350 + 650 * Math.max(0, Math.min(1, remaining / duration)));
  }
  function isUnlocked(levels, area, level) {
    return level === 1 || levels[poolKey(area, level - 1)]?.best === ROUND_SIZE;
  }
  function bestRun(record, correct) {
    const previousBest = record?.best || 0;
    return { previousBest, best: Math.max(previousBest, correct), earned: Math.max(0, correct - previousBest) };
  }
  return { ROUND_SIZE, MIN_LEVEL_POOL, DAILY_SECONDS, localDayKey, areaIds, dailyKey, poolKey, levelPool, dailyPool,
    reviewPool, dailySet, trainingSet, reviewSet, normaliseAnswer, isAccepted, mark, submissionOutcome, speedScore, isUnlocked, bestRun };
})();
if (typeof module !== 'undefined') module.exports = RULES;
