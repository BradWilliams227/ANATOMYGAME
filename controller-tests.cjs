'use strict';

// Dependency-free controller integration checks using a small, explicit DOM/clock stand-in.
// These checks do not test browser event generation, CSS layout, assistive tech or file:// storage policy.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const R = require('./rules.js');
const {AREAS,QUESTIONS} = require('./questions.js');
const read = (name) => fs.readFileSync(path.join(__dirname,name),'utf8');

class Element {
  constructor(tag,doc) {
    Object.assign(this,{tagName:tag.toUpperCase(),doc,children:[],dataset:{},attributes:{},value:'',hidden:false,
      disabled:false,className:'',events:{},style:{setProperty(){}},_text:''});
    this.classList = {
      add:(...list) => { this.className = [...new Set([...this.className.split(' '),...list])].join(' ').trim(); },
      remove:(...list) => { this.className = this.className.split(' ').filter((c) => !list.includes(c)).join(' '); },
      toggle:(name,on) => { if (on ?? !this.className.split(' ').includes(name)) this.classList.add(name); else this.classList.remove(name); }
    };
  }
  get textContent() { return this._text + this.children.map((el) => el.textContent).join(''); }
  set textContent(value) { this._text = String(value); this.children = []; }
  set innerHTML(markup) {
    this.replaceChildren();
    // Bank-authored SVGs only. Materialise region hooks to test correction rendering.
    for (const [,id,classes = ''] of markup.matchAll(/<path data-region="([^"]+)"(?: class="([^"]+)")?/g)) {
      const region = new Element('path',this.doc);
      region.dataset.region = id;
      region.className = classes;
      this.append(region);
    }
  }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this._text=''; this.children=[...items]; }
  setAttribute(name,val) { this.attributes[name]=String(val); }
  toggleAttribute(name,on) { if (on) this.setAttribute(name,''); else delete this.attributes[name]; }
  addEventListener(type,cb) { (this.events[type] ||= []).push(cb); }
  fire(type,details={}) { for (const handler of this.events[type] || []) handler({preventDefault(){},...details}); }
  click() { if (!this.disabled) { this.fire('click'); this.onclick?.(); } }
  focus() { this.doc.activeElement=this; }
  select() {}
  scrollIntoView() {}
  querySelectorAll(selector) {
    const match = (el) => {
      if (selector.startsWith('.')) return el.className.split(' ').includes(selector.slice(1));
      if (selector.startsWith('#')) return el.id === selector.slice(1);
      const data = selector.match(/^\[data-([a-z]+)(?:="([^"]+)")?\]$/);
      if (data) return Object.hasOwn(el.dataset,data[1]) && (data[2] === undefined || String(el.dataset[data[1]]) === data[2]);
      return el.tagName === selector.toUpperCase();
    };
    const find = (el) => el.children.flatMap((child) => [...(match(child) ? [child] : []),...find(child)]);
    return find(this);
  }
  querySelector(s) { return this.querySelectorAll(s)[0] || null; }
}

const date = Array.from({length:28},(_,i) => `2026-11-${String(i + 1).padStart(2,'0')}`).find((day) =>
  R.dailySet(QUESTIONS,day,['upper']).some((q) => q.id === 'q1-triceps'));
function setup(source = 'index.html',persist = new Map(),failStorage = false) {
  const html = read(source);
  const document = {
    els:new Map(), classes:new Map(), hidden:false,
    createElement(tag){return new Element(tag,this);}, createElementNS(_,tag){return new Element(tag,this);},
    getElementById(id){return this.els.get(id) || [...this.els.values()].map((el) => el.querySelector('#'+id)).find(Boolean);},
    querySelector(s){return this.classes.get(s);}, addEventListener(){}
  };
  document.body = document.createElement('body');
  const content = html.slice(html.indexOf('<body>'),html.indexOf('</body>'));
  for (const [,tag,attrs] of content.matchAll(/<([a-z][\w-]*)\b([^<>]*)>/g)) {
    const id = attrs.match(/\bid="([^"]+)"/)?.[1];
    const classes = attrs.match(/\bclass="([^"]+)"/)?.[1];
    if (!id && !classes) continue;
    const el = document.createElement(tag);
    el.hidden = /\shidden(?:\s|$)/.test(attrs);
    if (id) { el.id = id; document.els.set(id,el); }
    if (classes) {
      el.className = classes;
      for (const c of classes.split(' ')) if (!document.classes.has('.'+c)) document.classes.set('.'+c,el);
    }
  }
  for (const id of ['stageProgress','levelsStarTracker']) {
    for (let i = 0; i < 6; i++) document.getElementById(id).append(document.createElement('span'));
  }

  let now = 0, seq = 0;
  const pending = new Map();
  const defer = (cb,wait) => { const key = ++seq; pending.set(key,{cb,at:now + wait}); return key; };
  const clear = (key) => pending.delete(key);
  function forward(ms) {
    const end = now + ms;
    while (pending.size) {
      const [key,p] = [...pending].sort(([,a],[,b]) => a.at - b.at)[0];
      if (p.at > end) break;
      pending.delete(key);
      now = p.at;
      p.cb(now);
    }
    now = end;
  }
  const storage = (cb) => (...args) => { if (failStorage) throw new Error('Storage blocked'); return cb(...args); };
  const context = vm.createContext({
    document, window:{scrollTo(){},confirm(){return true;},matchMedia(){return {matches:false};}},
    getComputedStyle(){return {display:'grid'};}, setTimeout:defer,clearTimeout:clear, requestAnimationFrame:(cb) => defer(cb,16),
    cancelAnimationFrame:clear,performance:{now:() => now},
    Date:class extends Date { constructor(...args) { super(...(args.length ? args : [date + 'T12:00:00'])); } },
    localStorage:{getItem:storage((key) => persist.get(key) ?? null),setItem:storage((key,val) => persist.set(key,val)),
      removeItem:storage((key) => persist.delete(key))}
  });
  const scripts = source === 'index.html' ? [...html.matchAll(/<script src="\.\/([^"]+)"/g)].map(([,name]) => [name, read(name)]) :
    [...html.matchAll(/<script data-source="([^"]+)">([\s\S]*?)<\/script>/g)].map(([,name,body]) => [name,body]);
  for (const [filename,script] of scripts) vm.runInContext(script,context,{filename});
  const $ = (id) => document.getElementById(id);
  const text = (id) => $(id).textContent;
  const state = () => JSON.parse(vm.runInContext('JSON.stringify(gameState)',context));
  const evalJS = (script) => vm.runInContext(script,context);
  const filter = (areas) => {
    for (const check of $('dailyFilters').querySelectorAll('input')) {
      check.checked = areas.includes(check.value);
      check.fire('change');
    }
  };
  const draft = (value) => { $('answerInput').value = value; $('answerInput').fire('input'); };
  const submit = () => $('answerForm').fire('submit');
  const click = (id) => $(id).click();
  const query = (host,selector) => $(host).querySelector(selector);
  const current = () => { const s = state(); return s.questions[s.index]; };
  function answer(correct) {
    const q = current();
    if (q.type === 'text') { draft(correct ? q.accepted[0] : 'definitely wrong'); submit(); }
    if (q.type === 'tap') {
      const marker = query('visualStation',`[data-target="${q.correctTarget}"]`);
      const choice = correct ? marker : $('visualStation').querySelectorAll('[data-target]').find((x) => x !== marker);
      choice.click();
    }
    if (q.type === 'navigate') {
      query('visualStation','[data-target="descending"]').click();
      const count = state().answers.length;
      evalJS("document.getElementById('visualStation').querySelector('.view-controls').children[2].click()");
      assert.equal(state().answers.length,count);
      assert.equal(state().running,true);
      query('visualStation',`[data-target="${correct ? q.correctTarget : 'appendix'}"]`).click();
      submit();
    }
    if (q.type === 'region') {
      const id = correct ? q.correctRegion : q.regions.find((r) => r.id !== q.correctRegion).id;
      query('visualStation',`[data-region="${id}"]`).click();
      assert.equal(state().running,true); // selecting never submits
      submit();
    }
    if (q.type === 'reorder') {
      if (correct) {
        q.correctOrder.forEach((id,i) => {
          while (state().order.indexOf(id) > i) query('visualStation',`[data-item="${id}"]`).querySelector('[data-move="up"]').click();
        });
      }
      submit();
    }
    if (q.type === 'labels') {
      const entries = Object.entries(q.correctPlacements);
      const labels = entries.map(([,id]) => id);
      if (!correct) [labels[0],labels[1]] = [labels[1],labels[0]];
      entries.forEach(([slot],i) => {
        query('visualStation',`[data-label="${labels[i]}"]`).click();
        query('visualStation',`[data-target="${slot}"]`).click();
      });
      assert.equal($('visualSubmit').disabled,false);
      submit();
    }
  }
  const next = () => { forward(460); click('nextButton'); };
  return { $,text,query,filter,draft,submit,click,current,state,forward,answer,persist,evalJS,next };
}

function daily(source) {
  const h = setup(source);
  assert.equal(h.$('assetWarning').hidden,true);
  assert.equal(h.$('dailyFilters').querySelectorAll('input').filter((x) => x.checked).length,9);
  h.filter([]);
  assert.equal(h.$('dailyButton').disabled,true);
  h.filter(['upper']);
  h.click('dailyButton');
  assert.ok(h.state().questions.every((q) => q.area === 'upper'));
  const deck = h.state().questions;
  const timeouts = deck.filter((q) => q.type === 'text' && q.id !== 'q1-triceps').slice(0,2).map((q) => q.id);
  for (const [i,q] of deck.entries()) {
    if (q.id === 'q1-triceps') {
      h.draft('biceps brachii'); h.submit();
      assert.equal(h.state().running,true);
      assert.equal(h.evalJS("document.querySelector('.scene-column').dataset.beat"),'retry');
      h.draft('tricep brachi'); h.submit();
      assert.equal(h.state().attempts.length,1); // cooldown blocks an immediate second submission
      h.forward(660); h.submit();
      assert.equal(h.state().answers.at(-1).status,'correct');
      assert.equal(h.evalJS("document.querySelector('.scene-column').dataset.beat"),'correct');
    } else if (q.id === timeouts[0]) {
      h.draft('<b>unsubmitted</b>');
      h.forward(25010);
      assert.equal(h.text('timerValue'),'0.0');
      assert.equal(h.text('resolutionAnswer'),q.answer);
      assert.equal(h.state().answers.at(-1).score,0);
      assert.equal(h.state().answers.at(-1).draft,'<b>unsubmitted</b>');
      assert.equal(h.evalJS("document.querySelector('.scene-column').dataset.beat"),'timeout');
      h.forward(120000); // far beyond the old auto-advance delay
      assert.equal(h.state().index,i);
      assert.equal(h.$('resolutionPanel').hidden,false);
      assert.equal(h.text('timerValue'),'0.0');
    } else if (q.id === timeouts[1]) {
      h.draft('wrong and unchanged'); h.submit(); h.forward(25010);
      const a = h.state().answers.at(-1);
      assert.deepEqual([a.status,a.attempts.length,a.draft],['timeout',1,null]);
    } else h.answer(true);
    h.next();
  }
  assert.match(h.text('resultsMessage'),/Selected: Upper Limb. Appeared in this round: Upper Limb/);
  assert.match(h.text('breakdownList'),/biceps brachii[\s\S]*tricep brachi/);
  assert.equal(h.$('breakdownList').children.length,6);
  const k = R.dailyKey(date,['upper']);
  const saved = JSON.parse(h.persist.get(k));
  assert.deepEqual(saved.areas,['upper']);
  const fresh = setup(source,h.persist);
  fresh.filter(['upper']);
  assert.match(fresh.text('dailyButton'),/View today/);
  fresh.click('dailyButton');
  assert.equal(fresh.text('finalScore'),h.text('finalScore'));
  fresh.click('homeButton');
  fresh.filter(['thorax']);
  assert.match(fresh.text('dailyButton'),/Play today/);
  fresh.click('dailyButton');
  fresh.evalJS('gameState.deadline = performance.now() - 1');
  fresh.answer(true);
  assert.deepEqual([fresh.state().answers[0].status,fresh.state().answers[0].score],['timeout',0]);
  return saved;
}
test('editable and standalone controllers produce identical saved Daily results',() => {
  assert.deepEqual(daily('index.html'),daily('PLAY-ANAT-OOPS.html'));
});
test('controller persists best stars, next-level gates, exact pools and Review eligibility',() => {
  const h = setup();
  h.click('trainingNav');
  assert.equal(h.$('reviewButton').disabled,true);
  const level = (i) => h.query('mapLevels',`[data-level="${i}"]`);
  const area = (id) => h.query('trainingAreas',`[data-area="${id}"]`);
  assert.equal(level(2).disabled,true);
  let last=[];
  for (const [correct,newStars,best] of [[3,3,3],[5,2,5],[4,0,5],[6,1,6]]) {
    level(1).click();
    const picked=h.state().questions.map((q) => q.id).sort();
    assert.notDeepEqual(picked,last);
    last=picked;
    for (let i = 0; i < 6; i++) {
      const q=h.current();
      assert.deepEqual([q.area,q.level],['upper',1]);
      h.answer(i < correct);
      h.submit(); // duplicate submission must be ignored
      const a=h.state().answers.at(-1);
      assert.deepEqual([a.status,a.attempts.length],[i<correct ? 'correct' : 'wrong',1]);
      h.next();
    }
    assert.match(h.text('resultsProgressNote'),new RegExp(`\\+${newStars} new stars? · ${best}/6 on the map`));
    h.click('homeButton');
    assert.equal(level(1).querySelector('.level-stars').textContent,'★'.repeat(best)+'☆'.repeat(6-best));
    assert.equal(level(2).disabled,best < 6);
  }
  assert.equal(level(3).disabled,true);
  const fresh=setup('index.html',h.persist);
  fresh.click('trainingNav');
  assert.equal(fresh.query('mapLevels','[data-level="2"]').disabled,false);
  for (let lv = 2; lv <= 4; lv++) {
    level(lv).click();
    for (let i = 0; i < 6; i++) {
      assert.deepEqual([h.current().area,h.current().level],['upper',lv]);
      h.answer(true); h.next();
    }
    h.click('homeButton');
  }
  area('abdomen').click();
  assert.equal(level(2).disabled,true);
  level(1).click();
  h.answer(true);
  h.click('leaveButton');
  assert.equal(h.$('reviewButton').disabled,false);
  const before=h.persist.get('anat-oops:v5:progress');
  h.click('reviewButton');
  assert.ok(h.state().questions.some((q) => q.area === 'abdomen'));
  assert.equal(h.$('levelsStationBanner').hidden,true);
  assert.equal(h.$('dailyCommand').hidden,true);
  assert.equal(h.evalJS("document.querySelector('.scene-column').dataset.scene"),'examiner');
  assert.ok(h.state().questions.every((q) => q.area==='upper' || (q.area==='abdomen' && q.level===1)));
  for (let i=0;i<6;i++) { h.answer(true); h.next(); }
  assert.match(h.text('resultsMessage'),/No progression stars/);
  assert.equal(h.persist.get('anat-oops:v5:progress'),before);
});

test('all three visual controllers expose correction, and navigation waits for Submit',() => {
  for (const [id,right,marks] of [['gastro-caecum-nav',true,1],['cardio-lad-tap',false,1],['upper-elbow-labels',true,3]]) {
    const h=setup();
    h.evalJS(`startRound({mode:'review',areas:[],questions:[byId['${id}']]})`);
    h.answer(right);
    assert.equal(h.state().answers[0].status,right?'correct':'wrong');
    assert.equal(h.$('visualStation').querySelectorAll('.marker-correct').length,marks);
    if (!right) assert.equal(h.$('visualStation').querySelectorAll('.marker-wrong').length,1);
  }
});
test('denied storage still plays and keeps a result in memory for the current page',() => {
  const h=setup('index.html',new Map(),true);
  assert.match(h.text('savedNote'),/storage is unavailable/i);
  h.filter(['upper']);
  h.click('dailyButton');
  for (let i=0;i<6;i++) { h.answer(true); h.next(); }
  h.click('homeButton');
  assert.match(h.text('dailyButton'),/View today/);
  assert.equal(h.persist.size,0);
});

test('category migration carries only equivalent v4 pools to v5 and never writes the old data', () => {
  const validLastSet = R.levelPool(QUESTIONS,'thorax',1).slice(0,6).map(q => q.id);
  const legacy = JSON.stringify({
    'upper:1':{best:6,attempted:true},
    'upper:2':{best:3,attempted:true},
    'cardio:1':{best:6,attempted:true,lastSet:validLastSet},
    'gastro:1':{best:4,attempted:true,lastSet:['invalid']},
    'gastro:4':{best:6,attempted:true},
    'resp:4':{best:6},'renal:1':{best:6}
  });
  const oldKey = 'anat-oops:v4:progress';
  const newKey = 'anat-oops:v5:progress';
  const oldDaily = 'anat-oops:v4:daily:2026-11-16:upper';
  const persisted = new Map([[oldKey,legacy],[oldDaily,'unchanged']]);
  let h = setup('index.html',persisted);
  h.click('trainingNav');
  assert.deepEqual(JSON.parse(persisted.get(newKey)),{
    'upper:1':{best:6,attempted:true}, 'upper:2':{best:3,attempted:true},
    'thorax:1':{best:6,attempted:true,lastSet:validLastSet}, 'abdomen:1':{best:4,attempted:true}
  });
  assert.equal(persisted.get(oldKey),legacy);
  assert.equal(persisted.get(oldDaily),'unchanged');
  h.query('trainingAreas','[data-area="thorax"]').click();
  assert.equal(h.query('mapLevels','[data-level="2"]').disabled,false);
  h.query('trainingAreas','[data-area="abdomen"]').click();
  assert.equal(h.query('mapLevels','[data-level="2"]').disabled,true);
  persisted.set(newKey,JSON.stringify({'upper:1':{best:2}}));
  h=setup('PLAY-ANAT-OOPS.html',persisted);
  h.click('trainingNav');
  assert.deepEqual(JSON.parse(persisted.get(newKey)),{'upper:1':{best:2}});
});

test('all 36 Levels complete, with separate mode headers and a stage-by-stage six-star tracker', () => {
  const h=setup();
  h.click('trainingNav');
  for (const area of AREAS) {
    h.query('trainingAreas',`[data-area="${area.id}"]`).click();
    for (let level=1;level<=4;level++) {
      const button=h.query('mapLevels',`[data-level="${level}"]`);
      assert.equal(button.disabled,false);
      button.click();
      assert.equal(h.$('levelsStationBanner').hidden,false);
      assert.equal(h.$('dailyCommand').hidden,true);
      assert.equal(h.$('gameScreen').dataset.roundMode,'level');
      for (let i=0;i<6;i++) {
        const q=h.current();
        assert.deepEqual([q.area,q.level],[area.id,level]);
        assert.equal(h.text('levelsStationNumber'),`Station 0${i+1} / 06`);
        h.answer(true);
        assert.equal(h.$('levelsStarTracker').attributes['aria-label'],`${i+1} of 6 stars earned`);
        h.next();
      }
      assert.equal(h.$('breakdownList').children.length,6);
      h.click('homeButton');
    }
  }
});

test('Daily visual marking ends on wrong, displays FIND IT and leaves the correction available', () => {
  const h=setup();
  h.evalJS("startRound({mode:'daily',areas:['thorax'],date:localDayKey(),questions:levelPool(QUESTIONS,'thorax',1).slice(0,6)})");
  assert.equal(h.current().id,'cardio-lad-tap');
  assert.equal(h.$('dailyCommand').hidden,false);
  assert.equal(h.text('dailyCommandText'),'FIND IT!');
  h.answer(false);
  assert.equal(h.state().answers[0].status,'wrong');
  assert.equal(h.state().running,false);
  assert.equal(h.evalJS("document.querySelector('.scene-column').dataset.beat"),'wrong');
  h.forward(5900);
  assert.equal(h.$('resolutionPanel').hidden,false);
  assert.equal(h.$('visualStation').querySelectorAll('.marker-correct').length,1);
});


test('corrections are player-paced in every mode and guard against a single keypress skipping them', () => {
  for (const mode of ['daily','level','review']) {
    const h = setup();
    h.evalJS(`startRound({mode:'${mode}',area:'thorax',level:1,areas:['thorax'],date:localDayKey(),questions:levelPool(QUESTIONS,'thorax',1).filter((q) => q.type === 'text').slice(0,6)})`);
    h.answer(true);
    const timer = h.text('timerValue');
    h.click('nextButton');           // immediate activation (same keypress) is ignored
    assert.equal(h.state().index,0);
    h.forward(120000);
    assert.equal(h.state().index,0);
    assert.equal(h.$('resolutionPanel').hidden,false);
    assert.equal(h.text('timerValue'),timer);
    assert.equal(h.$('visualStation').hidden,false);
    assert.equal(h.$('visualStation').querySelectorAll('.region-correct').length,1);
    h.next();
    assert.equal(h.state().index,1);
    assert.equal(h.$('resolutionPanel').hidden,true);
  }
  const h = setup();
  h.evalJS("startRound({mode:'daily',areas:['thorax'],date:localDayKey(),questions:levelPool(QUESTIONS,'thorax',1).filter((q) => q.type === 'text').slice(0,6)})");
  h.draft('definitely wrong'); h.submit();           // retryable miss: timed, no answer revealed
  assert.equal(h.$('resolutionPanel').hidden,true);
  assert.equal(h.state().running,true);
  h.forward(700); h.draft('definitely wrong'); h.submit(); h.forward(25010);
  assert.equal(h.state().answers.at(-1).status,'timeout');
  h.forward(60000);
  assert.equal(h.state().index,0);
});
test('all Thorax LV.1 and LV.2 stations render their correction', () => {
  for (const q of [1,2].flatMap((level) => R.levelPool(QUESTIONS,'thorax',level))) {
    const h = setup();
    h.evalJS(`startRound({mode:'review',areas:['thorax'],questions:[byId['${q.id}']]})`);
    h.answer(false);
    assert.equal(h.state().answers[0].status,'wrong');
    assert.equal(h.$('visualStation').hidden,false,q.id);
    assert.ok(['.region-correct','.marker-correct','.flow-step'].some((cls) => h.$('visualStation').querySelectorAll(cls).length),q.id);
  }
});
test('region selection: change before Submit, keyboard equivalent, nothing revealed early', () => {
  const h = setup();
  h.evalJS("startRound({mode:'daily',areas:['thorax'],date:localDayKey(),questions:[byId['thorax-chamber-region']]})");
  assert.equal(h.$('visualSubmit').disabled,true);
  assert.equal(h.$('visualStation').querySelectorAll('.region-correct').length,0);
  h.query('visualStation','[data-region="la"]').fire('keydown',{key:'Enter'});
  assert.equal(h.state().running,true);
  h.query('visualStation','[data-region="rv"]').click();
  assert.equal(h.$('visualSubmit').disabled,false);
  assert.match(h.text('inputFeedback'),/Right ventricle selected/);
  assert.equal(h.$('visualStation').querySelectorAll('.region-correct').length,0);
  h.submit(); h.submit();
  assert.deepEqual([h.state().answers.length,h.state().answers[0].status],[1,'correct']);
  const w = setup();
  w.evalJS("startRound({mode:'daily',areas:['thorax'],date:localDayKey(),questions:[byId['thorax-chamber-region']]})");
  w.query('visualStation','[data-region="lv"]').fire('keydown',{key:' '});
  w.submit();
  assert.equal(w.state().answers[0].status,'wrong'); // no retry for visual stations
  assert.equal(w.$('visualStation').querySelectorAll('.region-wrong').length,1);
});
test('reorder: Move up/down and drag change the order until Submit; marking is exact', () => {
  const h = setup();
  h.evalJS("startRound({mode:'level',area:'thorax',level:2,areas:['thorax'],date:localDayKey(),questions:[byId['thorax-right-heart-flow']]})");
  const q = h.current();
  assert.deepEqual(h.state().order,q.items.map((i) => i.id));
  h.query('visualStation','[data-item="svc"]').querySelector('[data-move="up"]').click();
  assert.equal(h.state().order[0],'svc');
  assert.match(h.text('reorderStatus'),/SVC is now step 1 of 4/);
  assert.equal(h.state().duration,50);
  h.query('visualStation','[data-item="svc"]').querySelector('[data-move="down"]').click();
  assert.match(h.text('reorderStatus'),/SVC is now step 2 of 4/);
  h.query('visualStation','[data-item="svc"]').querySelector('[data-move="up"]').click();
  const item = (id) => h.query('visualStation',`[data-item="${id}"]`);
  const dt = { setData(){}, getData:() => 'ra', effectAllowed:'', dropEffect:'' };
  item('ra').fire('dragstart',{dataTransfer:dt});
  item('svc').fire('drop',{dataTransfer:dt});
  assert.equal(h.state().order[0],'ra');
  assert.equal(h.state().running,true);
  h.submit();
  assert.equal(h.state().answers[0].status,'wrong');
  assert.equal(h.$('visualStation').querySelectorAll('.flow-wrong').length > 0,true);
  assert.deepEqual(h.$('visualStation').querySelectorAll('.flow-name').map((n) => n.textContent),['SVC','Right atrium','Right ventricle','Pulmonary trunk']);
  assert.deepEqual(h.$('visualStation').querySelectorAll('.flow-via').map((n) => n.textContent),['','Via Tricuspid valve','Via Pulmonary valve']);
  h.forward(60000);
  assert.equal(h.$('resolutionPanel').hidden,false);
  const ok = setup();
  ok.evalJS("startRound({mode:'daily',areas:['thorax'],date:localDayKey(),questions:[byId['thorax-right-heart-flow']]})");
  assert.equal(ok.state().duration,25);
  ok.answer(true);
  assert.equal(ok.state().answers[0].status,'correct');
  assert.equal(R.mark(q,[...q.correctOrder].reverse()),false);
});
test('Daily character shows calm, strained and urgent poses, then resets at the next station', () => {
  const h = setup();
  h.filter(['upper']); h.click('dailyButton');
  const col = () => h.evalJS("document.querySelector('.scene-column').dataset.pressure");
  assert.equal(col(),'calm');
  h.forward(13500); assert.equal(col(),'strained');
  h.forward(8000);  assert.equal(col(),'urgent');
  assert.equal(h.text('moodBadge'),'PANIC!');
  const q = h.current();
  h.draft(q.type === 'text' ? 'definitely wrong' : ''); if (q.type === 'text') { h.submit(); assert.equal(h.text('moodBadge'),'Ouch! Try again'); h.forward(700); assert.equal(h.text('moodBadge'),'PANIC!'); h.draft(q.accepted[0]); h.submit(); }
  else h.answer(true);
  assert.equal(h.evalJS("document.querySelector('.scene-column').dataset.beat"),'correct');
  h.next();
  assert.equal(col(),'calm');
  assert.equal(h.evalJS("document.querySelector('.scene-column').dataset.beat"),'play');
  assert.equal(h.text('moodBadge'),'Steady');
});


test('startup warning identifies the first failed file or syntax error', () => {
  for (const source of ['index.html','PLAY-ANAT-OOPS.html']) {
    const code = read(source).match(/<script>([\s\S]*?)<\/script>/)[1];
    const handlers = {};
    let warning;
    vm.runInNewContext(code,{
      window:{ addEventListener:(name,fn) => { handlers[name] = fn; } },
      document:{
        addEventListener:(name,fn) => { handlers[name] = fn; },
        getElementById:() => warning
      }
    });
    handlers.error({filename:'file:///test/rules.js',lineno:11,message:'Unexpected end of input'});
    handlers.error({filename:'file:///test/game.js',lineno:4,message:'RULES is not defined'});
    warning={hidden:false,textContent:'Generic warning'};
    handlers.DOMContentLoaded();
    assert.equal(warning.textContent,'The game stopped loading at rules.js line 11. Unexpected end of input');
    assert.match(read(source),/<div class="app-shell" inert>/);
  }
});
