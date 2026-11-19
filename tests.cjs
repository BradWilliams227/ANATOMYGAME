'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const R = require('./rules.js');
const { QUESTIONS: bank, AREAS, DIAGRAMS, CORRECTION_DIAGRAMS, CORRECTIONS } = require('./questions.js');
const q = (id) => bank.find((item) => item.id === id);
const ids = (deck) => deck.map((item) => item.id);
const date = '2026-11-16';

test('strict Daily filters for every selection, deterministic per local date and unordered area set', () => {
  for (let mask = 0; mask < 2 ** AREAS.length; mask++) {
    const areas = AREAS.map((a) => a.id).filter((id,i) => mask & (1 << i));
    const pool = R.dailyPool(bank,areas);
    const result = R.dailySet(bank,date,areas);
    assert.equal(result.length,pool.length >= 6 ? 6 : 0);
    assert.equal(new Set(ids(result)).size,result.length);
    assert.ok(result.every((item) => areas.includes(item.area)));
    assert.deepEqual(ids(result),ids(R.dailySet([...bank].reverse(),date,[...areas].reverse())));
  }
  assert.notEqual(R.dailyKey(date,['upper']),R.dailyKey(date,['upper','thorax']));
  assert.notEqual(R.dailyKey(date,['upper']),R.dailyKey('2026-11-17',['upper']));
  assert.equal(R.localDayKey(new Date(2026,10,16,23,59)),date);
});

test('all 36 pools have at least eight distinct stations, use their own level and change on retry', () => {
  const ready = [];
  for (const {id} of AREAS) for (let l = 1; l <= 4; l++) {
    const pool = R.levelPool(bank,id,l);
    if (pool.length < R.MIN_LEVEL_POOL) {
      assert.deepEqual(R.trainingSet(pool),[]);
      continue;
    }
    ready.push([id,l,pool.length]);
    const first = R.trainingSet(pool,[],() => .4);
    const second = R.trainingSet(pool,ids(first),() => .4);
    assert.equal(first.length,6);
    assert.equal(new Set(ids(first)).size,6);
    assert.ok([...first,...second].every((item) => item.area === id && item.level === l));
    assert.notDeepEqual(ids(first).sort(),ids(second).sort());
  }
  assert.deepEqual(AREAS.map((a) => a.name),['Head','Neuroanatomy','Neck','Thorax','Back','Upper Limb','Lower Limb','Abdomen','Pelvis']);
  assert.deepEqual(ready,AREAS.flatMap(({id}) => [1,2,3,4].map((l) => [id,l,id === 'thorax' && l <= 2 ? 9 : 8])));
  assert.equal(ready.every(([,,n]) => n >= 8),true);
  assert.deepEqual(R.trainingSet(R.levelPool(bank,'head',1).slice(0,7)),[]);
  assert.ok(R.levelPool(bank,'thorax',1).includes(q('cardio-lad-tap')));
  assert.ok(R.levelPool(bank,'abdomen',1).includes(q('gastro-caecum-nav')));
});

test('normalisation, opt-in typos, nearby wrong structures and exact-only abbreviations', () => {
  const triceps = q('q1-triceps');
  for (const answer of ['tricep brachi','TRICEPS…    BRACHII!!','triceps-brachii','trcieps brachii','triceps muscle']) {
    assert.ok(R.mark(triceps,answer),answer);
  }
  for (const answer of ['biceps brachii','triceps surae','triceps brachialis','triceps brachial','triceps and anconeus','triceps brachii or biceps','LAD']) {
    assert.equal(R.mark(triceps,answer),false,answer);
  }
  assert.equal(R.mark(q('upper-pronator'),'pronator teres'),false);
  assert.equal(R.mark(q('upper-carpal-tunnel'),'medial nerve'),false);
  assert.equal(R.mark(q('upper-dorsal-interossei'),'adduct'),false);
  assert.equal(R.mark(q('upper-flexor-dip'),'FDS'),false);
  assert.equal(R.mark(q('upper-er-weak'),'supraspinatus'),false);
  assert.equal(R.mark(q('q5-hepatorenal'),'MORISON’S POUCH'),true);
  const lad = {type:'text',accepted:['left anterior descending artery','LAD'],typoTerms:['left anterior descending artery','lad']};
  for (const answer of ['LAD','L.A.D.','l a d']) assert.ok(R.mark(lad,answer),answer);
  for (const answer of ['LAC','LD','LADD','LCX','left posterior descending artery']) assert.equal(R.mark(lad,answer),false,answer);
  assert.equal(R.mark({...lad,accepted:['left anterior descending artery']},'LAD'),false);
});

test('visual marking is exact and only incorrect Daily text permits retries', () => {
  const lab = q('upper-elbow-labels');
  assert.ok(R.mark(lab,{...lab.correctPlacements}));
  assert.equal(R.mark(lab,{humerus:'humerus'}),false);
  assert.equal(R.mark(lab,{...lab.correctPlacements,radius:'ulna',ulna:'radius'}),false);
  assert.ok(R.mark(q('cardio-lad-tap'),'lad'));
  assert.equal(R.mark(q('cardio-lad-tap'),'rca'),false);
  assert.ok(R.mark(q('gastro-caecum-nav'),'caecum'));
  assert.equal(R.mark(q('gastro-caecum-nav'),'appendix'),false);
  for (const mode of ['daily','level','review']) for (const type of ['text','tap','navigate','labels']) {
    assert.equal(R.submissionOutcome(mode,type,false),mode === 'daily' && type === 'text' ? 'retry' : 'wrong');
    assert.equal(R.submissionOutcome(mode,type,true),'correct');
  }
  assert.equal(R.speedScore(25,25),1000);
  assert.equal(R.speedScore(12.5,25),675);
  assert.equal(R.speedScore(0,25),350);
});

test('best run 3 → 5 → 4 → 6 only unlocks the next level in the same area', () => {
  const levels = {};
  const key = R.poolKey('upper',1);
  const trace = [3,5,4,6].map((correct) => {
    const record = R.bestRun(levels[key],correct);
    levels[key] = {best:record.best,attempted:true};
    return [record.earned, record.best,R.isUnlocked(levels,'upper',2)];
  });
  assert.deepEqual(trace,[[3,3,false],[2,5,false],[0,5,false],[1,6,true]]);
  assert.equal(R.isUnlocked(levels,'abdomen',2),false);
  assert.equal(R.isUnlocked(levels,'upper',3),false);
  assert.equal(R.bestRun(levels[key],2).best,6);
});

test('Review uses only attempted area and level pairs, not merely unlocked pools', () => {
  assert.deepEqual(R.reviewSet(R.reviewPool(bank,{})),[]);
  const progress = {'upper:1':{attempted:true,best:6},'abdomen:1':{attempted:true,best:0},'upper:2':{lastSet:['placeholder']}};
  const set = R.reviewSet(R.reviewPool(bank,progress),() => .3);
  assert.equal(new Set(ids(set)).size,6);
  assert.equal(set.filter((item) => item.area === 'upper' && item.level === 1).length,3);
  assert.equal(set.filter((item) => item.area === 'abdomen' && item.level === 1).length,3);
});

test('bank schema, unique IDs, diagrams and answers are internally consistent', () => {
  assert.equal(bank.length,290); // 288 original + 2 new-format stations
  assert.equal(new Set(ids(bank)).size,bank.length);
  assert.equal(new Set(bank.map((q) => R.normaliseAnswer(q.text))).size,bank.length);
  for (const question of bank) {
    assert.ok(AREAS.some((a) => a.id === question.area));
    assert.ok([1,2,3,4].includes(question.level));
    for (const field of ['id','text','answer','explanation']) assert.ok(question[field]?.trim());
    if (question.type === 'text') {
      assert.ok(question.accepted.length);
      for (const term of question.accepted) assert.ok(R.mark(question,term),`${question.id}: ${term}`);
      for (const term of question.reject || []) assert.equal(R.mark(question,term),false,`${question.id}: ${term}`);
      continue;
    }
    if (question.type === 'region') {
      const def = CORRECTION_DIAGRAMS[question.diagram];
      assert.ok(def,question.id);
      assert.ok(question.regions.some((r) => r.id === question.correctRegion));
      for (const r of question.regions) assert.ok(def.art.includes(`data-region="${r.id}"`),`${question.id}: ${r.id}`);
      continue;
    }
    if (question.type === 'reorder') {
      const ids = question.items.map((i) => i.id);
      assert.deepEqual([...question.correctOrder].sort(),[...ids].sort());
      assert.notDeepEqual(ids,question.correctOrder,'starting order must not be the answer');
      continue;
    }
    const targets = (question.views || [question.diagram]).flatMap((key) => DIAGRAMS[key].targets);
    assert.equal(new Set(targets.map((t) => t.id)).size,targets.length);
    for (const t of targets) assert.ok(t.name && t.mark && t.x > 0 && t.x < 420 && t.y > 0 && t.y < 270);
    for (const key of question.views || [question.diagram]) {
      const points = DIAGRAMS[key].targets;
      for (const [i,a] of points.entries()) for (const b of points.slice(i+1)) {
        assert.ok(Math.hypot(a.x-b.x,a.y-b.y) >= 72, `${question.id}: ${a.mark}, ${b.mark}`);
      }
    }
    if (question.type === 'labels') {
      assert.deepEqual(Object.keys(question.correctPlacements).sort(),targets.map((t) => t.id).sort());
      assert.deepEqual(Object.values(question.correctPlacements).sort(),question.labels.map((l) => l.id).sort());
    } else assert.ok(targets.some((t) => t.id === question.correctTarget));
  }
});

test('correction diagram registry: references resolve, highlights exist, Thorax LV.1 and LV.2 are fully covered', () => {
  for (const [key,def] of Object.entries(CORRECTION_DIAGRAMS)) {
    assert.ok(def.title && def.alt.length > 40,key);
    for (const r of def.regions) {
      assert.ok(def.art.includes(`data-region="${r.id}"`),`${key}: ${r.id}`);
      assert.ok(r.lx > 0 && r.lx + r.name.length * 6.4 + 14 < 420 && r.ly > 14 && r.ly < 270,`${key}: callout ${r.id} fits`);
    }
  }
  for (const [id,ref] of Object.entries(CORRECTIONS)) {
    assert.equal(q(id)?.type,'text',id);
    const def = CORRECTION_DIAGRAMS[ref.diagram];
    assert.ok(def,id);
    for (const h of ref.highlight) assert.ok(def.regions.some((r) => r.id === h),`${id}: ${h}`);
  }
  for (const level of [1,2]) {
    const pool = R.levelPool(bank,'thorax',level);
    assert.equal(pool.length,9);
    for (const item of pool) assert.ok(item.type !== 'text' || CORRECTIONS[item.id],`${item.id} lacks a correction`);
  }
  assert.deepEqual(CORRECTIONS['cardio-svc'],{diagram:'venaCava',highlight:['svc']});
  assert.equal(q('thorax-chamber-region').diagram,'heartSchematic');
});
test('reorder and region marking are exact', () => {
  const flow = q('thorax-right-heart-flow');
  assert.match(flow.text,/four blood-flow milestones.*Some structures are omitted/);
  assert.deepEqual(flow.items.map(({id,name}) => [id,name]),[
    ['rv','Right ventricle'], ['svc','SVC'], ['ra','Right atrium'], ['pt','Pulmonary trunk']
  ]);
  assert.deepEqual(flow.correctOrder,['svc','ra','rv','pt']);
  assert.deepEqual(flow.via,{rv:'Tricuspid valve',pt:'Pulmonary valve'});
  assert.ok(R.mark(flow,['svc','ra','rv','pt']));
  assert.equal(R.mark(flow,['svc','ra','rv']),false);
  assert.equal(R.mark(flow,['svc','ra','tv','rv','pv','pt']),false);
  assert.equal(R.mark(flow,flow.items.map((i) => i.id)),false);
  assert.ok(R.mark(q('thorax-chamber-region'),'rv'));
  assert.equal(R.mark(q('thorax-chamber-region'),'lv'),false);
  for (const mode of ['daily','level','review']) for (const type of ['reorder','region']) {
    assert.equal(R.submissionOutcome(mode,type,false),'wrong');
  }
});
