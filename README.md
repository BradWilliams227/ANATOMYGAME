# ANAT-OOPS! v5.2

A six-station anatomy arcade and Levels trail. The questions, explanations, and original schematic diagrams are draft teaching material for review, not official University of Manchester CCA stations.

## Play or edit

- **To play or share:** Download `PLAY-ANAT-OOPS.html` and double-click it in a browser. It is self-contained and works without a connection, account, or Node.
- **To edit:** Extract the entire **ANAT-OOPS-v5.2-cel-shaded-source.zip** into a fresh folder, then open its `index.html`. Keep `styles.css`, `questions.js`, `scenes.js`, `rules.js`, and `game.js` beside it with their exact names. Don’t mix them with older copies.
- **Startup:** Nine category toggles should appear and the yellow warning should disappear. If it remains, this build reports the first file or script error it detects. Try the standalone to rule out a missing or renamed companion file.

## Station bank

See `COVERAGE.md` for which stations have a correction diagram and the IDs still uncovered (`node coverage.cjs` regenerates it).

| Category | LV.1 | LV.2 | LV.3 | LV.4 |
| --- | ---: | ---: | ---: | ---: |
| Head | 8 | 8 | 8 | 8 |
| Neuroanatomy | 8 | 8 | 8 | 8 |
| Neck | 8 | 8 | 8 | 8 |
| Thorax | 9 | 9 | 8 | 8 |
| Back | 8 | 8 | 8 | 8 |
| Upper Limb | 8 | 8 | 8 | 8 |
| Lower Limb | 8 | 8 | 8 | 8 |
| Abdomen | 8 | 8 | 8 | 8 |
| Pelvis | 8 | 8 | 8 | 8 |

**290 stations across 36 pools. No pool falls short of eight.** The bank has 277 short-text stations and 13 non-text stations: tap, navigation, labelling, region selection and reordering. Thorax LV.1 and LV.2 each hold a ninth (new-format) station. Visual stations are sampled like other questions, so not every round will include one.

## Game rules

- **Daily** draws six from the chosen categories, never from an excluded category. The local start date and exact selection fix the deck. One result is saved for each pair. The 25-second timer starts after the task and controls have been set up and stops when the station is resolved. Correct answers score `round(350 + 650 × remaining / duration)`. Text permits retries. An incorrect final answer or timeout scores zero. The cartoon has an entrance, then calm, strained and urgent poses as time runs down (with a text mood badge for reduced motion), and distinct retry, correct, wrong, and timeout reactions. Only the cartoon moves. **Corrections are player-paced in every mode:** they stay until you choose **Next station** or **See results**. A button press in the same instant as a submission is ignored, so a single keypress cannot skip the correction.
- **Levels** draws six distinct questions from exactly one category and level. It requires at least eight in the pool and changes at least one on retry. The question screen is a separate practice sheet with a station number, six-star tracker and larger diagrams. Text, tap and region have 35 seconds. Navigation, labels and reorder have 50 seconds. Each station accepts one submission. A round’s best score is retained. A single 6/6 run opens the next level of that category. Read corrections at your own pace; the correct answer, explanation and a labelled or highlighted diagram stay on screen.
- **Review** stays inside Training with Dr Caliper. It draws from category-level pairs already attempted in Training and does not award progression stars.
- **Visual controls:** Click or tap a numbered marker to submit a tap station. In navigation, browse and select freely until you choose **Submit**. For labels, drag with a mouse or select each label and then its marker. Tab and Enter or Space offer a keyboard alternative. **Region** stations: tap a shape (or Tab to it and press Enter or Space) and change your mind until **Submit**. **Reorder** stations: drag steps, or use each step’s **Move up** and **Move down** buttons, then **Submit**. Neither reveals the answer before submission. The correct target, placements, region or order appear after marking.
- **Reduced motion** uses static expressions, colours and text as feedback. It does not change timers or scoring.

## Existing saves

On the first opening of v5 Training from the same browser storage origin as v4, the game copies applicable best scores and attempted flags. Upper Limb LV.1–LV.4 keeps its history. Cardiovascular LV.1 moves to Thorax LV.1 and Gastro LV.1 moves to Abdomen LV.1. A previous station set also carries over if all its IDs still belong to the equivalent pool. All old records remain intact. Ambiguous or previously unavailable pools are not copied. Old Daily results are not reused because the new bank and category selections define a different challenge.

A different folder or filename may have separate storage when opened via `file://`. If you use a local server, preserve the same browser profile, hostname and port to keep the same storage origin. A free local server is optional. If Python is available, run `python3 -m http.server 8000 --bind 127.0.0.1` from the extracted folder, or use `py` instead of `python3` on Windows. Open [localhost:8000/index.html](http://localhost:8000/index.html). If storage is unavailable, the game plays normally and uses temporary in-page progress.

## Manual browser checklist

1. **Start:** Open the standalone with Wi-Fi off, then open editable `index.html` from the extracted folder. Both should show nine category toggles in the order above and no yellow warning.
2. **Daily:** Select only Upper Limb. Finish all six stations. Try a wrong text guess followed by a correct answer, and let another station expire. Watch for different reactions, no movement in controls, readable corrections and only Upper Limb stations in the breakdown.
3. **Levels:** Complete one level, retry it and compare the six questions as a set. Answer all six correctly to unlock the next level. Refresh and reopen Training. Check that the stars and unlock remain.
4. **Visual:** Thorax LV.1 contains the LAD tap station. Abdomen LV.1 contains the caecum navigation station. Upper Limb LV.1 contains elbow labels. Retry if a station wasn’t sampled. Verify the correction diagram and try the keyboard or tap-to-label option.
5. **Mobile and reduced motion:** Narrow the browser or open the game on a phone. Check that the timer, text and markers stay easy to use without sideways scrolling. Enable your device’s Reduce Motion setting and reload. Feedback should still appear without cartoon animation.

## Maintain or verify the source

- Add stations to `questions.js`. Every question has one stable `id`, one primary `area`, `level`, `type`, `text`, a display `answer`, and `explanation`. Existing IDs must stay stable even when a category name changes.
- For text, use the `t(...)` helper and explicit accepted answers. Broader matching is opt-in through `typoTerms` and negatives may go in `reject`. For visual stations, use a diagram, unique target IDs and either a correct target or complete label placements. `type:'region'` needs `diagram` (a key in `CORRECTION_DIAGRAMS`), `regions:[{id,name}]` and `correctRegion`; `type:'reorder'` needs `items`, a non-solved starting order, and `correctOrder`. To give a text question a correction diagram, add `CORRECTIONS['question-id'] = { diagram:'key', highlight:['region-id'] }`; the diagram must exist in `CORRECTION_DIAGRAMS` with matching `data-region` shapes and callout positions. Draw only what is anatomically accurate. SVG artwork is authored in the source and kept separate from the animated scene.
- If Python is available, run `python3 build-standalone.py` to regenerate the share file after editing, or `python3 build-standalone.py --check` for exact parity. Playing either build needs no build step.
- **Checks run for this release:** `node --check game.js`, `node --test tests.cjs controller-tests.cjs`, `python3 build-standalone.py --check` and `node coverage.cjs --check`. The controller tests exercise the JavaScript against a simulated DOM and clock, including a complete Daily round in both builds and complete Levels rounds across all 36 pools.
- **Browser checks:** Chromium failed to launch in the release workspace. On a machine with Node, install the test dependencies with `npm install --no-save playwright` and `npx playwright install chromium`, then run `node browser-tests.cjs` from the extracted folder. The suite covers the four-step Thorax LV.2 flow with keyboard, mouse drag and emulated touch buttons, checks phone-width layout, and exercises offline builds. No physical touchscreen or screen reader was tested.
- The README’s content-review note stands: questions, explanations and diagrams are draft teaching material for review.

Suggested anatomy cross-checks: [Head](https://teachmeanatomy.info/head/), [Neck](https://teachmeanatomy.info/neck/), [Lungs](https://teachmeanatomy.info/thorax/organs/lungs/), [Vertebral column](https://teachmeanatomy.info/back/bones/vertebral-column/), [Lower Limb](https://teachmeanatomy.info/lower-limb/), [Pelvis](https://teachmeanatomy.info/pelvis/), and [Coronary arteries](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature/). The original SVGs are simplified diagrams, not reproductions of reference art.

## v5.2 schematic references

The vena cava correction for `cardio-svc` uses its own anterior cutaway, leaving the shared heart schematic in place for the left atrium, tricuspid valve, pulmonary trunk, apex, mitral valve, interventricular septum and chamber-selection stations. In the cutaway, the SVC enters the atrial roof and the IVC enters posteroinferiorly. The cutaway does not show every right atrial inlet. [Kenhub, The atria of the heart](https://www.kenhub.com/en/library/anatomy/the-atria-of-the-heart)

The four milestones omit the valves from the list to be sorted. The correction shows the tricuspid and pulmonary valves on the relevant transitions and ends at the pulmonary trunk, before it branches into the pulmonary arteries. The papillary-muscle inset shows the closed mitral valve during ventricular systole. [OpenStax, Heart Anatomy](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)

The original lateral lung views distinguish the two right-lung fissures and show the lingula as a projection of the left superior lobe, not as a separate lobe. The pleura section exaggerates the spaces so both pleural linings and the visceral fold into the fissure can be seen. [TeachMeAnatomy, The Lungs](https://teachmeanatomy.info/thorax/organs/lungs/), [NCI SEER, Book 4: Human Anatomy as Related to Tumor Formation, Lung](https://seer.cancer.gov/archive/training/manuals/Book4.pdf), [OpenStax, The Lungs](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-2-the-lungs)
