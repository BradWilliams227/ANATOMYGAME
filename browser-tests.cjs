'use strict';

// Optional integration checks. Run with Playwright and Chromium installed.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const R = require('./rules.js');
const {QUESTIONS,AREAS} = require('./questions.js');
const files = {
  '/index.html':'text/html; charset=utf-8', '/styles.css':'text/css; charset=utf-8',
  '/questions.js':'text/javascript; charset=utf-8', '/scenes.js':'text/javascript; charset=utf-8',
  '/rules.js':'text/javascript; charset=utf-8', '/game.js':'text/javascript; charset=utf-8'
};
const date = Array.from({length:28},(_,i) => `2026-11-${String(i + 1).padStart(2,'0')}`).find((day) =>
  R.dailySet(QUESTIONS,day,['upper']).some((q) => q.id === 'q1-triceps'));
const when = new Date(date + 'T12:00:00Z');
const expectedDaily = R.dailySet(QUESTIONS,date,['upper']).map((q) => q.id);
const progressKey = 'anat-oops:v5:progress';
const eq = (actual,expected) => assert.deepEqual(actual,expected);
const getQ = (page) => page.evaluate(() => gameState.questions[gameState.index]);
const getState = (page) => page.evaluate(() => ({
  mode:gameState.mode, index:gameState.index, running:gameState.running, ids:gameState.questions.map((q) => q.id),
  answers:gameState.answers, selected:gameState.target, placements:gameState.placements
}));
const text = async (page,id) => (await page.locator('#' + id).innerText()).trim();
async function prepare(context,url) {
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror',(error) => errors.push(error));
  await page.clock.install({time:when});
  await page.clock.pauseAt(new Date(+when + 1000));
  await page.goto(url);
  eq(await page.locator('#assetWarning').isHidden(),true);
  eq(await page.locator('#dailyFilters input:checked').count(),9);
  return {page,errors};
}
async function filter(page,ids,mobile = false) {
  for (const {id} of AREAS) {
    const check = page.locator(`#dailyFilters input[value="${id}"]`);
    if (await check.isChecked() === ids.includes(id)) continue;
    const chip = page.locator(`.filter-chip:has(input[value="${id}"])`);
    if (mobile) await chip.tap(); else await chip.click();
  }
}
async function submitText(page,answer) {
  const field = page.locator('#answerInput');
  await field.fill(answer);
  await field.press('Enter');
}
async function keyPress(page,selector) {
  const target = page.locator(selector);
  await target.focus();
  await page.keyboard.press('Enter');
}
async function placeLabels(page,q,correct,method) {
  const entries = Object.entries(q.correctPlacements);
  const labels = entries.map(([,id]) => id);
  if (!correct) [labels[0],labels[1]] = [labels[1],labels[0]];
  for (let i = 0; i < entries.length; i++) {
    const label = `[data-label="${labels[i]}"]`;
    const slot = `#visualStation [data-target="${entries[i][0]}"]`;
    if (method === 'drag') {
      await page.locator(label).dragTo(page.locator(slot));
    } else {
      await keyPress(page,label);
      await keyPress(page,slot);
    }
  }
  eq(Object.keys((await getState(page)).placements).length,q.labels.length);
  await keyPress(page,'#visualSubmit');
}
async function answerStation(page,correct,method = 'keyboard') {
  const q = await getQ(page);
  if (q.type === 'text') await submitText(page,correct ? q.accepted[0] : 'definitely wrong');
  if (q.type === 'labels') await placeLabels(page,q,correct,method);
  if (q.type === 'tap') await keyPress(page,`#visualStation [data-target="${correct ? q.correctTarget : 'rca'}"]`);
  if (q.type === 'region') {
    const id = correct ? q.correctRegion : q.regions.find((r) => r.id !== q.correctRegion).id;
    await keyPress(page,`#visualStation [data-region="${id}"]`);
    eq((await getState(page)).running,true);
    await keyPress(page,'#visualSubmit');
  }
  if (q.type === 'reorder') {
    if (correct) {
      for (const [i,id] of q.correctOrder.entries()) {
        while ((await page.evaluate(() => gameState.order)).indexOf(id) > i) {
          await keyPress(page,`#visualStation [data-item="${id}"] [data-move="up"]`);
        }
      }
    }
    eq((await getState(page)).running,true);
    await keyPress(page,'#visualSubmit');
  }
  if (q.type === 'navigate') {
    await keyPress(page,'#nextView');
    await keyPress(page,`#visualStation [data-target="${correct ? q.correctTarget : 'appendix'}"]`);
    eq((await getState(page)).running,true);
    await keyPress(page,'#visualSubmit');
  }
}
async function next(page) {
  // Player-paced: a click in the same instant as the submission is ignored (keypress guard).
  await page.clock.fastForward(460);
  await page.locator('#nextButton').click();
}
async function overflows(page) {
  eq(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth),false);
}
async function dailyScenario(context,url,{offline = false} = {}) {
  const {page,errors} = await prepare(context,url);
  await filter(page,[]);
  assert.match(await text(page,'dailyPoolNote'),/Select at least one area/);
  await filter(page,['upper']);
  await page.locator('#dailyButton').click();
  eq((await getState(page)).ids,expectedDaily);
  eq(await page.locator('#dailyCommand').isVisible(),true);
  eq(await page.locator('#levelsStationBanner').isHidden(),true);
  const timeoutIndex = expectedDaily.findIndex((id) => id !== 'q1-triceps' && QUESTIONS.find((q) => q.id === id).type === 'text');
  const unchangedIndex = expectedDaily.findIndex((id,i) => i !== timeoutIndex && id !== 'q1-triceps' && QUESTIONS.find((q) => q.id === id).type === 'text');
  for (let i = 0; i < 6; i++) {
    const q = await getQ(page);
    if (q.id === 'q1-triceps') {
      await submitText(page,'biceps brachii');
      eq((await getState(page)).running,true);
      eq(await page.locator('#submitButton').isDisabled(),true);
      eq(await page.locator('.scene-column').getAttribute('data-beat'),'retry');
      await page.clock.fastForward(660);
      await submitText(page,'tricep brachi');
      assert.match(await text(page,'resolutionStatus'),/Correct/);
      eq(await page.locator('.scene-column').getAttribute('data-beat'),'correct');
      eq((await getState(page)).answers.at(-1).attempts.map((a) => [a.text,a.accepted]),[['biceps brachii',false],['tricep brachi',true]]);
    } else if (i === timeoutIndex) {
      await page.locator('#answerInput').fill('unsubmitted draft <b>');
      await page.clock.fastForward(25010);
      eq(await text(page,'timerValue'),'0.0');
      assert.match(await text(page,'resolutionStatus'),/Time’s up/);
      eq(await page.locator('.scene-column').getAttribute('data-beat'),'timeout');
      eq((await getState(page)).answers.at(-1).score,0);
      eq((await getState(page)).answers.at(-1).draft,'unsubmitted draft <b>');
      assert.equal(await page.locator('#resolutionAnswer').innerText(),q.answer);
    } else if (i === unchangedIndex) {
      await submitText(page,'literal incorrect');
      await page.clock.fastForward(25010);
      const a = (await getState(page)).answers.at(-1);
      eq([a.status,a.attempts.length,a.draft],['timeout',1,null]);
    } else {
      await answerStation(page,true);
    }
    // Corrections are player-paced: nothing advances, however long the clock runs.
    if (i === timeoutIndex) {
      await page.clock.fastForward(60000);
      eq((await getState(page)).index,i);
      eq(await page.locator('#resolutionPanel').isVisible(),true);
      eq(await text(page,'timerValue'),'0.0');
    }
    await next(page);
  }
  eq(await page.locator('.breakdown-item').count(),6);
  assert.match(await text(page,'resultsMessage'),/Selected: Upper Limb. Appeared in this round: Upper Limb/);
  assert.match(await text(page,'breakdownList'),/biceps brachii[\s\S]*tricep brachi/);
  assert.match(await text(page,'breakdownList'),/unsubmitted draft <b>/);
  eq(await page.locator('.review-value b').count(),0);
  const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)),R.dailyKey(date,['upper']));
  eq(stored.areas,['upper']);
  await page.reload();
  await filter(page,['upper']);
  assert.match(await text(page,'dailyButton'),/view today/i);
  await page.locator('#dailyButton').click();
  eq(await text(page,'finalScore'),stored.answers.reduce((sum,a) => sum+a.score,0).toLocaleString('en-GB'));
  await page.locator('#homeButton').click();
  await filter(page,['thorax']);
  assert.match(await text(page,'dailyButton'),/play today/i);
  await page.locator('#dailyButton').click();
  eq((await getState(page)).ids,R.dailySet(QUESTIONS,date,['thorax']).map((q) => q.id));
  // Place the submit after the deadline but before the clock dispatches a frame.
  const q = await getQ(page);
  if (q.type === 'text') await page.locator('#answerInput').fill(q.accepted[0]);
  await page.evaluate(() => {
    gameState.deadline = performance.now() - 1;
    if (gameState.questions[gameState.index].type === 'tap') document.querySelector('[data-target=lad]').click();
    else document.getElementById('answerForm').dispatchEvent(new Event('submit',{cancelable:true}));
  });
  eq((await getState(page)).answers.at(-1).status,'timeout');
  eq((await getState(page)).answers.at(-1).score,0);
  eq(errors,[]);
  if (offline) eq(await page.evaluate(() => performance.getEntriesByType('resource').map((r) => r.name)),[]);
  await page.close();
  return stored.answers.map(({id,status,score,attempts,draft}) => ({id,status,score,attempts,draft}));
}
async function trainingScenario(context,url) {
  const {page,errors} = await prepare(context,url);
  await page.locator('#trainingNav').click();
  eq(await page.locator('#trainingNav').getAttribute('aria-current'),'page');
  eq(await page.locator('#reviewButton').isDisabled(),true);
  eq(await page.locator('[data-level="2"]').isDisabled(),true);
  let previous = [];
  let dragChecked = false;
  for (const [wanted,earned,best] of [[3,3,3],[5,2,5],[4,0,5],[6,1,6]]) {
    await page.locator('[data-level="1"]').click();
    eq(await page.locator('#levelsStationBanner').isVisible(),true);
    eq(await page.locator('#dailyCommand').isHidden(),true);
    const ids = (await getState(page)).ids;
    assert.equal(new Set(ids).size,6);
    assert.notDeepEqual([...ids].sort(),[...previous].sort());
    previous = ids;
    for (let i = 0; i < 6; i++) {
      const q = await getQ(page);
      eq([q.area,q.level],['upper',1]);
      const method = q.type === 'labels' && !dragChecked ? 'drag' : 'keyboard';
      await answerStation(page,i < wanted,method);
      if (method === 'drag') dragChecked = true;
      // Repeated submission after the first mark must not add a second attempt.
      await page.evaluate(() => document.getElementById('answerForm').dispatchEvent(new Event('submit',{cancelable:true})));
      const a = (await getState(page)).answers.at(-1);
      eq([a.status,a.attempts.length],[i < wanted ? 'correct' : 'wrong',1]);
      eq(await page.locator('#resolutionPanel').isVisible(),true);
      if (q.type === 'labels') {
        eq(await page.locator('#visualStation .marker-correct').count(),3);
        assert.match(await text(page,'visualStation'),/A: Humerus · B: Radius · C: Ulna/);
      }
      await next(page);
    }
    const note = await text(page,'resultsProgressNote');
    assert.match(note,new RegExp(`\\+${earned} new stars? · ${best}/6 on the map`));
    await page.locator('#homeButton').click();
    eq(await page.locator('[data-level="1"] .level-stars').innerText(),'★'.repeat(best)+'☆'.repeat(6-best));
    eq(await page.locator('[data-level="2"]').isDisabled(),best < 6);
  }
  eq(dragChecked,true);
  eq(await page.locator('[data-level="3"]').isDisabled(),true);
  await page.reload();
  await page.locator('#trainingNav').click();
  eq(await page.locator('[data-level="2"]').isDisabled(),false);
  eq(await page.locator('[data-level="1"] .level-stars').innerText(),'★★★★★★');
  await page.locator('[data-area="abdomen"]').click();
  eq(await page.locator('[data-level="2"]').isDisabled(),true);
  eq(await page.locator('[data-level="2"]').getAttribute('data-state'),'locked');
  await page.locator('[data-level="1"]').click();
  // Mark one station so Gastro LV.1 enters the Review pool.
  await answerStation(page,false);
  page.once('dialog',(dialog) => dialog.accept());
  await page.locator('#leaveButton').click();
  eq(await page.locator('#reviewButton').isEnabled(),true);
  const beforeReview = await page.evaluate((key) => localStorage.getItem(key),progressKey);
  await page.locator('#reviewButton').click();
  eq(await page.locator('[data-scene="examiner"]').count(),1);
  const reviewIds = (await getState(page)).ids;
  assert.equal(QUESTIONS.filter((q) => reviewIds.includes(q.id) && q.area === 'upper' && q.level === 1).length,3);
  assert.equal(QUESTIONS.filter((q) => reviewIds.includes(q.id) && q.area === 'abdomen' && q.level === 1).length,3);
  for (let i = 0; i < 6; i++) {
    await answerStation(page,true);
    await next(page);
  }
  assert.match(await text(page,'resultsMessage'),/No progression stars/);
  eq(await page.evaluate((key) => localStorage.getItem(key),progressKey),beforeReview);
  eq(errors,[]);
  await page.close();
}
async function openStation(page,area,type) {
  await page.locator(`[data-area="${area}"]`).click();
  for (let retry = 0; retry < 8; retry++) {
    await page.locator('[data-level="1"]').click();
    const deck = (await getState(page)).ids;
    const index = deck.findIndex((id) => QUESTIONS.find((q) => q.id === id).type === type);
    if (index >= 0) {
      for (let i = 0; i < index; i++) { await answerStation(page,false); await next(page); }
      return;
    }
    page.once('dialog',(dialog) => dialog.accept());
    await page.locator('#leaveButton').click();
  }
  throw new Error('Visual station was not sampled across retries.');
}
async function mobileScenario(context,url) {
  const {page,errors} = await prepare(context,url);
  await overflows(page);
  await filter(page,['abdomen'],true);
  eq(await page.locator('#dailyButton').isEnabled(),true);
  await page.locator('#dailyButton').tap();
  eq(await page.locator('#sceneSurface svg').evaluate((e) => getComputedStyle(e).animationName),'none');
  await overflows(page);
  page.once('dialog',(dialog) => dialog.accept());
  await page.locator('#leaveButton').tap();
  await page.locator('#trainingNav').tap();
  await overflows(page);
  eq(await page.locator('#examinerPortrait svg .examiner-eyes').evaluate((e) => getComputedStyle(e).animationName),'none');
  await openStation(page,'abdomen','navigate');
  await overflows(page);
  let s = await getState(page);
  const previousCount = s.answers.length;
  await page.locator('#nextView').tap();
  await page.locator('[data-target="caecum"]').tap();
  await page.locator('#prevView').tap();
  s = await getState(page);
  eq([s.running,s.answers.length,s.selected],[true,previousCount,'caecum']);
  await page.locator('#visualSubmit').tap();
  eq((await getState(page)).answers.at(-1).status,'correct');
  eq(await page.locator('[data-target="caecum"].marker-correct').count(),1);
  await overflows(page);
  page.once('dialog',(dialog) => dialog.accept());
  await page.locator('#leaveButton').tap();
  await openStation(page,'thorax','tap');
  await overflows(page);
  await page.locator('[data-target="rca"]').tap();
  eq((await getState(page)).answers.at(-1).status,'wrong');
  eq(await page.locator('[data-target="lad"].marker-correct').count(),1);
  eq(await page.locator('.scene-column').getAttribute('data-beat'),'wrong');
  eq(await page.locator('[data-target="rca"].marker-wrong').count(),1);
  eq(await page.locator('path[data-region="lad"].region-correct').count(),1);
  page.once('dialog',(dialog) => dialog.accept());
  await page.locator('#leaveButton').tap();
  await openStation(page,'upper','labels');
  await overflows(page);
  const q = await getQ(page);
  eq(await page.locator('#visualSubmit').isDisabled(),true);
  for (const [slot,label] of Object.entries(q.correctPlacements)) {
    await page.locator(`[data-label="${label}"]`).tap();
    await page.locator(`[data-target="${slot}"]`).tap();
  }
  await page.locator('#visualSubmit').tap();
  eq((await getState(page)).answers.at(-1).status,'correct');
  assert.match(await text(page,'visualStation'),/A: Humerus · B: Radius · C: Ulna/);
  eq(errors,[]);
  await page.close();
}

async function openThoraxFixture(page,ids,level) {
  await page.evaluate(({ids,level}) => startRound({
    mode:'level',area:'thorax',level,areas:['thorax'],date:localDayKey(),
    questions:ids.map((id) => byId[id])
  }),{ids,level});
}
async function screenshot(target,name) {
  if (process.env.ANAT_OOPS_SCREENSHOTS) {
    await fs.mkdir(process.env.ANAT_OOPS_SCREENSHOTS,{recursive:true});
    await target.screenshot({path:path.join(process.env.ANAT_OOPS_SCREENSHOTS,name + '.png')});
  }
}
async function heartFlowScenario(context,url,input) {
  const {page,errors} = await prepare(context,url);
  await openThoraxFixture(page,['thorax-right-heart-flow','thorax-mitral'],2);
  const row = (id) => page.locator(`#visualStation [data-item="${id}"]`);
  const order = () => page.locator('#visualStation .reorder-item').evaluateAll((items) => items.map((item) => item.dataset.item));
  eq(await page.evaluate(() => gameState.duration),50);
  eq(await order(),['rv','svc','ra','pt']);
  eq(await page.locator('#visualSubmit').isDisabled(),true);
  await overflows(page);
  if (input === 'drag') {
    await row('rv').locator('.reorder-name').dragTo(row('ra').locator('.reorder-name'));
  } else if (input === 'touch') {
    await row('rv').getByRole('button',{name:'Move Right ventricle down'}).tap();
    await row('rv').getByRole('button',{name:'Move Right ventricle down'}).tap();
    await screenshot(page.locator('#visualStation'),'ordering-320');
  } else {
    // Tab into the reorder list, move the row with Space, and verify focus follows it.
    await page.locator('#visualStation .reorder-list').evaluate((list) => {
      list.tabIndex = -1;
      list.focus();
    });
    await page.keyboard.press('Tab');
    eq(await page.evaluate(() => document.activeElement.getAttribute('aria-label')),'Move Right ventricle down');
    await page.keyboard.press('Space');
    eq(await order(),['svc','rv','ra','pt']);
    eq(await page.evaluate(() => document.activeElement.getAttribute('aria-label')),'Move Right ventricle down');
    await page.keyboard.press('Space');
    await keyPress(page,'[data-item="rv"] [data-move="up"]');
    eq(await order(),['svc','rv','ra','pt']);
    await keyPress(page,'[data-item="rv"] [data-move="down"]');
  }
  eq(await order(),['svc','ra','rv','pt']);
  eq((await getState(page)).running,true);
  eq(await page.locator('#resolutionPanel').isHidden(),true);
  if (input === 'touch') await page.locator('#visualSubmit').tap();
  else if (input === 'keyboard') await keyPress(page,'#visualSubmit');
  else await page.locator('#visualSubmit').click();
  eq((await getState(page)).answers[0].status,'correct');
  eq(await page.locator('.flow-name').allTextContents(),['SVC','Right atrium','Right ventricle','Pulmonary trunk']);
  eq(await page.locator('.flow-via').allTextContents(),['','Via Tricuspid valve','Via Pulmonary valve']);
  eq(await page.locator('.flow-right').count(),4);
  await page.clock.fastForward(60000);
  eq((await getState(page)).index,0);
  eq(await page.locator('#resolutionPanel').isVisible(),true);
  await overflows(page);
  if (input === 'touch') await screenshot(page.locator('#visualStation'),'flow-correction-320');
  if (input === 'keyboard') await keyPress(page,'#nextButton');
  else if (input === 'touch') await page.locator('#nextButton').tap();
  else await page.locator('#nextButton').click();
  eq((await getState(page)).index,1);
  eq((await getQ(page)).id,'thorax-mitral');
  eq(errors,[]);
  await page.close();
}
async function thoraxArtScenario(context,url) {
  const {page,errors} = await prepare(context,url);
  await overflows(page);
  const title = await page.locator('#landingTitle').boundingBox();
  const play = await page.locator('#dailyButton').boundingBox();
  const art = await page.locator('.zine-mascot').boundingBox();
  assert.ok(title.y + title.height < play.y);
  assert.ok(play.y + play.height < art.y);
  assert.ok(art.width >= 250 && art.x + art.width <= 320);
  await screenshot(page.locator('.daily-hero'),'landing-320');

  const references = [
    ['cardio-svc',['svc']],
    ['thorax-right-lobes',['superior','middle','inferior']],
    ['thorax-fissure',['horizontal']],
    ['thorax-lingula',['superior']],
    ['thorax-visceral-pleura',['visceral']],
    ['thorax-papillary',['papillary']]
  ];
  for (const [id,regions] of references) {
    await openThoraxFixture(page,[id,'thorax-mitral'],id === 'cardio-svc' ? 1 : 2);
    await submitText(page,(await getQ(page)).accepted[0]);
    const figure = page.locator('#visualStation .correction-figure');
    const svg = figure.locator('svg');
    eq(await svg.locator('.region-correct').evaluateAll((paths) => paths.map((p) => p.dataset.region)),regions);
    eq(await svg.evaluate((s) => {
      const view = s.viewBox.baseVal;
      return [...s.querySelectorAll('text')].filter((label) => {
        const b = label.getBBox();
        return b.x < view.x || b.y < view.y || b.x + b.width > view.width || b.y + b.height > view.height;
      }).map((t) => t.textContent);
    }),[]);
    if (id === 'cardio-svc') {
      assert.match(await svg.getAttribute('aria-label'),/separate opening at the top.*posteroinferior opening/);
      const y = (label) => svg.getByText(label,{exact:true}).getAttribute('y').then(Number);
      assert.ok(await y('Superior vena cava') < await y('Right atrium'));
      assert.ok(await y('Right atrium') < await y('Inferior vena cava'));
    }
    await overflows(page);
    await screenshot(figure,id + '-320');
  }
  eq(errors,[]);
  await page.close();
}

async function main() {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(),'anat-oops-'));
  const standalone = path.join(temp,'PLAY-ANAT-OOPS.html');
  await fs.copyFile(path.join(__dirname,'PLAY-ANAT-OOPS.html'),standalone);
  const server = http.createServer(async (req,res) => {
    if (!Object.hasOwn(files,req.url)) { res.writeHead(404).end(); return; }
    res.writeHead(200,{'Content-Type':files[req.url]});
    res.end(await fs.readFile(path.join(__dirname,req.url.slice(1))));
  });
  await new Promise((resolve) => server.listen(0,'127.0.0.1',resolve));
  const url = `http://127.0.0.1:${server.address().port}/index.html`;
  let browser;
  try {
    browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined,headless:true});
    const options = {timezoneId:'Europe/London',reducedMotion:'reduce',viewport:{width:1280,height:850}};
    const editable = await browser.newContext(options);
    const standaloneContext = await browser.newContext({...options,offline:true});
    const a = await dailyScenario(editable,url);
    const b = await dailyScenario(standaloneContext,pathToFileURL(standalone).href,{offline:true});
    eq(a,b);
    console.log('PASS · strict filters, Daily retry + timeout/draft, speed scoring, reload/save, deadline guard and offline/equivalent Daily results');
    await trainingScenario(editable,url);
    console.log('PASS · same-pool retries, one-submit marking, keyboard and mouse drag, 3 → 5 → 4 → 6 stars, reload, mixed Review');
    const mobile = await browser.newContext({...options,viewport:{width:320,height:568},hasTouch:true,isMobile:true,deviceScaleFactor:2});
    await mobileScenario(mobile,url);
    console.log('PASS · 320×568 touch filters, bowel navigation/commit, LAD hit targets, tap-to-label, correction diagrams and reduced motion');
    await heartFlowScenario(editable,url,'keyboard');
    await heartFlowScenario(editable,url,'drag');
    await heartFlowScenario(mobile,url,'touch');
    console.log('PASS · four-step flow via keyboard, mouse drag and emulated touch; valves in correction, unchanged timer, Next required');
    await thoraxArtScenario(mobile,url);
    console.log('PASS · 320px landing and new Thorax diagrams fit; SVC is separately labelled and highlighted');
    const localEditable = pathToFileURL(path.join(__dirname,'index.html')).href;
    const {page,errors} = await prepare(standaloneContext,localEditable);
    await page.locator('#dailyButton').click();
    eq((await getState(page)).running,true);
    eq(errors,[]);
    await page.close();
    console.log('PASS · editable file:// starts offline, with all companion assets available');
  } finally {
    if (browser) await browser.close();
    server.close();
    await fs.rm(temp,{recursive:true,force:true});
  }
}
main().catch((error) => { console.error(error); process.exitCode=1; });
