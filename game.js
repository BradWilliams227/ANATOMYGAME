'use strict';

const $ = (id) => document.getElementById(id);
const { ROUND_SIZE, DAILY_SECONDS, MIN_LEVEL_POOL, localDayKey, dailyKey, levelPool, poolKey } = RULES;
const areaName = (id) => AREAS.find((area) => area.id === id)?.name || id;
const byId = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
const screens = { daily: $('landingScreen'), training: $('trainingScreen'), game: $('gameScreen'), results: $('resultsScreen') };
const progressKey = 'anat-oops:v5:progress';
const legacyProgressKey = 'anat-oops:v4:progress';
const memory = new Map();
const format = new Intl.NumberFormat('en-GB');
const selectedAreas = new Set(AREAS.map((area) => area.id));
let selectedTrail = 'upper';
let view = 'daily';
let gameState = null;
let animationFrame;
let expiryTimeout;
let advanceTimeout;
let guessCooldownTimeout;
let storageOK = true;

function text(id, value) { $(id).textContent = value; }
function node(tag, className, value) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value !== undefined) el.textContent = value;
  return el;
}
function button(className, label, onClick) {
  const b = node('button', className, label);
  b.type = 'button';
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
function read(key) {
  if (!storageOK && memory.has(key)) return memory.get(key);
  try {
    return JSON.parse(localStorage.getItem(key)) ?? memory.get(key);
  } catch { return memory.get(key); }
}
function write(key, value) {
  memory.set(key, value);
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { storageOK = false; return false; }
}
try {
  localStorage.setItem('anat-oops:probe', '1');
  localStorage.removeItem('anat-oops:probe');
} catch { storageOK = false; }
function levels() {
  const isRecord = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const current = read(progressKey);
  if (isRecord(current)) return current;

  const legacy = read(legacyProgressKey);
  const migrated = {};
  if (isRecord(legacy)) {
    const mappings = [
      ['upper','upper',1], ['upper','upper',2], ['upper','upper',3], ['upper','upper',4],
      ['cardio','thorax',1], ['gastro','abdomen',1]
    ];
    for (const [from,to,level] of mappings) {
      const old = legacy[poolKey(from,level)];
      if (!isRecord(old)) continue;
      const record = {};
      if (Number.isInteger(old.best) && old.best >= 0 && old.best <= ROUND_SIZE) record.best = old.best;
      if (old.attempted === true) record.attempted = true;
      const eligible = new Set(levelPool(QUESTIONS,to,level).map((q) => q.id));
      if (Array.isArray(old.lastSet) && old.lastSet.length === ROUND_SIZE &&
          new Set(old.lastSet).size === ROUND_SIZE && old.lastSet.every((id) => eligible.has(id))) {
        record.lastSet = [...old.lastSet];
      }
      if (Object.keys(record).length) migrated[poolKey(to,level)] = record;
    }
  }
  write(progressKey,migrated);
  return migrated;
}
function updateRecord(area, level, update) {
  const progress = levels();
  const key = poolKey(area, level);
  progress[key] = update(progress[key] || {});
  return write(progressKey, progress);
}
function selected() { return AREAS.map((a) => a.id).filter((id) => selectedAreas.has(id)); }
function savedDaily(date, areas) {
  const result = read(dailyKey(date, areas));
  return result?.mode === 'daily' && result.date === date && Array.isArray(result.areas) &&
    RULES.areaIds(result.areas).join('+') === RULES.areaIds(areas).join('+') &&
    Array.isArray(result.answers) && result.answers.length === ROUND_SIZE ? result : null;
}
function niceDate(date) {
  const [y, m, d] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('en-GB', { day:'numeric', month:'short', year:'numeric' }).format(new Date(y, m - 1, d));
}

function showScreen(name, theme, focus) {
  view = name;
  for (const [id, section] of Object.entries(screens)) section.hidden = id !== name;
  document.body.dataset.theme = theme;
  document.body.classList.toggle('in-game', name === 'game');
  $('dailyNav').toggleAttribute('aria-current', theme === 'daily');
  $('trainingNav').toggleAttribute('aria-current', theme === 'training');
  $(theme + 'Nav').setAttribute('aria-current', 'page');
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (focus) $(focus).focus({ preventScroll: true });
}
function clearPending() {
  cancelAnimationFrame(animationFrame);
  clearTimeout(expiryTimeout);
  clearTimeout(advanceTimeout);
  clearTimeout(guessCooldownTimeout);
}
function goTo(mode, confirmLeaving = true) {
  if (view === mode) return;
  if (confirmLeaving && view === 'game' && !gameState?.snapshot &&
    !window.confirm('Leave this round? This run will not count.')) return;
  clearPending();
  gameState = null;
  if (mode === 'daily') updateDaily();
  else renderTraining();
  showScreen(mode, mode, mode === 'daily' ? 'landingTitle' : 'trainingTitle');
}

function initDailyFilters() {
  for (const area of AREAS) {
    const label = node('label', 'filter-chip');
    const check = node('input');
    check.type = 'checkbox';
    check.value = area.id;
    check.checked = true;
    check.addEventListener('change', () => {
      if (check.checked) selectedAreas.add(area.id);
      else selectedAreas.delete(area.id);
      updateDaily();
    });
    label.append(check, node('span', '', area.name));
    $('dailyFilters').append(label);
  }
}
function updateDaily() {
  const areas = selected();
  const date = localDayKey();
  const pool = RULES.dailyPool(QUESTIONS, areas);
  const saved = savedDaily(date, areas);
  const noContent = areas.filter((id) => !pool.some((q) => q.area === id));
  text('dailyDate', niceDate(date));
  $('dailyButton').disabled = !saved && pool.length < ROUND_SIZE;
  text('dailyButton', saved ? 'View today’s result ↗' : 'Play today’s six ↗');
  $('selectAllButton').disabled = areas.length === AREAS.length;
  let note = !areas.length ? 'Select at least one area.' :
    pool.length < ROUND_SIZE ? `Only ${pool.length} of ${ROUND_SIZE} stations available. Add another area to play a full round.` :
      `${pool.length} draft stations in this selection.`;
  if (noContent.length) note += ` No stations yet for ${noContent.map(areaName).join(', ')}.`;
  text('dailyPoolNote', note);
  text('savedNote', !storageOK ? 'Browser storage is unavailable. Results and progress last until you close or refresh this page.' :
    saved ? 'This date and exact area selection already has a completed result.' :
      'One completed result per local date and exact area selection, saved in this browser.');
}
function startDaily() {
  const date = localDayKey();
  const areas = selected();
  const saved = savedDaily(date, areas);
  if (saved) { showResults(saved); return; }
  const questions = RULES.dailySet(QUESTIONS, date, areas);
  if (questions.length !== ROUND_SIZE) { updateDaily(); return; }
  startRound({ mode:'daily', date, areas, questions });
}

function renderTraining(restoreArea = false) {
  const progress = levels();
  const rail = $('trainingAreas');
  rail.replaceChildren();
  for (const area of AREAS) {
    const ready = [1,2,3,4].filter((l) => levelPool(QUESTIONS, area.id, l).length >= MIN_LEVEL_POOL).length;
    const b = button('area-choice', '', () => { selectedTrail = area.id; renderTraining(true); });
    b.dataset.area = area.id;
    b.setAttribute('aria-pressed', String(area.id === selectedTrail));
    const icon = node('span', 'area-icon', area.icon);
    icon.setAttribute('aria-hidden', 'true');
    b.append(icon, node('strong', '', area.name), node('span', 'area-readiness', ready ? `${ready}/4` : 'Draft'));
    rail.append(b);
  }
  const area = selectedTrail;
  text('mapIndex', `TRAIL ${String(AREAS.findIndex((a) => a.id === area) + 1).padStart(2,'0')} / ${String(AREAS.length).padStart(2,'0')}`);
  text('mapTitle', areaName(area));
  $('mapCard').dataset.area = area;
  const score = [1,2,3,4].reduce((sum,l) => sum + (progress[poolKey(area,l)]?.best || 0), 0);
  text('mapTotal', `★ ${score} / 24`);
  const list = $('mapLevels');
  list.replaceChildren();
  for (let level = 1; level <= 4; level++) {
    const count = levelPool(QUESTIONS, area, level).length;
    const best = progress[poolKey(area,level)]?.best || 0;
    const enough = count >= MIN_LEVEL_POOL;
    const unlocked = RULES.isUnlocked(progress, area, level);
    const state = !enough ? 'draft' : !unlocked ? 'locked' : best === ROUND_SIZE ? 'cleared' : 'open';
    const b = button('level-stop', '', () => startLevel(area, level));
    b.disabled = !enough || !unlocked;
    b.dataset.state = state;
    b.dataset.level = level;
    const stars = node('span', 'level-stars', '★'.repeat(best) + '☆'.repeat(ROUND_SIZE - best));
    stars.setAttribute('aria-hidden', 'true');
    const status = !enough ? `Insufficient · ${count}/${MIN_LEVEL_POOL} stations` : !unlocked ? `Locked · clear LV.${level-1}` :
      best === ROUND_SIZE ? 'Cleared · replay' : 'Play level ↗';
    const accessible = node('span', 'sr-only', `Best run ${best} of ${ROUND_SIZE} stars.`);
    b.append(node('span', 'level-number', `LV.${level}`), node('span', 'level-title', LEVEL_TITLES[level-1]), stars, accessible, node('span', 'level-status', status));
    list.append(b);
  }
  const ready = levelPool(QUESTIONS,area,1).length >= MIN_LEVEL_POOL;
  text('mapNote', !storageOK ? 'Storage is unavailable. Training progress lasts only until a refresh.' :
    ready ? 'Six distinct stations per run. The map keeps your best run, and speed doesn’t affect stars.' :
      'This trail needs more draft stations. Try a trail with an available LV.1.');
  const eligible = RULES.reviewPool(QUESTIONS, progress);
  $('reviewButton').disabled = eligible.length < ROUND_SIZE;
  text('reviewNote', eligible.length < ROUND_SIZE ?
    'Complete at least one station in an available level to open Review. You can then practise a mixed six using only levels you’ve attempted.' :
    `${eligible.length} eligible stations from your attempted levels. Dr Caliper mixes those areas and levels into a six-station mock practical.`);
  if (restoreArea) rail.querySelector(`[data-area="${area}"]`).focus({ preventScroll:true });
}
function startLevel(area, level) {
  const progress = levels();
  if (!RULES.isUnlocked(progress, area, level)) return;
  const questions = RULES.trainingSet(levelPool(QUESTIONS, area, level), progress[poolKey(area, level)]?.lastSet);
  if (questions.length !== ROUND_SIZE) return;
  updateRecord(area, level, (record) => ({ ...record, lastSet:questions.map((q) => q.id) }));
  startRound({ mode:'level', area, level, areas:[area], date:localDayKey(), questions });
}
function startReview() {
  const questions = RULES.reviewSet(RULES.reviewPool(QUESTIONS, levels()));
  if (questions.length !== ROUND_SIZE) { renderTraining(); return; }
  const areas = AREAS.map((a) => a.id).filter((id) => questions.some((q) => q.area === id));
  startRound({ mode:'review', areas, date:localDayKey(), questions });
}
function startRound(config) {
  clearPending();
  gameState = { ...config, index:0, answers:[], running:false };
  const { mode, area, level } = config;
  $('gameScreen').dataset.roundMode = mode;
  $('levelsStationBanner').hidden = mode !== 'level';
  $('dailyCommand').hidden = mode !== 'daily';
  text('modeLabel', mode === 'daily' ? 'DAILY CHALLENGE' : mode === 'review' ? 'REVIEW / MOCK PRACTICAL' : `${areaName(area)} / LV.${level}`);
  text('scoreLabel', mode === 'daily' ? 'POINTS' : mode === 'level' ? 'STARS' : 'CORRECT');
  text('scoreLimit', mode === 'daily' ? ' / 6,000' : ' / 6');
  showScreen('game', mode === 'daily' ? 'daily' : 'training');
  renderQuestion();
}

const diagramDef = (key) => DIAGRAMS[key] || CORRECTION_DIAGRAMS[key];
const itemName = (q, id) => q.items.find((item) => item.id === id)?.name || id;
const regionName = (q, id) => q.regions.find((region) => region.id === id)?.name || 'Nothing selected';
function diagramKeys(q) { return q.views || [q.diagram]; }
function targetList(q) { return diagramKeys(q).flatMap((key) => DIAGRAMS[key].targets); }
function targetName(q, id) {
  const target = targetList(q).find((t) => t.id === id);
  return target ? `${target.mark} · ${target.name}` : 'No marker selected';
}
function labelName(q, id) { return q.labels.find((label) => label.id === id)?.name || 'Unplaced'; }
function describeResponse(q, response) {
  if (q.type === 'text') return response;
  if (q.type === 'labels') return targetList(q).map((t) => `${t.mark}: ${labelName(q, response[t.id])}`).join(' · ');
  if (q.type === 'reorder') return response.map((id) => itemName(q, id)).join(' → ');
  if (q.type === 'region') return regionName(q, response);
  return targetName(q, response);
}

// Uses trusted question-bank SVG only. Learner responses go to textContent.
function makeDiagram(key, options = {}) {
  const diagram = DIAGRAMS[key];
  const { selected: active, placements, correct, attempted, interactive, onActivate, onDrop } = options;
  const figure = node('figure', 'anatomy-figure');
  const frame = node('div', 'diagram-frame');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 420 270');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', diagram.alt);
  svg.innerHTML = diagram.art;
  for (const mark of svg.querySelectorAll('[data-region]')) {
    if (correct && (mark.dataset.region === correct || Object.hasOwn(correct, mark.dataset.region))) mark.classList.add('region-correct');
  }
  frame.append(svg);
  for (const target of diagram.targets) {
    const isCorrect = correct && (typeof correct === 'string' ? correct === target.id : Object.hasOwn(correct,target.id));
    const isWrong = !!correct && attempted === target.id && !isCorrect;
    const marker = interactive ? button('diagram-marker', target.mark, () => onActivate(target.id)) : node('span','diagram-marker',target.mark);
    marker.style.left = `${target.x / 4.2}%`;
    marker.style.top = `${target.y / 2.7}%`;
    marker.dataset.target = target.id;
    if (interactive) {
      marker.setAttribute('aria-pressed', String(active === target.id));
      marker.setAttribute('aria-label', `Marker ${target.mark}`);
      if (onDrop) {
        marker.addEventListener('dragover', (event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; });
        marker.addEventListener('drop', (event) => { event.preventDefault(); onDrop(target.id, event.dataTransfer.getData('text/plain')); });
      }
    } else {
      marker.setAttribute('aria-hidden','true');
      if (isCorrect) { marker.classList.add('marker-correct'); marker.textContent = `${target.mark} ✓`; }
      else if (isWrong) { marker.classList.add('marker-wrong'); marker.textContent = `${target.mark} ×`; }
    }
    if (placements?.[target.id]) marker.classList.add('placed');
    frame.append(marker);
  }
  figure.append(frame, node('figcaption','diagram-caption',diagram.title));
  return figure;
}
function renderVisual(s, q) {
  const host = $('visualStation');
  host.replaceChildren();
  host.hidden = q.type === 'text';
  if (host.hidden) return;
  if (q.type === 'reorder') { renderReorder(host, s, q); return; }
  if (q.type === 'region') { renderRegion(host, s, q); return; }
  if (q.type === 'labels') {
    const labels = node('div','label-palette');
    labels.setAttribute('role','group');
    labels.setAttribute('aria-label','Labels to place');
    for (const label of q.labels) {
      const control = button('label-chip', label.name, () => {
        if (!s.running) return;
        s.activeLabel = s.activeLabel === label.id ? null : label.id;
        syncVisual(s, q);
      });
      control.dataset.label = label.id;
      control.draggable = true;
      control.addEventListener('dragstart', (event) => {
        if (!s.running) { event.preventDefault(); return; }
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', label.id);
        s.activeLabel = label.id;
        syncVisual(s,q);
      });
      labels.append(control);
    }
    host.append(labels);
  }
  const draw = node('div','diagram-host');
  host.append(draw);
  if (q.type === 'navigate') {
    const viewControls = node('div','view-controls');
    const changeView = (step) => {
      if (!s.running) return;
      const next = s.viewIndex + step;
      if (!q.views[next]) return;
      s.viewIndex = next;
      updateDiagram();
      syncVisual(s,q);
      (step > 0 ? $('prevView') : $('nextView')).focus({ preventScroll:true });
    };
    const prev = button('view-button','← Previous', () => changeView(-1));
    const next = button('view-button','Next →', () => changeView(1));
    prev.id = 'prevView'; next.id = 'nextView';
    const count = node('span','view-count'); count.id = 'viewCount';
    count.setAttribute('role','status');
    viewControls.append(prev,count,next);
    host.append(viewControls);
  }
  function place(id, label) {
    if (!s.running || !q.labels.some((l) => l.id === label)) return;
    for (const slot of Object.keys(s.placements)) if (s.placements[slot] === label) delete s.placements[slot];
    s.placements[id] = label;
    s.activeLabel = null;
    syncVisual(s,q);
  }
  function updateDiagram() {
    const key = diagramKeys(q)[s.viewIndex];
    draw.replaceChildren(makeDiagram(key, {
      interactive:true,
      selected:s.target,
      placements:s.placements,
      onActivate:(id) => {
        if (!s.running) return;
        if (q.type === 'tap') { s.target = id; handleAnswer(); }
        else if (q.type === 'navigate') { s.target = id; syncVisual(s,q); }
        else if (s.activeLabel) place(id,s.activeLabel);
        else if (s.placements[id]) {
          s.activeLabel = s.placements[id]; delete s.placements[id]; syncVisual(s,q);
        } else {
          text('inputFeedback','Select a label first, then select a marker.');
        }
      },
      onDrop:q.type === 'labels' ? place : undefined
    }));
  }
  updateDiagram();
  if (q.type === 'labels') {
    const actions = node('div','label-actions');
    const placements = node('p','placement-status'); placements.id = 'placementStatus';
    placements.setAttribute('role','status');
    actions.append(placements,button('view-button','Clear labels',() => {
      if (s.running) { s.placements = {}; s.activeLabel = null; syncVisual(s,q); }
    }));
    host.append(actions);
  }
  syncVisual(s,q);
}
function renderReorder(host, s, q) {
  s.order = q.items.map((item) => item.id);
  const list = node('ol', 'reorder-list');
  list.setAttribute('aria-label', 'Sequence. Drag an item, or use its Move up and Move down buttons.');
  const status = node('p', 'placement-status', 'Starting order. Rearrange the steps, then submit.');
  status.id = 'reorderStatus';
  status.setAttribute('role', 'status');
  let dragId = null;
  function move(id, to, kind) {
    const from = s.order.indexOf(id);
    if (!s.running || to < 0 || to >= s.order.length || to === from) return;
    s.order.splice(from, 1);
    s.order.splice(to, 0, id);
    s.reordered = true;
    paint(id, kind);
    text('reorderStatus', `${itemName(q, id)} is now step ${to + 1} of ${s.order.length}.`);
  }
  function paint(focusId, kind) {
    list.replaceChildren();
    s.order.forEach((id, i) => {
      const li = node('li', 'reorder-item');
      li.dataset.item = id;
      li.draggable = true;
      li.addEventListener('dragstart', (event) => {
        if (!s.running) { event.preventDefault(); return; }
        dragId = id;
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', id);
      });
      li.addEventListener('dragover', (event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; });
      li.addEventListener('drop', (event) => {
        event.preventDefault();
        const moving = dragId || event.dataTransfer.getData('text/plain');
        dragId = null;
        if (moving) move(moving, s.order.indexOf(id), 'up');
      });
      const up = button('move-button', 'Move up', () => move(id, i - 1, 'up'));
      const down = button('move-button', 'Move down', () => move(id, i + 1, 'down'));
      up.dataset.move = 'up'; down.dataset.move = 'down';
      up.setAttribute('aria-label', `Move ${itemName(q, id)} up`);
      down.setAttribute('aria-label', `Move ${itemName(q, id)} down`);
      up.disabled = i === 0; down.disabled = i === s.order.length - 1;
      li.append(node('span', 'reorder-pos', String(i + 1)), node('span', 'reorder-name', itemName(q, id)), up, down);
      list.append(li);
      if (id === focusId) (kind === 'down' && !down.disabled ? down : !up.disabled ? up : down).focus({ preventScroll: true });
    });
  }
  paint();
  host.append(list, status);
  syncVisual(s, q);
}
function renderRegion(host, s, q) {
  const diagram = diagramDef(q.diagram);
  const figure = node('figure', 'anatomy-figure region-figure');
  const frame = node('div', 'diagram-frame');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 420 270');
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', `${diagram.alt} Select one shape.`);
  svg.innerHTML = diagram.art;
  const choose = (id) => { if (!s.running) return; s.region = id; syncVisual(s, q); };
  for (const region of q.regions) {
    const shape = svg.querySelector(`[data-region="${region.id}"]`);
    shape.classList.add('region-pick');
    shape.setAttribute('tabindex', '0');
    shape.setAttribute('role', 'button');
    shape.setAttribute('aria-label', region.name);
    shape.setAttribute('aria-pressed', 'false');
    shape.addEventListener('click', () => choose(region.id));
    shape.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(region.id); }
    });
    shape.addEventListener('focus', () => { if (s.running) text('inputFeedback', `${region.name}. Press Enter or Space to select.`); });
  }
  frame.append(svg);
  figure.append(frame, node('figcaption', 'diagram-caption', diagram.title));
  host.append(figure);
  syncVisual(s, q);
}
function syncVisual(s, q) {
  if (q.type === 'reorder') { $('visualSubmit').disabled = false; return; }
  if (q.type === 'region') {
    $('visualSubmit').disabled = !s.region;
    for (const shape of $('visualStation').querySelectorAll('[data-region]')) {
      const picked = shape.dataset.region === s.region;
      shape.classList.toggle('region-selected', picked);
      if (q.regions.some((r) => r.id === shape.dataset.region)) shape.setAttribute('aria-pressed', String(picked));
    }
    text('inputFeedback', s.region ? `${regionName(q, s.region)} selected. Submit to lock it in.` : 'No shape selected.');
    return;
  }
  if (q.type === 'navigate') {
    $('prevView').disabled = s.viewIndex === 0;
    $('nextView').disabled = s.viewIndex >= q.views.length - 1;
    text('viewCount', `View ${s.viewIndex + 1} / ${q.views.length}`);
    text('inputFeedback', s.target ? `Marker ${targetList(q).find((t) => t.id === s.target).mark} selected. Submit to lock it in.` : 'No marker selected.');
    $('visualSubmit').disabled = !s.target;
  }
  if (q.type === 'labels') {
    const placed = Object.keys(s.placements).length;
    $('visualSubmit').disabled = placed !== q.labels.length;
    text('placementStatus', `${placed}/${q.labels.length} placed${s.activeLabel ? ` · Selected: ${labelName(q,s.activeLabel)}` : ''}`);
    for (const control of $('visualStation').querySelectorAll('[data-label]')) {
      control.setAttribute('aria-pressed', String(control.dataset.label === s.activeLabel));
      control.classList.toggle('placed', Object.values(s.placements).includes(control.dataset.label));
    }
  }
  for (const marker of $('visualStation').querySelectorAll('[data-target]')) {
    const target = targetList(q).find((t) => t.id === marker.dataset.target);
    const label = s.placements?.[target.id];
    marker.setAttribute('aria-pressed', String(s.target === target.id || !!label));
    marker.setAttribute('aria-label', `Marker ${target.mark}${label ? `, ${labelName(q,label)} placed` : ''}`);
    marker.classList.toggle('placed', !!label);
    marker.textContent = target.mark + (label ? ' •' : '');
  }
  if (q.type === 'labels') {
    text('inputFeedback', Object.keys(s.placements).length ? describeResponse(q,s.placements) : `Place all ${q.labels.length} labels, then submit.`);
  }
}
// Highlights regions of a correction schematic and labels them. Uses trusted bank SVG only.
function makeCorrection(key, ids, attempted) {
  const diagram = CORRECTION_DIAGRAMS[key];
  const names = diagram.regions.filter((r) => ids.includes(r.id)).map((r) => r.name);
  const figure = node('figure', 'anatomy-figure correction-figure');
  const frame = node('div', 'diagram-frame');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 420 270');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${diagram.alt} Highlighted: ${names.join(', ')}.`);
  svg.innerHTML = diagram.art;
  for (const shape of svg.querySelectorAll('[data-region]')) {
    if (ids.includes(shape.dataset.region)) shape.classList.add('region-correct');
    else if (shape.dataset.region === attempted) shape.classList.add('region-wrong');
  }
  for (const region of diagram.inlineLabels ? [] : diagram.regions.filter((r) => ids.includes(r.id))) {
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const width = Math.round(region.name.length * 6.4 + 14);
    const box = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    for (const [k, v] of Object.entries({ x: region.lx - 7, y: region.ly - 14, width, height: 20, rx: 4, fill: '#fffbe8', stroke: '#28784a', 'stroke-width': 2 })) box.setAttribute(k, v);
    for (const [k, v] of Object.entries({ x: region.lx, y: region.ly, 'font-size': 12, 'font-weight': 800, fill: '#193f2a' })) label.setAttribute(k, v);
    label.textContent = region.name;
    group.setAttribute('class', 'callout');
    group.append(box, label);
    svg.append(group);
  }
  frame.append(svg);
  figure.append(frame, node('figcaption', 'diagram-caption', `${diagram.title} · Highlighted: ${names.join(', ')}`));
  return figure;
}
function correctedDiagram(q, response) {
  const wrap = node('div', 'marked-diagram');
  if (q.type === 'text') {
    const ref = CORRECTIONS[q.id];
    if (!ref) return null;
    wrap.append(makeCorrection(ref.diagram, ref.highlight));
    return wrap;
  }
  if (q.type === 'region') {
    wrap.append(makeCorrection(q.diagram, [q.correctRegion], response));
    wrap.append(node('p', 'placement-key', `✓ ${regionName(q, q.correctRegion)}`));
    return wrap;
  }
  if (q.type === 'reorder') {
    wrap.classList.add('flow-correction');
    const steps = node('ol', 'flow-steps');
    steps.setAttribute('aria-label', q.via ? 'Correct order of selected milestones' : 'Correct order');
    if (q.via) {
      wrap.classList.add('milestone-flow');
      wrap.append(node('p', 'flow-caption', 'Selected milestones'));
    }
    q.correctOrder.forEach((id, i) => {
      const right = Array.isArray(response) && response[i] === id;
      const li = node('li', 'flow-step' + (Array.isArray(response) ? right ? ' flow-right' : ' flow-wrong' : ''));
      if (q.via && i > 0) {
        const via = node('span', 'flow-via', q.via[id] ? `Via ${q.via[id]}` : '');
        if (!q.via[id]) via.setAttribute('aria-hidden', 'true');
        li.append(via);
      }
      li.append(node('span', 'flow-name', itemName(q, id)));
      if (Array.isArray(response)) li.append(node('span', 'sr-only', right ? ' (your order matched)' : ' (not where you placed it)'));
      steps.append(li);
    });
    wrap.append(steps, node('p', 'placement-key', `✓ ${describeResponse(q, q.correctOrder)}`));
    return wrap;
  }
  const correct = q.type === 'labels' ? q.correctPlacements : q.correctTarget;
  const key = q.views?.find((k) => DIAGRAMS[k].targets.some((t) => t.id === correct)) || q.diagram;
  wrap.append(makeDiagram(key,{ correct, attempted:typeof response === 'string' ? response : null }));
  if (q.type === 'labels') wrap.append(node('p','placement-key', `✓ ${describeResponse(q,correct)}`));
  else wrap.append(node('p','placement-key', `✓ ${targetName(q,correct)}`));
  return wrap;
}

const WRONG_GUESS_COOLDOWN_MS = 650;
const ADVANCE_GUARD_MS = 450;
const MOOD = { calm:'Steady', strained:'Sweating…', urgent:'PANIC!', retry:'Ouch! Try again', correct:'Phew!', wrong:'Ouch!', timeout:'Out of time' };
function setPressure(s, remaining) {
  const share = remaining / s.duration;
  const level = share > 0.5 ? 'calm' : share > 0.2 ? 'strained' : 'urgent';
  if (level === s.pressure) return;
  s.pressure = level;
  const column = document.querySelector('.scene-column');
  column.dataset.pressure = level;
  if (column.dataset.beat === 'play') text('moodBadge', MOOD[level]);
}
function renderQuestion() {
  clearPending();
  const s = gameState;
  const q = s.questions[s.index];
  Object.assign(s, { attempts:[], draftEdited:false, cooldownUntil:0, running:true, advancing:false,
    target:null, activeLabel:null, placements:{}, viewIndex:0, region:null, order:[], reordered:false,
    pressure:'calm', resolvedAt:0 });
  const reviewing = s.mode === 'review';
  const daily = s.mode === 'daily';
  const seconds = daily ? DAILY_SECONDS : ['navigate','labels','reorder'].includes(q.type) ? 50 : 35;
  const sceneColumn = document.querySelector('.scene-column');
  sceneColumn.className = 'scene-column';
  const pattern = q.scene === 'triceps' ? 'lift' : q.type !== 'text' ? 'signal' :
    ['dispatch','balance','signal'][s.index % 3];
  sceneColumn.dataset.pattern = pattern;
  sceneColumn.dataset.beat = 'play';
  sceneColumn.dataset.pressure = 'calm';
  text('moodBadge', MOOD.calm);
  sceneColumn.dataset.scene = reviewing ? 'examiner' : q.scene || pattern;
  if (daily) text('dailyCommandText', {text:'NAME IT!',tap:'FIND IT!',navigate:'TRACK IT!',labels:'LABEL IT!',region:'PICK IT!',reorder:'ORDER IT!'}[q.type]);
  $('sceneSurface').innerHTML = reviewing ? EXAMINER :
    SCENES[q.scene] || (daily ? DAILY_SCENES[pattern] : RESCUE_DISPATCH) || RESCUE_DISPATCH;
  text('sceneLabel', reviewing ? 'Dr Caliper · Examiner' : q.sceneLabel || (daily ? 'Rescue dispatch' : 'Field station'));
  text('sceneFootnote', reviewing ? ['“Read the task carefully.”','“One submission, please.”','“Take a breath. Then have a go.”'][s.index % 3] :
    q.caption || (daily ? 'The rescue unit has pressed all the wrong buttons.' : 'Stamp your field guide one station at a time.'));
  text('sceneFeedback','');
  $('sceneFeedback').className = 'scene-feedback';
  $('gameCard').classList.toggle('visual-game', q.type !== 'text');
  $('resolutionPanel').hidden = true;
  $('answerForm').hidden = false;
  $('answerLabel').hidden = q.type !== 'text';
  $('textEntry').hidden = q.type !== 'text';
  $('visualSubmit').hidden = q.type === 'text' || q.type === 'tap';
  $('visualSubmit').disabled = false;
  $('answerInput').value = '';
  $('answerInput').disabled = false;
  $('submitButton').disabled = false;
  text('inputFeedback','');
  text('difficultyLabel', `${areaName(q.area)} · LV.${q.level}`);
  text('questionEyebrow', { text:'SHORT TEXT', tap:'TAP A STRUCTURE', navigate:'NAVIGATE, THEN IDENTIFY', labels:'DRAG TO LABEL', region:'SELECT A SHAPE', reorder:'PUT IN ORDER' }[q.type]);
  text('questionText',q.text);
  text('questionHelper', {
    text:daily ? 'Submit with Enter or GO. If you miss, you can try again before time runs out.' : 'Submit one answer with Enter or GO.',
    tap:'Select a numbered marker to submit it immediately.',
    navigate:'Move between views, select a marker, then Submit. Browsing never counts as an answer.',
    labels:'Drag labels to the markers, or select a label then a marker. Place every label before submitting.',
    region:'Select a shape, or Tab to one and press Enter. You can change your choice until you submit.',
    reorder:'Drag steps into order, or use each step’s Move up and Move down buttons. Submit when ready.'
  }[q.type]);
  text('questionNumber', String(s.index + 1));
  updateScore(s);
  [...$('stageProgress').children].forEach((dot,i) => {
    dot.className = 'stage-dot' + (i < s.index ? ' done' : i === s.index ? ' active' : '');
  });
  renderVisual(s,q);
  window.scrollTo({ top:0, behavior:'instant' });
  if (q.type === 'text' && window.matchMedia('(pointer: fine)').matches) $('answerInput').focus({ preventScroll:true });
  else $('questionText').focus({ preventScroll:true });
  s.duration = seconds;
  s.startedAt = performance.now();
  s.deadline = s.startedAt + seconds * 1000;
  updateTimer(seconds);
  animationFrame = requestAnimationFrame(tick);
  expiryTimeout = setTimeout(() => {
    if (gameState === s && s.running) resolveQuestion('timeout', performance.now());
  }, seconds * 1000 + 5);
}
function updateScore(s) {
  const score = s.answers.reduce((sum,answer) => sum + answer.score,0);
  text('runningScore',format.format(score));
  if (s.mode !== 'level') return;
  const tracker = $('levelsStarTracker');
  tracker.setAttribute('aria-label', `${score} of ${ROUND_SIZE} stars earned`);
  text('levelsStationNumber', `Station ${String(s.index + 1).padStart(2,'0')} / ${String(ROUND_SIZE).padStart(2,'0')}`);
  [...tracker.children].forEach((star,i) => {
    const answer = s.answers[i];
    const earned = answer?.status === 'correct';
    star.textContent = earned ? '★' : '☆';
    star.dataset.state = earned ? 'earned' : answer ? 'missed' : i === s.index ? 'active' : 'pending';
  });
}
function updateTimer(remaining) {
  text('timerValue', Math.max(0,remaining).toFixed(1));
  $('timerRing').style.setProperty('--time-left', `${Math.max(0, Math.min(100, remaining / gameState.duration * 100))}%`);
  $('timerRing').classList.toggle('urgent', remaining <= 8 && remaining > 0 && gameState.running);
}
function tick(now) {
  const s = gameState;
  if (!s || !s.running) return;
  if (now >= s.deadline) { resolveQuestion('timeout',now); return; }
  updateTimer((s.deadline - now) / 1000);
  setPressure(s, (s.deadline - now) / 1000);
  animationFrame = requestAnimationFrame(tick);
}
function handleAnswer(event) {
  event?.preventDefault();
  const s = gameState;
  if (!s?.running) return;
  const now = performance.now();
  // The monotonic deadline wins even if a submit arrives before the next animation frame.
  if (now >= s.deadline) { resolveQuestion('timeout',now); return; }
  if (now < s.cooldownUntil) return;
  const q = s.questions[s.index];
  const response = q.type === 'text' ? $('answerInput').value : q.type === 'labels' ? { ...s.placements } :
    q.type === 'reorder' ? [...s.order] : q.type === 'region' ? s.region : s.target;
  if ((q.type === 'text' && !response.trim()) || !response ||
      (q.type === 'labels' && Object.keys(response).length !== q.labels.length)) {
    text('inputFeedback', q.type === 'text' ? 'Type an answer first.' : 'Finish selecting before submitting.');
    return;
  }
  const correct = RULES.mark(q,response);
  s.attempts.push({ response, text:describeResponse(q,response), accepted:correct,
    elapsed:Math.max(0, (now - s.startedAt) / 1000) });
  s.draftEdited = false;
  const outcome = RULES.submissionOutcome(s.mode,q.type,correct);
  if (outcome !== 'retry') { resolveQuestion(outcome,now); return; }
  const arcadeScene = document.querySelector('.scene-column');
  arcadeScene.dataset.beat = 'retry';
  text('moodBadge', MOOD.retry);
  text('inputFeedback', `Not quite! Try again. ${s.attempts.length} wrong ${s.attempts.length === 1 ? 'guess' : 'guesses'}.`);
  $('inputFeedback').classList.add('wrong');
  $('answerInput').select();
  s.cooldownUntil = now + WRONG_GUESS_COOLDOWN_MS;
  $('submitButton').disabled = true;
  guessCooldownTimeout = setTimeout(() => {
    if (gameState === s && s.running) {
      $('submitButton').disabled = false;
      arcadeScene.dataset.beat = 'play';
      text('moodBadge', MOOD[s.pressure]);
    }
  }, WRONG_GUESS_COOLDOWN_MS);
}
function draftAtTimeout(s,q) {
  if (q.type === 'text') return s.draftEdited && $('answerInput').value.trim() ? $('answerInput').value : null;
  if (q.type === 'labels' && Object.keys(s.placements).length) return describeResponse(q,s.placements);
  if (q.type === 'region') return s.region ? describeResponse(q,s.region) : null;
  if (q.type === 'reorder') return s.reordered ? describeResponse(q,s.order) : null;
  return q.type === 'navigate' && s.target ? describeResponse(q,s.target) : null;
}
function resolveQuestion(status, now) {
  const s = gameState;
  if (!s?.running) return;
  s.running = false;
  clearPending();
  const q = s.questions[s.index];
  const correct = status === 'correct';
  const elapsed = Math.max(0, Math.min(s.duration,(now - s.startedAt) / 1000));
  const remaining = Math.max(0,s.duration - elapsed);
  const score = !correct ? 0 : s.mode === 'daily' ? RULES.speedScore(remaining,s.duration) : 1;
  const answer = { id:q.id, area:q.area, level:q.level, type:q.type, questionText:q.text, correctAnswer:q.answer,
    explanation:q.explanation, status, score, elapsed, attempts:[...s.attempts],
    draft:status === 'timeout' ? draftAtTimeout(s,q) : null };
  s.answers.push(answer);
  if (s.mode === 'level' && s.index === 0) {
    updateRecord(s.area,s.level,(record) => ({ ...record, attempted:true }));
  }
  const last = s.answers.length === ROUND_SIZE;
  if (last) s.snapshot = saveCompleted(s);
  $('answerInput').disabled = true;
  $('submitButton').disabled = true;
  $('visualSubmit').disabled = true;
  $('answerForm').hidden = true;
  $('inputFeedback').classList.remove('wrong');
  const illustration = correctedDiagram(q,answer.attempts.at(-1)?.response);
  if (illustration) { $('visualStation').hidden = false; $('visualStation').replaceChildren(illustration); }
  s.resolvedAt = performance.now();
  $('resolutionPanel').className = 'resolution-panel ' + (correct ? 'correct' : 'timeout');
  $('resolutionPanel').hidden = false;
  const statusText = correct ? '✓ Correct!' : status === 'timeout' ? 'Time’s up!' : '× Not quite';
  text('resolutionStatus', statusText + (correct ? s.mode === 'daily' ? ` +${format.format(score)} points` : s.mode === 'level' ? ' +1 star' : '' : ''));
  text('resolutionAnswer',q.answer);
  text('resolutionNote',q.explanation);
  text('nextButton',last ? 'See results →' : 'Next station →');
  // Player-paced: the correction stays until Next station or See results is activated.
  $('autoNote').hidden = false;
  text('autoNote','Read the correction, then continue when you’re ready.');
  const sceneColumn = document.querySelector('.scene-column');
  sceneColumn.dataset.beat = status;
  sceneColumn.dataset.pressure = 'done';
  text('moodBadge', MOOD[status]);
  sceneColumn.classList.add(correct ? 'success' : 'timeout');
  text('sceneFeedback',correct ? s.mode === 'review' ? 'NOTED!' : 'NICE SAVE!' : status === 'timeout' ? 'TIME’S UP!' : 'OOPS!');
  $('sceneFeedback').className = 'scene-feedback visible' + (correct ? '' : ' fail');
  updateScore(s);
  updateTimer(status === 'timeout' ? 0 : remaining);
  $('nextButton').focus({ preventScroll:true });
  $('resolutionPanel').scrollIntoView({ block:'nearest', behavior:'instant' });
}
function advance() {
  const s = gameState;
  if (!s || s.running || s.advancing) return;
  // A held or doubled keypress that triggered the submission can't skip the correction.
  if (performance.now() - s.resolvedAt < ADVANCE_GUARD_MS) return;
  s.advancing = true;
  clearPending();
  if (s.snapshot) { showResults(s.snapshot); return; }
  s.index += 1;
  renderQuestion();
}
function saveCompleted(s) {
  const snapshot = { version:5, mode:s.mode, date:s.date, areas:s.areas, area:s.area, level:s.level,
    answers:[...s.answers] };
  if (s.mode === 'daily') {
    const existing = savedDaily(s.date,s.areas);
    if (existing) return existing;
    write(dailyKey(s.date,s.areas),snapshot);
  }
  if (s.mode === 'level') {
    const count = s.answers.filter((a) => a.status === 'correct').length;
    updateRecord(s.area,s.level,(record) => {
      Object.assign(snapshot,RULES.bestRun(record,count));
      return { ...record, best:snapshot.best, attempted:true };
    });
    snapshot.unlockedNext = snapshot.earned > 0 && count === ROUND_SIZE && s.level < 4 &&
      levelPool(QUESTIONS,s.area,s.level+1).length >= MIN_LEVEL_POOL;
  }
  return snapshot;
}

function addReviewRow(parent, label, value, type = '', note = '') {
  const row = node('div', 'review-row' + (type ? ` ${type}` : ''));
  row.append(node('span','review-label',label),node('span','review-value',value));
  if (note) row.append(node('span','review-note',note));
  parent.append(row);
}
function showResults(snapshot) {
  const { mode, areas, date, answers } = snapshot;
  const daily = mode === 'daily';
  const training = mode === 'level';
  const score = answers.reduce((n,a) => n + a.score,0);
  const correct = answers.filter((a) => a.status === 'correct').length;
  const playedAreas = AREAS.filter((area) => answers.some((a) => a.area === area.id)).map((area) => area.name);
  text('resultsBadge', daily ? 'DAILY / RESCUE REPORT' : training ? 'TRAINING / FIELD REPORT' : 'REVIEW / EXAMINER NOTES');
  text('resultsTitle', daily ? 'The verdict is in.' : training ? 'Trail report.' : 'Practical complete.');
  text('resultsMessage', daily ?
    `Selected: ${areas.map(areaName).join(', ')}. Appeared in this round: ${playedAreas.join(', ')}.` : training ?
      snapshot.unlockedNext ? `Perfect run. LV.${snapshot.level + 1} is open on the ${areaName(snapshot.area)} trail.` :
      correct === ROUND_SIZE ? 'Perfect run. You can replay this level any time.' : 'Your map shows your best run. A perfect 6/6 opens the next available level.' :
      `This mock used your attempted levels in ${playedAreas.join(', ')}. No progression stars were awarded.`);
  text('finalScoreLabel', daily ? 'YOUR SCORE' : training ? 'STARS THIS RUN' : 'MOCK PRACTICAL');
  text('finalScore', daily ? format.format(score) : training ? `★ ${correct}` : `${correct}/6`);
  text('finalScoreDetail', daily ? 'OUT OF 6,000 POINTS' : training ? 'ONE STAR PER CORRECT STATION' : 'NO PROGRESSION STARS');
  text('correctCount', `${correct} / 6`);
  text('resultsProgressNote', training ? `+${snapshot.earned} new ${snapshot.earned === 1 ? 'star' : 'stars'} · ${snapshot.best}/6 on the map` :
    daily ? !storageOK ? 'Available until you refresh' : 'Saved for this selection' : 'One submission per station');
  text('resultsMode', daily ? 'Daily Challenge' : training ? `${areaName(snapshot.area)} LV.${snapshot.level}` : 'Review');
  text('resultsDate',niceDate(date));
  const list = $('breakdownList');
  list.replaceChildren();
  answers.forEach((a,i) => {
    const q = byId[a.id];
    const item = node('article','breakdown-item');
    const details = node('div','result-details');
    details.append(node('h3','',a.questionText));
    const status = a.status === 'correct' ? '✓ Correct' : a.status === 'timeout' ? 'Time expired' : '× Incorrect';
    details.append(node('div','result-meta', `${status} · ${areaName(a.area)} LV.${a.level} · ${a.elapsed.toFixed(1)}s`));
    const review = node('div','answer-review');
    a.attempts.forEach((attempt,j) => addReviewRow(review,
      a.attempts.length === 1 ? 'YOUR SUBMISSION' : `SUBMISSION ${j+1}`,attempt.text,
      attempt.accepted ? 'accepted' : 'incorrect',attempt.accepted ? '✓ Accepted' : '× Incorrect'));
    if (!a.attempts.length) addReviewRow(review,'YOUR SUBMISSION','No answer submitted.', 'muted');
    if (a.draft) addReviewRow(review,'AT TIMEOUT',a.draft,'draft','Not submitted');
    addReviewRow(review,'CORRECT ANSWER',a.correctAnswer,'answer');
    details.append(review,node('p','review-explanation',a.explanation));
    const illustration = q && correctedDiagram(q,a.attempts.at(-1)?.response);
    if (illustration) details.append(illustration);
    const points = node('div','result-points', daily ? `+${format.format(a.score)}` : training ? `★ ${a.score}` : '');
    if (daily) points.append(node('small','','POINTS'));
    item.append(node('div','result-number',String(i+1).padStart(2,'0')),details);
    if (mode !== 'review') item.append(points);
    list.append(item);
  });
  $('replayButton').hidden = daily;
  $('replayButton').onclick = training ? () => startLevel(snapshot.area,snapshot.level) : () => startReview();
  text('replayButton',training ? 'Retry level ↻' : 'Another mock ↻');
  text('homeButton',daily ? 'Back to area filters ↗' : 'Back to trail map ↗');
  $('homeButton').onclick = () => {
    if (training) selectedTrail = snapshot.area;
    goTo(daily ? 'daily' : 'training');
  };
  showScreen('results',daily ? 'daily' : 'training','resultsTitle');
}

$('dailyNav').addEventListener('click',() => goTo('daily'));
$('brandButton').addEventListener('click',() => goTo('daily'));
$('trainingNav').addEventListener('click',() => goTo('training'));
$('dailyButton').addEventListener('click',startDaily);
$('selectAllButton').addEventListener('click',() => {
  for (const check of $('dailyFilters').querySelectorAll('input')) { check.checked = true; selectedAreas.add(check.value); }
  updateDaily();
  $('dailyFilters').querySelector('input').focus();
});
$('reviewButton').addEventListener('click',startReview);
$('leaveButton').addEventListener('click',() => goTo(gameState.mode === 'daily' ? 'daily' : 'training'));
$('answerForm').addEventListener('submit',handleAnswer);
$('answerInput').addEventListener('input',() => { if (gameState?.running) gameState.draftEdited = true; });
$('nextButton').addEventListener('click',advance);
$('gameScreen').addEventListener('keydown',(event) => {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
});
document.addEventListener('visibilitychange',() => { if (!document.hidden && view === 'daily') updateDaily(); });
$('examinerPortrait').innerHTML = EXAMINER;
initDailyFilters();
updateDaily();
showScreen('daily','daily');
if (getComputedStyle(document.querySelector('.hero')).display === 'grid') {
  $('assetWarning').hidden = true;
  document.querySelector('.app-shell').inert = false;
} else {
  $('assetWarning').textContent = 'styles.css did not load. Keep the editable files together, or use PLAY-ANAT-OOPS.html.';
}
