// Content only. All questions and inline SVGs are draft teaching material.
// See README.md for the station schema. Keep IDs stable once published.
const AREAS = [
  { id: 'head', name: 'Head', icon: '◉' },
  { id: 'neuro', name: 'Neuroanatomy', icon: '✺' },
  { id: 'neck', name: 'Neck', icon: '↕' },
  { id: 'thorax', name: 'Thorax', icon: '♥' },
  { id: 'back', name: 'Back', icon: '≋' },
  { id: 'upper', name: 'Upper Limb', icon: '✦' },
  { id: 'lower', name: 'Lower Limb', icon: '⤴' },
  { id: 'abdomen', name: 'Abdomen', icon: '◒' },
  { id: 'pelvis', name: 'Pelvis', icon: '◇' }
];
const LEVEL_TITLES = ['Spot & name', 'Know the basics', 'Connect the dots', 'Apply it'];

const DIAGRAMS = {
  coronary: {
    title: 'Coronary arteries · anterior view',
    alt: 'Schematic of the front of the heart. Marker 1 points to a vessel descending on the front between the ventricles. Marker 2 points towards the vessel in the groove on the patient’s right. Marker 3 points to the vessel curving towards the patient’s left.',
    art: `
      <path d="M170 95V48c0-27 29-41 49-31 20 10 26 29 22 50l-4 37" fill="#e29a8f" stroke="#55343d" stroke-width="3"/>
      <path d="M112 112V46q15-21 37 0l7 58" fill="#9abbcd" stroke="#425163" stroke-width="3"/>
      <path d="M202 134v-53q5-34 31-39l58 2-3 26-43 4-14 59z" fill="#b5cdd9" stroke="#425163" stroke-width="3"/>
      <path d="M208 117c23-29 75-55 104-24 28 27 33 72 22 112-8 29-34 46-50 47-39-9-88-25-132-53-39-24-64-54-60-83 4-23 32-34 54-32 27 2 44 17 62 33z" fill="#ebac9f" stroke="#613c46" stroke-width="3.5"/>
      <path d="M146 84c31 1 30 17 46 27-12 15-42 23-65 29-10 3-20 2-31-1-4-26 11-51 50-55z" fill="#dd9089" stroke="#784553" stroke-width="2"/>
      <path d="M305 92c-16-11-40-6-54 7l-9 13c11-3 18 7 30 9 18 4 28-5 38-18z" fill="#dd9089" stroke="#784553" stroke-width="2"/>
      <path d="M235 127c-5 26 5 38 13 53s20 43 36 69" fill="none" stroke="#c17e7b" stroke-width="12" opacity=".57"/>
      <g fill="none" stroke="#94373b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
        <path data-region="rca" d="M194 110c-22 5-30 19-52 27-14 6-29 7-42 1"/>
        <path d="M143 137c0 12 4 22 13 32m113 37 21-10m-48-28-25 8" stroke-width="3.5"/>
        <path data-region="lcx" d="M236 115c20 1 34 12 58 13 10 0 17-4 24-8"/>
        <path data-region="lad" d="M235 115c-5 16-7 38 8 58 11 15 23 25 31 43l10 21"/>
      </g>
      <g fill="none" stroke="#594a55" stroke-width="1.7"><path d="m212 193 34-17M112 171l20-30m180 23-22-35"/></g>
      <text x="22" y="27">Patient’s right</text><text x="314" y="27">Patient’s left</text>
    `,
    targets: [
      { id: 'lad', mark: '1', name: 'Left anterior descending artery (LAD)', x: 212, y: 193 },
      { id: 'rca', mark: '2', name: 'Right coronary artery', x: 112, y: 171 },
      { id: 'lcx', mark: '3', name: 'Left circumflex artery', x: 312, y: 164 }
    ]
  },
  bowelRight: {
    title: 'Bowel schematic · patient’s right',
    alt: 'Anterior schematic. Marker 3 points to a broad blind pouch at the lower end of the vertical colon. Marker 4 points to the thinner segment entering it from the midline side. Marker 5 points to a narrow blind tube off the pouch.',
    art: `
      <text x="23" y="28">Lateral</text><text x="328" y="28">Medial</text>
      <path d="M111 189c10 10 29 10 34-9 10-43 7-96 21-111 17-19 40-10 61-14" fill="none" stroke="#7e4a4d" stroke-width="52" stroke-linecap="round"/>
      <path d="M111 189c10 10 29 10 34-9 10-43 7-96 21-111 17-19 40-10 61-14" fill="none" stroke="#dc9b82" stroke-width="46" stroke-linecap="round"/>
      <path d="M129 104q11 11 38 12m-42 10q19 12 39 9m-43 11q14 11 39 8m-14-69q15 2 31 9" fill="none" stroke="#a56562" stroke-width="2.5"/>
      <path data-region="appendix" d="M143 193c31 5 13 31 41 41" fill="none" stroke="#7e4a4d" stroke-width="14" stroke-linecap="round"/>
      <path d="M143 193c31 5 13 31 41 41" fill="none" stroke="#e7a287" stroke-width="9" stroke-linecap="round"/>
      <path data-region="ileum" d="M332 112c-15-27-51-26-53 1-1 23-36 12-57 13-24 1-30 15-52 30" fill="none" stroke="#a06d62" stroke-width="29" stroke-linecap="round"/>
      <path d="M332 112c-15-27-51-26-53 1-1 23-36 12-57 13-24 1-30 15-52 30" fill="none" stroke="#f4c4a5" stroke-width="24" stroke-linecap="round"/>
      <path data-region="caecum" class="filled-region" d="M122 152q-12 4-15 28c-2 21 15 30 32 25q22-5 22-26l4-29q-14 10-43 2z" fill="#dc9b82" stroke="#7e4a4d" stroke-width="3"/>
      <g fill="none" stroke="#594a55" stroke-width="1.7"><path d="M80 179l31 2m132-16-18-35m-15 103-26 1"/></g>
    `,
    targets: [
      { id: 'caecum', mark: '3', name: 'Caecum', x: 80, y: 179 },
      { id: 'ileum', mark: '4', name: 'Terminal ileum', x: 243, y: 165 },
      { id: 'appendix', mark: '5', name: 'Appendix', x: 210, y: 233 }
    ]
  },
  bowelLeft: {
    title: 'Bowel schematic · patient’s left',
    alt: 'Anterior schematic. Marker 1 points to the vertical colon. Marker 2 points to the S-shaped loop below it.',
    art: `
      <text x="23" y="28">Medial</text><text x="333" y="28">Lateral</text>
      <path d="M170 55h49q56-1 55 60l-4 44c-5 34-27 35-48 24-20-13-42-7-40 14 1 17 27 18 28 42" fill="none" stroke="#7e4a4d" stroke-width="49" stroke-linecap="round"/>
      <path d="M170 55h49q56-1 55 60l-4 44c-5 34-27 35-48 24-20-13-42-7-40 14 1 17 27 18 28 42" fill="none" stroke="#dc9b82" stroke-width="43" stroke-linecap="round"/>
      <path d="M252 104q17 12 42 5m-43 17q19 10 42 5m-45 17q17 15 42 8m-66 10q-8 12-6 34m-21-37q-2 16 7 29" fill="none" stroke="#a56562" stroke-width="2.5"/>
      <g fill="none" stroke="#594a55" stroke-width="1.7"><path d="m324 123-33 5m-146 64 32-5"/></g>
    `,
    targets: [
      { id: 'descending', mark: '1', name: 'Descending colon', x: 324, y: 123 },
      { id: 'sigmoid', mark: '2', name: 'Sigmoid colon', x: 145, y: 192 }
    ]
  },
  elbow: {
    title: 'Right elbow · anterior view',
    alt: 'Schematic with palm facing forwards. A points to the bone above the joint. B points to the lateral forearm bone on the thumb side. C points to the medial forearm bone.',
    art: `
      <text x="17" y="25">Lateral</text><text x="344" y="25">Medial</text>
      <g fill="#f5dbb3" stroke="#645347" stroke-width="3.5" stroke-linejoin="round">
        <path data-region="humerus" class="filled-region" d="M181 22h48l-2 73q1 22 19 36 12 12 3 25-11 17-36 14-21-5-32 2-16 5-29-10-10-14 5-27 16-17 18-37z"/>
        <path data-region="radius" class="filled-region" d="M153 173q14-9 31 1 9 7 1 13l-7 8q9 14 5 23l-13 39h-38q9-19 15-44l9-22q-16-5-3-18z"/>
        <path data-region="ulna" class="filled-region" d="M218 177q14 2 24-10 18 7 13 21l-15 18-11 51h-29l12-49q-11-9 6-31z"/>
      </g>
      <path d="M181 156q11-13 29-4m11-2q11-2 17-10" fill="none" stroke="#b09173" stroke-width="2.5"/>
      <g fill="none" stroke="#594a55" stroke-width="1.7"><path d="M267 65h-37M107 209l42-9m132 24-42-7"/></g>
    `,
    targets: [
      { id: 'humerus', mark: 'A', name: 'Humerus', x: 267, y: 65 },
      { id: 'radius', mark: 'B', name: 'Radius', x: 107, y: 209 },
      { id: 'ulna', mark: 'C', name: 'Ulna', x: 281, y: 224 }
    ]
  }
};

function textQuestion(area, level, id, text, answer, accepted, explanation, extras = {}) {
  return { area, level, id, type: 'text', text, answer, accepted, explanation, ...extras };
}
const t = textQuestion;

const QUESTIONS = [
  // Upper Limb LV.1 — eight distinct tasks.
  t('upper',1,'q1-triceps','Which muscle is the principal extensor of the elbow?','Triceps brachii',['triceps brachii','triceps','triceps muscle'],'Triceps brachii inserts on the olecranon and is supplied by the radial nerve.',{ scene:'triceps', sceneLabel:'Garage disaster', caption:'Jack has skipped arm day. Again.', typoTerms:['triceps brachii'], reject:['biceps brachii','triceps surae','triceps brachialis'] }),
  t('upper',1,'q2-olecranon','Which projection of the ulna forms the palpable point of the elbow?','Olecranon',['olecranon','olecranon process','olecranon of the ulna','olecranon of ulna','olecranon process of ulna','olecranon process of the ulna'],'The olecranon projects proximally from the ulna and is the insertion of triceps brachii.',{ scene:'olecranon', sceneLabel:'The elbow incident', caption:'Pip has found the sharpest corner.', typoTerms:['olecranon'] }),
  { id:'upper-elbow-labels', area:'upper', level:1, type:'labels', text:'Label the three bones shown at the right elbow.', answer:'A: Humerus · B: Radius · C: Ulna', diagram:'elbow',
    labels:[{id:'ulna',name:'Ulna'},{id:'humerus',name:'Humerus'},{id:'radius',name:'Radius'}], correctPlacements:{humerus:'humerus',radius:'radius',ulna:'ulna'},
    explanation:'The humerus is proximal to the elbow joint. In anatomical position the radius is lateral, on the thumb side, and the ulna is medial.' },
  t('upper',1,'upper-collarbone','Name the bone commonly called the collarbone.','Clavicle',['clavicle','collarbone','collar bone'],'The clavicle links the sternum to the shoulder girdle.'),
  t('upper',1,'upper-shoulderblade','Name the flat bone commonly called the shoulder blade.','Scapula',['scapula','shoulder blade','shoulderblade'],'The scapula lies on the posterior thoracic wall and carries the glenoid cavity.'),
  t('upper',1,'upper-digits','What are the bones of the fingers and thumb called collectively?','Phalanges',['phalanges','phalangeal bones'],'The thumb has two phalanges. Each other finger typically has three.'),
  t('upper',1,'upper-acromion','Name the lateral continuation of the scapular spine that articulates with the clavicle.','Acromion',['acromion','acromial process','acromion process'],'The acromion meets the lateral clavicle at the acromioclavicular joint.',{ typoTerms:['acromion'], reject:['acromial'] }),
  t('upper',1,'upper-palm-up','Name the forearm movement that turns the palm upwards when the elbow is flexed to 90° by the side.','Supination',['supination','forearm supination'],'During supination the radius and ulna become approximately parallel.'),

  // Upper Limb LV.2 — actions, innervation and attachments.
  t('upper',2,'upper-cuff-ir','Which rotator cuff muscle on the anterior surface of the scapula medially rotates the humerus?','Subscapularis',['subscapularis','subscapularis muscle'],'Subscapularis passes anterior to the glenohumeral joint to the lesser tubercle.'),
  t('upper',2,'upper-biceps-nerve','Which named nerve supplies biceps brachii?','Musculocutaneous nerve',['musculocutaneous','musculocutaneous nerve'],'The musculocutaneous nerve supplies the anterior arm muscles, including biceps brachii.',{ typoTerms:['musculocutaneous','musculocutaneous nerve'] }),
  t('upper',2,'upper-carpal-tunnel','Which nerve passes through the carpal tunnel with the long flexor tendons?','Median nerve',['median nerve','median'],'The median nerve travels deep to the flexor retinaculum. The ulnar nerve passes superficial to it in Guyon’s canal.',{ reject:['medial nerve','ulnar nerve'] }),
  t('upper',2,'upper-pronator','Which deep, square muscle pronates the forearm just proximal to the wrist?','Pronator quadratus',['pronator quadratus','pronator quadratus muscle'],'Pronator quadratus spans the distal radius and ulna. Pronator teres lies more proximally.',{ reject:['pronator teres'] }),
  t('upper',2,'upper-flexor-dip','Which extrinsic flexor bends the distal interphalangeal joints of digits 2–5?','Flexor digitorum profundus',['flexor digitorum profundus','fdp'],'Its tendons insert onto distal phalanges. Flexor digitorum superficialis inserts onto middle phalanges.',{ reject:['flexor digitorum superficialis','fds'] }),
  t('upper',2,'upper-bicipital-groove','The tendon in the intertubercular groove belongs to which head of biceps brachii?','Long head',['long head','long','long head of biceps','long head of biceps brachii','biceps long head'],'The long-head tendon passes through the groove between the humeral tubercles. The short head arises from the coracoid.'),
  t('upper',2,'upper-dorsal-interossei','Do the dorsal interossei of the hand abduct or adduct digits 2–4 relative to the middle finger?','Abduct',['abduct','abduction','they abduct','finger abduction'],'Dorsal interossei abduct and palmar interossei adduct. The middle finger can abduct to either side.',{ reject:['adduct','adduction'] }),
  t('upper',2,'upper-scapular-protraction','Which muscle with digitations on the lateral ribs protracts the scapula?','Serratus anterior',['serratus anterior','serratus anterior muscle'],'Serratus anterior helps hold the scapula against the thoracic wall and protracts it.'),

  // Upper Limb LV.3 — spatial relationships.
  t('upper',3,'upper-quadrangular','Which nerve accompanies the posterior circumflex humeral artery through the quadrangular space?','Axillary nerve',['axillary','axillary nerve','circumflex nerve'],'The axillary nerve and posterior circumflex humeral vessels pass through the space near the surgical neck.'),
  t('upper',3,'upper-fossa-artery','In the cubital fossa, which artery lies immediately medial to the distal biceps tendon?','Brachial artery',['brachial artery','brachial'],'From lateral to medial, the core sequence is biceps tendon, brachial artery, median nerve.'),
  t('upper',3,'upper-snuffbox','Which artery crosses the floor of the anatomical snuffbox?','Radial artery',['radial artery','radial'],'The radial artery crosses the scaphoid and trapezium in the snuffbox before entering the hand.'),
  t('upper',3,'upper-axilla-divider','Which muscle divides the axillary artery into three parts?','Pectoralis minor',['pectoralis minor','pec minor'],'The second part lies posterior to pectoralis minor. The first and third parts lie medial and lateral to it, respectively.',{ reject:['pectoralis major','pec major'] }),
  t('upper',3,'upper-medial-epi-nerve','Which nerve can be palpated in the groove just posterior to the medial epicondyle?','Ulnar nerve',['ulnar','ulnar nerve'],'The ulnar nerve runs superficially behind the medial epicondyle before entering the forearm.'),
  t('upper',3,'upper-first-rib','Which named artery becomes the axillary artery at the lateral border of the first rib?','Subclavian artery',['subclavian','subclavian artery'],'The subclavian artery changes name at the first rib. The axillary artery becomes brachial at the lower border of teres major.'),
  t('upper',3,'upper-plexus-cord','Which cord of the brachial plexus gives rise to the radial and axillary nerves?','Posterior cord',['posterior','posterior cord','posterior cord of the brachial plexus'],'Posterior divisions from all three trunks contribute to the posterior cord.'),
  t('upper',3,'upper-deltopectoral','Which superficial vein ascends in the groove between deltoid and pectoralis major?','Cephalic vein',['cephalic','cephalic vein'],'The cephalic vein ascends on the lateral side and reaches the axillary vein via the deltopectoral region.'),

  // Upper Limb LV.4 — short applied practicals.
  t('upper',4,'upper-winging','On a wall push, the medial scapular border lifts off the chest wall on the operated side. Which nerve to serratus anterior is injured?','Long thoracic nerve',['long thoracic nerve','long thoracic'],'Loss of serratus anterior weakens scapular fixation to the chest wall and produces medial winging.'),
  t('upper',4,'upper-wrist-drop','After a humeral shaft fracture, wrist extension is lost and sensation is reduced in the dorsal first web space. Which named nerve is injured?','Radial nerve',['radial nerve','radial'],'The radial nerve winds around the humeral shaft in the radial groove and has both motor and sensory branches.'),
  t('upper',4,'upper-pin','Finger extension at the knuckles is lost, wrist extension is partly preserved, and cutaneous sensation is normal. Name the radial nerve branch most consistent with this pattern.','Posterior interosseous nerve',['posterior interosseous nerve','posterior interosseous','pin'],'The posterior interosseous nerve supplies deeper/extensor compartment muscles and has no cutaneous sensory territory.'),
  t('upper',4,'upper-er-weak','Compression at the spinoglenoid notch weakens external rotation but spares supraspinatus. Which muscle loses its innervation?','Infraspinatus',['infraspinatus','infraspinatus muscle'],'The suprascapular nerve has already supplied supraspinatus before it reaches the spinoglenoid notch and continues to infraspinatus.',{reject:['supraspinatus']}),
  t('upper',4,'upper-thenar','A patient with long-standing carpal tunnel syndrome cannot bring the thumb pad across to the little-finger pad. Which thumb movement is impaired?','Opposition',['opposition','thumb opposition','opposition of the thumb'],'Median-innervated thenar muscles help rotate and bring the thumb across the palm in opposition.'),
  t('upper',4,'upper-scaphoid','After falling on an outstretched hand, a patient has bony tenderness in the floor of the anatomical snuffbox. Which carpal bone is classically fractured here?','Scaphoid',['scaphoid','scaphoid bone','carpal scaphoid'],'Scaphoid fracture is classically associated with this injury and snuffbox tenderness. The trapezium also forms part of the floor.',{typoTerms:['scaphoid']}),
  t('upper',4,'upper-froment','During a paper pinch test the thumb flexes at its interphalangeal joint to compensate for weak adductor pollicis. Which nerve supplies adductor pollicis?','Ulnar nerve',['ulnar nerve','ulnar','deep branch of the ulnar nerve','deep branch of ulnar nerve','deep ulnar nerve'],'Adductor pollicis is supplied by the deep ulnar branch. Flexor pollicis longus can compensate and flex the thumb tip.'),
  t('upper',4,'upper-erb','After traction separates the neck and shoulder, the arm hangs adducted and medially rotated, with the elbow extended. Which brachial plexus trunk is classically affected?','Upper trunk',['upper trunk','superior trunk','upper','superior','c5 c6 trunk','upper trunk of the brachial plexus'],'Injury to the upper trunk, formed by C5–C6, impairs shoulder abduction and external rotation and weakens elbow flexion.'),

  // Thorax LV.1.
  { id:'cardio-lad-tap', area:'thorax', level:1, type:'tap', text:'Select the left anterior descending artery (LAD).', answer:'Left anterior descending artery (LAD)', diagram:'coronary', correctTarget:'lad', sceneLabel:'Coronary dispatch', caption:'Pip filed this under “follow that artery”.',
    explanation:'The LAD runs down the anterior interventricular groove towards the apex. It is also called the anterior interventricular artery.' },
  t('thorax',1,'cardio-la','Which chamber receives blood directly from the pulmonary veins?','Left atrium',['left atrium','la'],'Pulmonary veins carry oxygenated blood from the lungs to the left atrium.'),
  t('thorax',1,'cardio-tricuspid','Name the valve between the right atrium and the right ventricle.','Tricuspid valve',['tricuspid','tricuspid valve','right atrioventricular valve','right av valve'],'The tricuspid valve guards the right atrioventricular opening. The mitral valve is on the left.'),
  t('thorax',1,'cardio-pulmonary-trunk','What is the name of the single vessel leaving the right ventricle before it divides into the two pulmonary arteries?','Pulmonary trunk',['pulmonary trunk','main pulmonary artery','pulmonary arterial trunk'],'The pulmonary trunk passes from the right ventricle to the left and right pulmonary arteries.'),
  t('thorax',1,'cardio-apex','Which chamber forms the anatomical apex of the heart?','Left ventricle',['left ventricle','lv'],'The apex points downwards, forwards and to the patient’s left, and is formed by the left ventricle.'),
  t('thorax',1,'cardio-svc','Which great vein returns blood from the head and upper limbs directly to the right atrium?','Superior vena cava',['superior vena cava','svc'],'The superior vena cava receives the brachiocephalic veins and empties into the right atrium. The inferior vena cava drains the lower body.',{typoTerms:['superior vena cava'],reject:['inferior vena cava','ivc']}),
  t('thorax',1,'cardio-pericardium','Name the fibroserous sac enclosing the heart and roots of the great vessels.','Pericardium',['pericardium','pericardial sac'],'The pericardium has fibrous and serous components. The myocardium is the muscular heart wall.',{typoTerms:['pericardium'],reject:['myocardium','endocardium','epicardium']}),
  t('thorax',1,'cardio-first-arch','What is the first branch of the aortic arch in the usual three-branch pattern?','Brachiocephalic trunk',['brachiocephalic trunk','brachiocephalic artery','innominate artery','innominate trunk'],'The brachiocephalic trunk divides into the right common carotid and right subclavian arteries.',{typoTerms:['brachiocephalic trunk']}),

  // Abdomen LV.1.
  { id:'gastro-caecum-nav', area:'abdomen', level:1, type:'navigate', text:'Browse the bowel views and select the caecum. Submit when ready.', answer:'Caecum', views:['bowelLeft','bowelRight'], correctTarget:'caecum', sceneLabel:'Bowel navigation desk', caption:'Pip would like a map that unfolds the right way.',
    explanation:'The caecum is the blind pouch at the start of the large bowel, typically in the right iliac fossa. It is continuous with ascending colon above.' },
  t('abdomen',1,'gastro-pylorus','Which sphincter controls passage of stomach contents into the duodenum?','Pyloric sphincter',['pyloric sphincter','pylorus'],'The pyloric sphincter sits at the distal stomach, before the first part of the duodenum.'),
  t('abdomen',1,'gastro-jejunum','Name the middle division of the small intestine, between the duodenum and ileum.','Jejunum',['jejunum'],'The sequence is duodenum, jejunum, ileum.',{typoTerms:['jejunum'],reject:['duodenum','ileum','ilium']}),
  t('abdomen',1,'gastro-gallbladder','Which organ stores and concentrates bile between meals?','Gallbladder',['gallbladder','gall bladder'],'The liver produces bile. The gallbladder stores and concentrates it.'),
  t('abdomen',1,'gastro-appendix','Which narrow blind-ended tube arises from the caecum?','Vermiform appendix',['appendix','vermiform appendix'],'The appendiceal base is attached to the caecum. The position of the tip varies.'),
  t('abdomen',1,'gastro-sigmoid','Which segment of colon directly precedes the rectum?','Sigmoid colon',['sigmoid colon','sigmoid'],'The sigmoid colon is the usual S-shaped continuation of the descending colon into the rectum.'),
  t('abdomen',1,'gastro-oesophagus','What is the name of the muscular tube carrying swallowed material from the pharynx to the stomach?','Oesophagus',['oesophagus','esophagus'],'The oesophagus passes through the diaphragm and joins the stomach at the gastro-oesophageal junction.',{typoTerms:['oesophagus','esophagus']}),
  t('abdomen',1,'gastro-portal','Which vein brings most venous blood from the gastrointestinal tract to the liver?','Hepatic portal vein',['hepatic portal vein','portal vein','hepatic portal'],'The portal vein carries gut venous blood to the liver. Hepatic veins take blood from the liver to the inferior vena cava.',{reject:['hepatic vein','hepatic veins']}),

  // Retained prototype stations, now combined with new stations in their regional pools.
  t('lower',3,'q3-fibular','After injury at the fibular neck, a patient develops foot drop. Which nerve is most likely injured at the fracture site?','Common fibular nerve',['common fibular nerve','common peroneal nerve','common fibular','common peroneal'],'The common fibular nerve winds superficially around the fibular neck. Injury weakens dorsiflexion.',{scene:'fibular',sceneLabel:'Pirate foot trouble',caption:'Captain Noodle may need a new boot.'}),
  t('neck',4,'q4-laryngeal','After thyroid surgery, a patient is hoarse and one vocal fold cannot abduct or adduct. Which named branch of the vagus is most likely injured?','Recurrent laryngeal nerve',['recurrent laryngeal nerve','recurrent laryngeal','inferior laryngeal nerve'],'The recurrent laryngeal nerve supplies most intrinsic laryngeal muscles. The cricothyroid is supplied by the external branch of the superior laryngeal nerve.',{scene:'laryngeal',sceneLabel:'Opera night chaos',caption:'Diva Bot is not hitting the high notes.'}),
  t('abdomen',4,'q5-hepatorenal','On an ultrasound of a supine patient, fluid lies between the liver and right kidney. Name this peritoneal recess.','Hepatorenal recess (Morison’s pouch)',['hepatorenal recess','hepatorenal pouch','hepatorenal space','morisons pouch','morison pouch','morisons recess','morison recess','morrisons pouch','morrison pouch','morrisons recess','morrison recess','morisons space','morrisons space'],'The hepatorenal recess is between the liver and right kidney, where free fluid can collect in the supine position.',{scene:'hepatorenal',sceneLabel:'Ultrasound oops',caption:'A blob of fluid is playing hide-and-seek.'}),
  t('neuro',4,'q6-medulla','A lesion of the nucleus ambiguus affects swallowing. In which part of the brainstem is this nucleus located?','Medulla oblongata',['medulla','medulla oblongata','lateral medulla','rostral medulla'],'The nucleus ambiguus lies in the medulla and supplies muscles of the pharynx and larynx via the glossopharyngeal and vagus nerves.',{scene:'medulla',sceneLabel:'Captain Cortex',caption:'The navigation system is glitching.'})
];

// Additional original schematic stations. Target coordinates use the common 420 × 270 viewBox.
Object.assign(DIAGRAMS, {
  skullSide: {
    title:'Skull · left lateral view',
    alt:'Left side of a skull facing left. Marker 1 points to the cheek along the outer orbit. Marker 2 points high on the side of the cranial vault. Marker 3 points to the brow.',
    art:`
      <g fill="#f2dbb5" stroke="#69564e" stroke-width="3.5" stroke-linejoin="round">
        <path d="M106 76q16-35 54-48 48-22 101-9 64 12 85 64 16 43-4 75-19 35-69 48l-74 7-30-23-60 3-33-18 13-28-4-27z"/>
        <path data-region="frontal" class="filled-region" d="M106 76q16-35 54-48l29-7q-24 38-20 67l-26 21-48-3z" fill="#f4d0a3"/>
        <path data-region="parietal" class="filled-region" d="M189 21q38-12 72-2 50 9 72 43l-22 43-142-17q-4-29 20-67z" fill="#f0dcad"/>
        <path d="M188 184q-17 28-47 24H94q-13 17 9 24l55 3q38-2 59-27l14-38-20-12z"/>
        <path data-region="zygomatic" class="filled-region" d="M122 143q16-9 31-29l23 18-9 22 35-9 7 13q-38 25-81 15l-13-13z" fill="#e8b984"/>
      </g>
      <path d="M101 112q14-9 42-4l10 6-21 28-23-6-11-12zM88 150l13-12 12 15-8 15H83z" fill="#fff8ea" stroke="#69564e" stroke-width="3"/>
      <path d="M107 198v-10m13 11v-10m13 10v-10m13 9v-9m12 7v-10m18-77 22 2 38 25 38-2" stroke="#8f7865" stroke-width="2.5" fill="none"/>
      <path d="m63 186 63-23m149-108-28 18M66 63l52 25" stroke="#645052" stroke-width="1.75" fill="none"/>
    `,
    targets:[
      {id:'zygomatic',mark:'1',name:'Zygomatic bone',x:63,y:186},
      {id:'parietal',mark:'2',name:'Parietal bone',x:275,y:55},
      {id:'frontal',mark:'3',name:'Frontal bone',x:66,y:63}
    ]
  },
  brainLobes: {
    title:'Cerebrum · left lateral view',
    alt:'Left hemisphere with the front at left. A points to the front, B to the upper surface behind the central groove, C to the posterior tip, and D to the lower area behind the temple.',
    art:`
      <g stroke="#684b58" stroke-width="3.2" stroke-linejoin="round">
        <path data-region="frontal" class="filled-region" d="M71 137q-2-36 25-57 16-26 48-26 12-14 62-10-10 22-7 37l-21 20 10 19-26 34-37 17-27-2q-25-8-27-32z" fill="#efaa9b"/>
        <path data-region="parietal" class="filled-region" d="M206 44q29-9 59 3 30-1 53 20l23 28-12 13-38 15-34-4-37 12-58 23 26-34-10-19 21-20q-3-15 7-37z" fill="#e9c987"/>
        <path data-region="occipital" class="filled-region" d="m341 95 21 13q18 14 14 39-2 29-36 33l-37 1-10-22-2-36 38-15z" fill="#abc8e5"/>
        <path data-region="temporal" class="filled-region" d="m162 154 58-23 37-12 34 4 2 36 10 22-22 11-50 10-44-3-39-12-23-16z" fill="#c1b0de"/>
      </g>
      <path d="M102 120q15-22 40-22m-28 48 34-16m13-66-21 20m75 1 29-18m-28 42 48-25m-18 74 27-3m-106 23 38-16m111-9 33-21" fill="none" stroke="#986a71" stroke-width="2.5" stroke-linecap="round"/>
      <path d="m52 75 62 31M241 36l5 19m109 152-13-36m-177 57 29-35" fill="none" stroke="#645052" stroke-width="1.75"/>
      <text x="19" y="246">Anterior</text><text x="333" y="246">Posterior</text>
    `,
    targets:[
      {id:'frontal',mark:'A',name:'Frontal lobe',x:52,y:75},
      {id:'parietal',mark:'B',name:'Parietal lobe',x:241,y:36},
      {id:'occipital',mark:'C',name:'Occipital lobe',x:355,y:207},
      {id:'temporal',mark:'D',name:'Temporal lobe',x:165,y:228}
    ]
  },
  larynxFront: {
    title:'Larynx and upper airway · anterior view',
    alt:'Marker 1 points to a broad shield-shaped structure, marker 2 to a narrow ring below it, and marker 3 to rings lower in the airway.',
    art:`
      <path d="M147 41q53 27 126 0m-116 3-7-16m114 16 7-17" fill="none" stroke="#a9805b" stroke-width="13" stroke-linecap="round"/>
      <path d="M164 68h92l11 19H153z" fill="#e6b2a7" stroke="#946b69" stroke-width="2"/>
      <path data-region="thyroid" class="filled-region" d="m149 88 51 13 10-9 10 9 51-13-7 57-54 20-54-20z" fill="#b9d0bc" stroke="#4a665f" stroke-width="3"/>
      <path d="M210 106v52" fill="none" stroke="#69897a" stroke-width="2"/>
      <path data-region="cricoid" class="filled-region" d="M166 166q44 18 88 0l1 23q-46 14-90 0z" fill="#aec9be" stroke="#4a665f" stroke-width="3"/>
      <path data-region="trachea" class="filled-region" d="M169 200q41 10 82 0v52h-82z" fill="#c4cce4" stroke="#555f76" stroke-width="3"/>
      <path d="M170 211q40 11 80 0m-80 14q40 11 80 0m-80 14q40 11 80 0" fill="none" stroke="#6f8a91" stroke-width="3"/>
      <path d="m99 107 52 9m169 63-66 1m-144 51h59" fill="none" stroke="#645052" stroke-width="1.75"/>
    `,
    targets:[
      {id:'thyroid',mark:'1',name:'Thyroid cartilage',x:99,y:107},
      {id:'cricoid',mark:'2',name:'Anterior arch of cricoid cartilage',x:320,y:179},
      {id:'trachea',mark:'3',name:'Upper trachea',x:110,y:231}
    ]
  },
  airway: {
    title:'Main airways · anterior view',
    alt:'Marker A points to a single vertical tube above a bifurcation. B points to the descending branch on the patient’s right. C points to the more horizontal branch on the patient’s left.',
    art:`
      <path d="M182 92q-53-53-91 10-50 73-43 133 30 12 122-11 16-25 15-68zm56 0q53-53 91 10 50 73 43 133-30 12-122-11-16-25-15-68z" fill="#f6d2c9" stroke="#a87778" stroke-width="2.8"/>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M211 26v86l-52 77m52-77 73 52" stroke="#555d63" stroke-width="32"/>
        <path data-region="trachea" d="M211 26v86" stroke="#839f9b" stroke-width="22"/>
        <path data-region="right-bronchus" d="m211 112-52 77" stroke="#839f9b" stroke-width="22"/>
        <path data-region="left-bronchus" d="m211 112 73 52" stroke="#839f9b" stroke-width="22"/>
        <path d="M201 40h20m-20 17h20m-20 17h20m-20 17h20" stroke="#dcebe4" stroke-width="3"/>
      </g>
      <path d="m147 52 53 1m-87 123 50-8m150-39-35 25" fill="none" stroke="#645052" stroke-width="1.75"/>
      <text x="20" y="25">Patient’s right</text><text x="314" y="25">Patient’s left</text>
    `,
    targets:[
      {id:'trachea',mark:'A',name:'Trachea',x:147,y:52},
      {id:'right-bronchus',mark:'B',name:'Right main bronchus',x:113,y:176},
      {id:'left-bronchus',mark:'C',name:'Left main bronchus',x:313,y:129}
    ]
  },
  lumbarBone: {
    title:'Typical lumbar vertebra · superior view',
    alt:'A points to the large oval anterior block. B points to the midline posterior projection. C points to the bony projection extending laterally on the right of the drawing.',
    art:`
      <path data-region="body" class="filled-region" d="M123 76q-7-29 29-41 53-20 114-2 37 11 32 38-4 35-93 39-64 0-82-34z" fill="#f4d6aa" stroke="#685649" stroke-width="3.4"/>
      <path d="m142 88 25 11 5 37 38 29 38-29 6-37 25-11-2 54-23 33-45 18-43-19-25-35z" fill="#efd4ae" stroke="#685649" stroke-width="3.4"/>
      <path d="m141 132-41-4-25 16 19 11 59 6" fill="#f4d6aa" stroke="#685649" stroke-width="3.4"/>
      <path data-region="transverse" class="filled-region" d="m270 132 46-5 29 13-15 12-71 12z" fill="#f4d6aa" stroke="#685649" stroke-width="3.4"/>
      <path data-region="spinous" class="filled-region" d="m181 181 24-15 28 13 3 38-18 27-14 1-20-23z" fill="#f4d6aa" stroke="#685649" stroke-width="3.4"/>
      <path d="m169 112 41 5 43-5-19 23-24 16-25-16z" fill="#fff9ee" stroke="#685649" stroke-width="2.4"/>
      <path d="m69 61 56 1m158 165-51-9m143-61-44-12" fill="none" stroke="#645052" stroke-width="1.75"/>
      <text x="20" y="23">Anterior</text><text x="20" y="248">Posterior</text>
    `,
    targets:[
      {id:'body',mark:'A',name:'Vertebral body',x:69,y:61},
      {id:'spinous',mark:'B',name:'Spinous process',x:283,y:227},
      {id:'transverse',mark:'C',name:'Transverse process',x:375,y:157}
    ]
  },
  footDorsum: {
    title:'Right forefoot · dorsal schematic',
    alt:'The great toe is at the upper left. Marker 1 points to the long bone immediately proximal to the great toe. Marker 2 points to a small central metatarsal. Marker 3 points to the distal bone of the great toe.',
    art:`
      <g fill="#f2d8ae" stroke="#6d5545" stroke-width="2.8" stroke-linejoin="round">
        <path data-region="great-tip" class="filled-region" d="M112 40q11-13 29 0l-2 22-24 2z"/>
        <path d="m114 70 25-1 2 37-23 4z"/>
        <path data-region="first-meta" class="filled-region" d="M116 118q13-8 27-3l16 77-11 24-20 3-10-19 6-56z"/>
        <path d="m178 47 15-1 4 14-20 3zm-1 22 20-2 1 15-19 3zm2 21 20-4 3 23-20 6z"/>
        <path d="m182 123 22-5 6 74-11 23-17-6 4-30z"/>
        <path d="m225 61 14 2 1 13-17-2zm-3 18 17 1 1 15-17-1zm1 21 18 1 1 22-19-1z"/>
        <path data-region="third-meta" class="filled-region" d="m224 129 18 2 6 69-11 18-15-7 2-27z"/>
        <path d="m272 81 15 4-1 12-15-3zm-3 17 17 3-1 12-16-3zm-1 16 17 3-2 21-16-3z"/>
        <path d="m267 141 17 4-7 64-14 10-11-14 11-33z"/>
        <path d="m306 112 15 7-3 11-14-7zm-3 16 14 7-7 18-15-7z"/>
        <path d="m296 154 15 8-13 47-14 12-11-7 11-14z"/>
      </g>
      <path d="M145 226q14 14 30 0 21 11 41 0 27 12 48 0 10 14 22 1" fill="none" stroke="#8e7761" stroke-width="3"/>
      <path d="m69 165 56 2m212 25-91-16M63 50l49 1" fill="none" stroke="#645052" stroke-width="1.75"/>
      <text x="14" y="252">Medial</text><text x="343" y="252">Lateral</text>
    `,
    targets:[
      {id:'first-meta',mark:'1',name:'First metatarsal',x:69,y:165},
      {id:'third-meta',mark:'2',name:'Third metatarsal',x:337,y:192},
      {id:'great-tip',mark:'3',name:'Distal phalanx of great toe',x:63,y:50}
    ]
  },
  kidneyCut: {
    title:'Right kidney · longitudinal section',
    alt:'A points to a triangular inner wedge. B points to a collecting cup that joins smaller cups. C points to the long tube leaving the medial side.',
    art:`
      <path d="M171 24q74-23 100 19 17 28-13 59-21 22-45 25 36 18 41 46 3 27-31 46-56 37-112-16-49-45-30-108 14-48 90-71z" fill="#cf7779" stroke="#65474e" stroke-width="3.6"/>
      <path d="M173 43q60-19 79 10 13 24-12 42l-45 31q44 29 35 51-10 21-43 30-52 14-90-47-23-37 11-78 24-28 65-39z" fill="#ecada1" stroke="#a86d71" stroke-width="2.5"/>
      <g fill="#bf7a8d" stroke="#905966" stroke-width="2">
        <path data-region="pyramid" class="filled-region" d="M126 81q20-20 46-20l18 67z"/>
        <path d="M107 115q-6 23 9 40l74-27zm20 58q19 23 46 27l17-72z"/>
      </g>
      <path d="M177 111q12 9 13 17-1 6-11 13m5-20 19 7m-20 32 9-22 14-6" fill="none" stroke="#e6c98d" stroke-width="8" stroke-linecap="round"/>
      <path data-region="calyx" d="M193 124q12 1 26 9" fill="none" stroke="#b79359" stroke-width="12" stroke-linecap="round"/>
      <path d="M216 119q13 3 23 12l18 15-11 13-24-11z" fill="#efcf8c" stroke="#a67d55" stroke-width="2.6"/>
      <path data-region="ureter" d="M253 149q18 17 17 46l-2 53" fill="none" stroke="#b79359" stroke-width="12" stroke-linecap="round"/>
      <path d="m60 61 89 27m178 31-125 10m135 82-67 1" fill="none" stroke="#645052" stroke-width="1.75"/>
    `,
    targets:[
      {id:'pyramid',mark:'A',name:'Medullary pyramid',x:60,y:61},
      {id:'calyx',mark:'B',name:'Major calyx',x:327,y:119},
      {id:'ureter',mark:'C',name:'Ureter',x:337,y:211}
    ]
  },
  pelvisFront: {
    title:'Bony pelvis · anterior view',
    alt:'Marker 1 points through a large oval opening in the lower hip bone. Marker 2 points to the wide upper wing. Marker 3 points to the central anterior joint.',
    art:`
      <path d="M174 51q36-11 72 0l-5 62-16 35-15 10-15-10-17-36z" fill="#d8b992" stroke="#6b574c" stroke-width="3.5"/>
      <path d="M192 71h35m-35 16h35m-31 17h27m-24 17h21" fill="none" stroke="#997c65" stroke-width="2"/>
      <g fill="#f0d6ac" stroke="#6b574c" stroke-width="3.2" stroke-linejoin="round">
        <path d="M57 42q47-22 120 11l-9 47-28 29-9 32 20-6 38 13 17 28v26q-18 24-58 21-47-7-64-38-13-23 6-53L69 119Q41 92 57 42z"/>
        <path d="M363 42q-47-22-120 11l9 47 28 29 9 32-20-6-38 13-17 28v26q18 24 58 21 47-7 64-38 13-23-6-53l21-33q28-27 12-77z"/>
      </g>
      <path d="M113 175q12-12 33-8 28 7 42 28-21 37-60 22-28-12-15-42zM307 175q-12-12-33-8-28 7-42 28 21 37 60 22 28-12 15-42z" fill="#fff9ee" stroke="#6b574c" stroke-width="3.2"/>
      <path data-region="obturator" d="M113 175q12-12 33-8 28 7 42 28-21 37-60 22-28-12-15-42z" fill="none" stroke="#6b574c" stroke-width="3.2"/>
      <path d="M206 193h8v31h-8z" fill="#af8f99" stroke="#6b574c" stroke-width="2.8"/>
      <path d="m57 179 61 10m223-115-29 10m-102 148v-9" fill="none" stroke="#645052" stroke-width="1.75"/>
    `,
    targets:[
      {id:'obturator',mark:'1',name:'Obturator foramen',x:57,y:179},
      {id:'wing',mark:'2',name:'Iliac wing',x:341,y:74},
      {id:'symphysis',mark:'3',name:'Pubic symphysis',x:210,y:232}
    ]
  }
});

function stationDiagram(area,level,id,type,text,diagram,explanation,correctTarget) {
  const { targets } = DIAGRAMS[diagram];
  if (type === 'tap') {
    return { area,level,id,type,text,diagram,explanation,correctTarget,
      answer:targets.find((item) => item.id === correctTarget).name };
  }
  return { area,level,id,type,text,diagram,explanation,
    labels:targets.map(({id,name}) => ({id,name})).reverse(),
    correctPlacements:Object.fromEntries(targets.map(({id}) => [id,id])),
    answer:targets.map(({mark,name}) => `${mark}: ${name}`).join(' · ') };
}

// Expanded regional pools. Original v4 station IDs still resolve for migration.
QUESTIONS.push(
  // head LV.1
  t("head",1,"head-mandible","Name the bone forming the lower jaw.","Mandible",["Mandible","mandibular bone"],"The mandible holds the lower teeth and articulates with the temporal bones."),
  t("head",1,"head-maxilla","Which paired facial bone holds the upper teeth?","Maxilla",["Maxilla","maxillary bone"],"The maxilla forms much of the upper jaw and part of the hard palate."),
  t("head",1,"head-nasal-septum","Name the midline partition separating the two nasal cavities.","Nasal septum",["Nasal septum","septum"],"Bone and cartilage both contribute to the nasal septum."),
  t("head",1,"head-parotid","Name the large salivary gland immediately anterior and inferior to the external ear.","Parotid gland",["Parotid gland","parotid"],"The parotid lies across the posterior part of the mandibular ramus."),
  t("head",1,"head-tympanic","Name the membrane separating the external auditory canal from the middle ear.","Tympanic membrane",["Tympanic membrane","eardrum","ear drum"],"The membrane vibrates and transmits sound to the malleus."),
  t("head",1,"head-uvula","Name the projection hanging from the midline of the soft palate.","Uvula",["Uvula","palatine uvula"],"The uvula extends posteriorly from the soft palate."),
  t("head",1,"head-cornea","Name the transparent anterior part of the fibrous coat of the eyeball.","Cornea",["Cornea"],"The cornea is continuous with the opaque sclera at the limbus."),
  stationDiagram("head",1,"head-skull-tap","tap","Select the zygomatic bone.","skullSide","The zygomatic bone forms the prominence of the cheek and part of the lateral orbital margin.","zygomatic"),
  // head LV.2
  t("head",2,"head-temporalis","Which fan-shaped chewing muscle fills the temporal fossa?","Temporalis",["Temporalis","temporalis muscle"],"Temporalis elevates the mandible and its posterior fibres assist retraction."),
  t("head",2,"head-malleus","Which auditory ossicle has a handle attached to the tympanic membrane?","Malleus",["Malleus","hammer"],"The malleus transfers movement of the tympanic membrane to the incus."),
  t("head",2,"head-nasolacrimal","Name the duct that carries tears from the lacrimal sac to the nose.","Nasolacrimal duct",["Nasolacrimal duct","naso lacrimal duct"],"The duct opens into the inferior nasal meatus."),
  t("head",2,"head-hard-palate","What is the bony boundary between the oral cavity and nasal cavity?","Hard palate",["Hard palate","bony palate"],"The maxillae and palatine bones form the hard palate."),
  t("head",2,"head-orb-oculi","Which muscle closes the eyelids?","Orbicularis oculi",["Orbicularis oculi","orbicularis oculi muscle"],"The palpebral part closes the eyelids gently and the orbital part closes them forcefully."),
  t("head",2,"head-orb-oris","Which muscle encircles the oral opening and helps purse the lips?","Orbicularis oris",["Orbicularis oris","orbicularis oris muscle"],"Orbicularis oris acts as a sphincter around the oral opening."),
  t("head",2,"head-lateral-pterygoid","Which pterygoid muscle pulls the mandibular condyle and joint disc forwards during jaw opening?","Lateral pterygoid",["Lateral pterygoid","lateral pterygoid muscle"],"This muscle pulls the condyle forwards at the temporomandibular joint."),
  t("head",2,"head-taste-anterior","Which facial nerve branch carries taste from most of the anterior two-thirds of the tongue?","Chorda tympani",["Chorda tympani","nerve of chorda tympani"],"The chorda tympani joins the lingual nerve. General sensation travels in the lingual nerve."),
  // head LV.3
  t("head",3,"head-optic-canal","Through which bony canal do the optic nerve and ophthalmic artery enter the orbit?","Optic canal",["Optic canal","optic foramen"],"Both pass from the cranial cavity into the orbit through the optic canal."),
  t("head",3,"head-ovale","Through which skull-base opening does the mandibular division of the trigeminal nerve pass?","Foramen ovale",["Foramen ovale"],"V3 leaves the middle cranial fossa through the foramen ovale."),
  t("head",3,"head-stylomastoid","Through which foramen does the facial nerve exit the skull before entering the parotid region?","Stylomastoid foramen",["Stylomastoid foramen","stylo mastoid foramen"],"The opening lies between the styloid and mastoid processes."),
  t("head",3,"head-parotid-duct","Opposite which upper tooth does the parotid duct usually open into the cheek?","Upper second molar",["Upper second molar","maxillary second molar","second upper molar","upper 2nd molar"],"The duct crosses masseter and pierces buccinator before opening opposite the second upper molar."),
  t("head",3,"head-oro-naso","Which region of the pharynx is directly posterior to the nasal cavity and above the soft palate?","Nasopharynx",["Nasopharynx","naso pharynx"],"The nasopharynx communicates with the nasal cavities through the choanae."),
  t("head",3,"head-round-window","Which membrane-covered opening relieves pressure as the stapes moves at the oval window?","Round window",["Round window","cochlear window","fenestra cochleae"],"Movement at the round window accommodates pressure changes in the cochlea."),
  t("head",3,"head-retromandibular","Which vein is formed within the parotid by the union of the superficial temporal and maxillary veins?","Retromandibular vein",["Retromandibular vein","retro mandibular vein"],"The vein descends in the gland deep to the facial nerve in the usual arrangement."),
  t("head",3,"head-orbital-fissure","Which gap between the greater and lesser wings of the sphenoid connects the middle cranial fossa with the orbit?","Superior orbital fissure",["Superior orbital fissure","SOF"],"Several nerves to the orbit and the superior ophthalmic vein traverse this gap."),
  // head LV.4
  t("head",4,"head-blowout","After an orbital floor fracture, elevation of the eye is restricted. Which extraocular muscle is classically trapped?","Inferior rectus",["Inferior rectus","inferior rectus muscle"],"The inferior rectus lies immediately above the orbital floor and can become entrapped."),
  t("head",4,"head-epistaxis","Recurrent bleeding comes from a vascular plexus on the anteroinferior nasal septum. Name it.","Kiesselbach's plexus",["Kiesselbach's plexus","kiesselbach plexus","little's area","little area","kiesselbachs plexus"],"Anastomosing arteries in this anterior septal region are a common source of nosebleeds."),
  t("head",4,"head-scalp","Blood spreads widely deep to the scalp aponeurosis after an injury. Which scalp layer permits this?","Loose areolar connective tissue",["Loose areolar connective tissue","loose areolar tissue","loose connective tissue","subaponeurotic layer","loose areolar layer"],"The loose subaponeurotic layer allows fluid and blood to track widely."),
  t("head",4,"head-tmj","In the common anterior temporomandibular joint dislocation, what bony eminence has the mandibular condyle moved in front of?","Articular tubercle",["Articular tubercle","articular eminence","articular tubercle of temporal bone"],"The condyle moves beyond the articular eminence of the temporal bone and may become stuck anterior to it."),
  t("head",4,"head-cavernous","A cavernous sinus lesion causes isolated loss of eye abduction. Which cranial nerve is affected?","Abducens nerve",["Abducens nerve","abducens","CN VI","CN 6","sixth cranial nerve"],"The abducens nerve runs close to the internal carotid artery within the sinus and supplies lateral rectus."),
  t("head",4,"head-inferior-alveolar","A dental anaesthetic targets the inferior alveolar nerve immediately before it enters which opening?","Mandibular foramen",["Mandibular foramen"],"The nerve enters the medial surface of the mandibular ramus at this foramen."),
  t("head",4,"head-infraorbital","An orbital floor fracture reduces sensation over the upper lip and cheek. Which nerve is affected in the floor?","Infraorbital nerve",["Infraorbital nerve","infra orbital nerve","infraorbital"],"The infraorbital nerve runs in a groove and canal in the orbital floor."),
  t("head",4,"head-epidural","An impact at the pterion tears an artery and produces an extradural haematoma. Name the artery.","Middle meningeal artery",["Middle meningeal artery","middle meningeal"],"The anterior branch of the artery runs deep to this thin region of the cranial vault."),
  // neuro LV.1
  t("neuro",1,"neuro-cerebellum","Name the structure with two hemispheres and a vermis at the back of the brain.","Cerebellum",["Cerebellum"],"The vermis lies in the midline between the cerebellar hemispheres."),
  t("neuro",1,"neuro-pons","Name the bulging brainstem segment between the midbrain and medulla.","Pons",["Pons"],"The pons is the middle of the three main brainstem divisions."),
  t("neuro",1,"neuro-corpus","Name the major white matter commissure connecting the cerebral hemispheres.","Corpus callosum",["Corpus callosum","callosum"],"Its fibres cross the midline and connect areas of the two cerebral hemispheres."),
  t("neuro",1,"neuro-pituitary","Which endocrine gland sits in the hypophyseal fossa of the sella turcica?","Pituitary gland",["Pituitary gland","pituitary","hypophysis"],"It is connected to the hypothalamus by the infundibulum."),
  t("neuro",1,"neuro-central-sulcus","Name the sulcus separating the frontal and parietal lobes.","Central sulcus",["Central sulcus","sulcus of rolando","rolandic sulcus"],"The precentral and postcentral gyri border this sulcus."),
  t("neuro",1,"neuro-dura","Name the outermost meningeal layer.","Dura mater",["Dura mater","dura"],"The dura is external to the arachnoid and pia."),
  t("neuro",1,"neuro-ventricles","What is the name of the paired CSF cavities within the cerebral hemispheres?","Lateral ventricles",["Lateral ventricles","lateral ventricle"],"They drain via the interventricular foramina to the third ventricle."),
  stationDiagram("neuro",1,"neuro-brain-labels","labels","Label the four lobes of the cerebrum on this lateral view.","brainLobes","The frontal lobe lies anterior to the central sulcus, the parietal lobe posterior to it, the temporal lobe below the lateral sulcus and the occipital lobe at the back."),
  // neuro LV.2
  t("neuro",2,"neuro-precentral","Which gyrus contains the primary motor cortex?","Precentral gyrus",["Precentral gyrus","pre central gyrus"],"The gyrus is just anterior to the central sulcus."),
  t("neuro",2,"neuro-postcentral","Which gyrus contains the primary somatosensory cortex?","Postcentral gyrus",["Postcentral gyrus","post central gyrus"],"The gyrus is just posterior to the central sulcus."),
  t("neuro",2,"neuro-aqueduct","Which narrow passage links the third and fourth ventricles?","Cerebral aqueduct",["Cerebral aqueduct","aqueduct of sylvius","sylvian aqueduct","mesencephalic aqueduct"],"The cerebral aqueduct passes through the midbrain."),
  t("neuro",2,"neuro-choroid","Name the specialised ventricular tissue that produces most cerebrospinal fluid.","Choroid plexus",["Choroid plexus","choroid plexuses"],"Choroid plexus is present within the lateral, third and fourth ventricles."),
  t("neuro",2,"neuro-thalamus","Name the paired diencephalic structure that relays most sensory signals to the cerebral cortex.","Thalamus",["Thalamus","thalami"],"Most sensory pathways relay in thalamic nuclei before reaching cortex."),
  t("neuro",2,"neuro-hippocampus","What medial temporal lobe structure is important for forming new declarative memories?","Hippocampus",["Hippocampus","hippocampal formation"],"The hippocampus is part of the medial temporal memory system."),
  t("neuro",2,"neuro-olfactory","Which cranial nerve carries information about smell?","Olfactory nerve",["Olfactory nerve","olfactory","CN I","CN 1","first cranial nerve"],"Olfactory axons traverse the cribriform plate to reach the olfactory bulb."),
  t("neuro",2,"neuro-basal-ganglia","The caudate nucleus, putamen and globus pallidus are part of which group of deep nuclei?","Basal ganglia",["Basal ganglia","basal nuclei"],"Basal ganglia circuits help select and regulate movement."),
  // neuro LV.3
  t("neuro",3,"neuro-capsule","Which major white matter bundle lies between the thalamus medially and lentiform nucleus laterally?","Posterior limb of the internal capsule",["Posterior limb of the internal capsule","posterior limb of internal capsule","internal capsule","PLIC"],"This describes the posterior limb, where major ascending and descending fibres pass."),
  t("neuro",3,"neuro-falx","Which venous sinus runs along the attached superior margin of the falx cerebri?","Superior sagittal sinus",["Superior sagittal sinus","SSS"],"It lies in the midline and receives many superficial cerebral veins."),
  t("neuro",3,"neuro-calcarine","Which occipital sulcus is bordered by primary visual cortex?","Calcarine sulcus",["Calcarine sulcus","calcarine fissure"],"The primary visual cortex lies along its banks."),
  t("neuro",3,"neuro-optic-chiasm","At which midline site do axons from the nasal halves of the retinas cross?","Optic chiasm",["Optic chiasm","optic chiasma","chiasm"],"Nasal retinal fibres cross here and temporal retinal fibres remain ipsilateral."),
  t("neuro",3,"neuro-foramen-monro","Which opening takes CSF from a lateral ventricle into the third ventricle?","Interventricular foramen",["Interventricular foramen","foramen of monro","interventricular foramina"],"There is one interventricular foramen on each side."),
  t("neuro",3,"neuro-pyramids","In which brainstem division do most corticospinal fibres cross at the pyramidal decussation?","Medulla",["Medulla","medulla oblongata","caudal medulla"],"The crossing is in the caudal medulla near the junction with the spinal cord."),
  t("neuro",3,"neuro-dorsal-columns","Which spinal white matter columns carry ipsilateral vibration and conscious proprioception before synapsing in the medulla?","Dorsal columns",["Dorsal columns","posterior columns","dorsal column","posterior funiculi"],"These fibres ascend ipsilaterally before crossing in the medulla."),
  t("neuro",3,"neuro-aca","Which cerebral artery usually supplies the medial primary motor cortex for the leg?","Anterior cerebral artery",["Anterior cerebral artery","ACA"],"The anterior cerebral artery supplies much of the medial frontal and parietal cortex."),
  // neuro LV.4
  t("neuro",4,"neuro-mca","A cortical stroke causes contralateral face and arm weakness, with relative sparing of the leg. Which arterial territory is typical?","Middle cerebral artery",["Middle cerebral artery","MCA"],"The middle cerebral artery supplies much of the lateral motor cortex."),
  t("neuro",4,"neuro-hemianopia","A left optic tract lesion affects which half of the visual field in both eyes?","Right visual hemifield",["Right visual hemifield","right visual field","right half","right half of the visual field","right"],"A left retrochiasmal lesion can cause right homonymous hemianopia."),
  t("neuro",4,"neuro-broca-clinical","A dominant cortical lesion causes effortful non-fluent speech with relatively preserved comprehension. Name the classic syndrome.","Broca's aphasia",["Broca's aphasia","broca aphasia","brocas aphasia","expressive aphasia","non fluent aphasia","nonfluent aphasia"],"Damage to the dominant frontal language network can produce this pattern."),
  t("neuro",4,"neuro-wernicke","A dominant temporal lesion causes fluent but poorly meaningful speech with impaired comprehension. Name the classic syndrome.","Wernicke's aphasia",["Wernicke's aphasia","wernicke aphasia","wernickes aphasia","receptive aphasia","fluent aphasia"],"Damage in the dominant posterior temporal language network can cause impaired comprehension."),
  t("neuro",4,"neuro-pupil","After compression of the oculomotor nerve, which circular iris muscle loses its parasympathetic drive?","Sphincter pupillae",["Sphincter pupillae","pupillary sphincter","sphincter of the pupil","iris sphincter"],"Preganglionic fibres travel with CN III to the ciliary ganglion. Loss of this pathway impairs constriction."),
  t("neuro",4,"neuro-hemicord","A right thoracic hemicord lesion interrupts which ascending tract carrying pain and temperature from the left side below the lesion?","Spinothalamic tract",["Spinothalamic tract","lateral spinothalamic tract","anterolateral system"],"Pain and temperature fibres cross near entry, then ascend on the opposite side."),
  t("neuro",4,"neuro-cerebellar-peduncle","A lesion interrupts the main outgoing fibres of one cerebellar hemisphere. Which cerebellar peduncle carries most of them?","Superior cerebellar peduncle",["Superior cerebellar peduncle","superior peduncle"],"Most deep cerebellar output to the midbrain and thalamus exits via this peduncle."),
  // neck LV.1
  t("neck",1,"neck-hyoid","Name the U-shaped bone suspended above the larynx in the anterior neck.","Hyoid bone",["Hyoid bone","hyoid"],"The hyoid is supported by muscles and ligaments rather than a direct bony joint."),
  t("neck",1,"neck-thyroid","Name the endocrine gland with two lobes joined by an isthmus in front of the trachea.","Thyroid gland",["Thyroid gland","thyroid"],"The lobes lie anterolateral to the upper trachea and lower larynx."),
  t("neck",1,"neck-scm","Name the superficial muscle that runs from sternum and clavicle to the mastoid process.","Sternocleidomastoid",["Sternocleidomastoid","sternocleidomastoid muscle","SCM"],"It separates the anterior and posterior triangles of the neck."),
  t("neck",1,"neck-epiglottis","Name the leaf-shaped cartilage at the upper end of the laryngeal inlet.","Epiglottis",["Epiglottis","epiglottic cartilage"],"The epiglottis helps protect the laryngeal inlet during swallowing."),
  t("neck",1,"neck-trachea","What tube continues inferiorly from the larynx towards the main bronchi?","Trachea",["Trachea","windpipe"],"The trachea begins just below the cricoid cartilage."),
  t("neck",1,"neck-cricoid","Name the complete ring of cartilage at the lower end of the larynx.","Cricoid cartilage",["Cricoid cartilage","cricoid"],"Its broad lamina is posterior and its narrower arch lies anteriorly."),
  t("neck",1,"neck-parathyroids","Name the small endocrine glands typically found on the posterior surface of the thyroid.","Parathyroid glands",["Parathyroid glands","parathyroids","parathyroid gland"],"There are typically two superior and two inferior parathyroid glands."),
  stationDiagram("neck",1,"neck-larynx-tap","tap","Select the thyroid cartilage, not the thyroid gland.","larynxFront","The thyroid cartilage is a broad shield above the cricoid ring. The thyroid gland is not shown.","thyroid"),
  // neck LV.2
  t("neck",2,"neck-digastric","Which suprahyoid muscle has two bellies connected by an intermediate tendon?","Digastric",["Digastric","digastric muscle"],"Its tendon is held near the hyoid by a fibrous sling."),
  t("neck",2,"neck-ansa","Name the cervical plexus loop supplying most infrahyoid strap muscles.","Ansa cervicalis",["Ansa cervicalis","cervical ansa"],"It supplies sternohyoid, sternothyroid and omohyoid."),
  t("neck",2,"neck-platysma","Which thin superficial muscle of the neck is supplied by the cervical branch of the facial nerve?","Platysma",["Platysma","platysma muscle"],"Platysma lies in the superficial fascia and tenses the neck skin."),
  t("neck",2,"neck-carotid-sinus","Which dilation near the origin of the internal carotid artery contains baroreceptors?","Carotid sinus",["Carotid sinus"],"It senses stretch associated with changes in arterial pressure."),
  t("neck",2,"neck-carotid-body","Which small structure near the carotid bifurcation monitors arterial blood chemistry?","Carotid body",["Carotid body","glomus caroticum"],"The carotid body is a peripheral chemoreceptor, distinct from the stretch-sensitive carotid sinus."),
  t("neck",2,"neck-scalene","Which anterior scalene relation is typical for the phrenic nerve: anterior surface or posterior surface?","Anterior surface",["Anterior surface","anterior","in front"],"The phrenic nerve descends on the anterior surface of anterior scalene."),
  t("neck",2,"neck-larynx-abductor","Which intrinsic laryngeal muscle abducts the vocal folds?","Posterior cricoarytenoid",["Posterior cricoarytenoid","posterior cricoarytenoid muscle"],"It rotates the arytenoid cartilages to open the rima glottidis."),
  t("neck",2,"neck-mylohyoid","Which muscle forms the principal muscular floor of the mouth and inserts in the midline raphe?","Mylohyoid",["Mylohyoid","mylohyoid muscle"],"The paired mylohyoids span the mandible and the hyoid region."),
  // neck LV.3
  t("neck",3,"neck-sheath-vagus","Which cranial nerve descends in the carotid sheath between and posterior to the main artery and vein?","Vagus nerve",["Vagus nerve","vagus","CN X","CN 10"],"The vagus runs in the sheath with the carotid artery and internal jugular vein."),
  t("neck",3,"neck-posterior-triangle","Which muscle forms the posterior border of the posterior triangle of the neck?","Trapezius",["Trapezius","trapezius muscle"],"Its anterior border bounds the triangle posteriorly."),
  t("neck",3,"neck-subclavian-vein","Which major vein passes anterior to anterior scalene rather than between the scalene muscles?","Subclavian vein",["Subclavian vein","subclavian"],"The subclavian artery passes posterior to anterior scalene."),
  t("neck",3,"neck-inferior-thyroid","Which thyroid artery usually arises from the thyrocervical trunk?","Inferior thyroid artery",["Inferior thyroid artery","inferior thyroid"],"It approaches the gland near the recurrent laryngeal nerve."),
  t("neck",3,"neck-strap-exception","Which infrahyoid muscle receives fibres from C1 via the hypoglossal nerve rather than through the ansa cervicalis?","Thyrohyoid",["Thyrohyoid","thyrohyoid muscle"],"C1 fibres hitchhike with the hypoglossal nerve before leaving for thyrohyoid."),
  t("neck",3,"neck-thoracic-duct","At which side does the thoracic duct usually enter the venous system near the union of internal jugular and subclavian veins?","Left",["Left","left side","left venous angle"],"The normal terminal drainage is at or near the left venous angle."),
  t("neck",3,"neck-sympathetic","Which neural trunk lies posterior to the carotid sheath, against the prevertebral muscles?","Cervical sympathetic trunk",["Cervical sympathetic trunk","sympathetic trunk","sympathetic chain","cervical sympathetic chain"],"This trunk is outside the carotid sheath."),
  t("neck",3,"neck-pretracheal","Which layer of deep cervical fascia has a visceral division enclosing the thyroid, trachea and oesophagus?","Pretracheal fascia",["Pretracheal fascia","pretracheal layer"],"The pretracheal layer includes a muscular part enclosing the strap muscles."),
  // neck LV.4
  t("neck",4,"neck-e-sln","Following ligation near the superior thyroid pole, a patient cannot reach high notes. Which laryngeal nerve branch may have been injured?","External branch of superior laryngeal nerve",["External branch of superior laryngeal nerve","external branch of the superior laryngeal nerve","external laryngeal nerve","external superior laryngeal nerve"],"It supplies cricothyroid, which tenses and lengthens the vocal folds."),
  t("neck",4,"neck-accessory","Following lymph node biopsy in the posterior triangle, shoulder shrug is weak. Which nerve was likely damaged?","Spinal accessory nerve",["Spinal accessory nerve","accessory nerve","CN XI","CN 11"],"The nerve crosses the posterior triangle to reach trapezius."),
  t("neck",4,"neck-cricothyroid-membrane","On an anterior neck model, name the midline membrane between the thyroid and cricoid cartilages.","Cricothyroid membrane",["Cricothyroid membrane","median cricothyroid ligament","cricothyroid ligament"],"This membrane bridges the gap between the two palpable cartilages."),
  t("neck",4,"neck-phrenic","One hemidiaphragm is weak after injury to a nerve descending across anterior scalene. Name the nerve.","Phrenic nerve",["Phrenic nerve","phrenic"],"The cervical phrenic nerve carries motor fibres to the diaphragm."),
  t("neck",4,"neck-cervical-plexus","Local anaesthetic placed near the midpoint of the posterior border of sternocleidomastoid affects the cutaneous branches of which plexus?","Cervical plexus",["Cervical plexus","superficial cervical plexus"],"Its cutaneous branches emerge near the nerve point of the neck."),
  t("neck",4,"neck-submandibular-incision","After surgery just below the mandible, weakness affects depression of the lower lip. Which facial nerve branch is at risk?","Marginal mandibular branch",["Marginal mandibular branch","marginal mandibular nerve","marginal mandibular branch of the facial nerve","marginal mandibular branch of facial nerve"],"This branch passes close to the lower mandibular border and supplies lower lip muscles."),
  t("neck",4,"neck-internal-laryngeal","Loss of sensation above the vocal folds follows injury to a nerve piercing the thyrohyoid membrane. Name the branch.","Internal laryngeal nerve",["Internal laryngeal nerve","internal branch of superior laryngeal nerve","internal branch of the superior laryngeal nerve","internal superior laryngeal nerve"],"The internal branch enters with the superior laryngeal vessels and provides supraglottic sensation."),
  // thorax LV.2
  t("thorax",2,"thorax-right-lobes","How many lobes does the right lung normally have?","Three",["Three","3","three lobes","3 lobes"],"The right lung has superior, middle and inferior lobes."),
  t("thorax",2,"thorax-lingula","The lingula is a projection from which lobe?","Left superior lobe",["Left superior lobe","left upper lobe","superior lobe of the left lung","upper lobe of the left lung","left lung upper lobe"],"The lingula projects from the left superior lobe near the cardiac notch."),
  t("thorax",2,"thorax-fissure","Which fissure separates the superior and middle lobes of the right lung?","Horizontal fissure",["Horizontal fissure","right horizontal fissure","minor fissure"],"The right oblique fissure separates the inferior lobe from the lobes above it."),
  t("thorax",2,"thorax-visceral-pleura","Which pleural layer adheres to the lung surface and enters its fissures?","Visceral pleura",["Visceral pleura","pulmonary pleura"],"At the lung root it reflects into the parietal pleura."),
  t("thorax",2,"thorax-mitral","Name the valve between the left atrium and left ventricle.","Mitral valve",["Mitral valve","mitral","bicuspid valve","bicuspid","left atrioventricular valve","left av valve"],"It has two main leaflets attached to chordae tendineae."),
  t("thorax",2,"thorax-interventricular","Name the wall that separates the two ventricles.","Interventricular septum",["Interventricular septum","ventricular septum"],"It has muscular and membranous components."),
  t("thorax",2,"thorax-papillary","Which muscles contract to tension the chordae tendineae during ventricular systole?","Papillary muscles",["Papillary muscles","papillary muscle"],"They limit prolapse of the atrioventricular valve leaflets during contraction."),
  stationDiagram("thorax",2,"thorax-lung-labels","labels","Label the trachea and the two main bronchi. Use the patient’s left and right.","airway","The trachea divides into right and left main bronchi. The patient’s right is on the left of this anterior view."),
  // thorax LV.3
  t("thorax",3,"thorax-carina","Name the ridge at the bifurcation of the trachea.","Carina",["Carina","carina of trachea","tracheal carina"],"It separates the openings of the two main bronchi."),
  t("thorax",3,"thorax-azygos","Which vein arches over the right lung root to join the superior vena cava?","Azygos vein",["Azygos vein","azygos"],"The azygos system drains much of the posterior thoracic wall."),
  t("thorax",3,"thorax-phrenic-root","Is the phrenic nerve anterior or posterior to the lung root?","Anterior",["Anterior","anterior to it","anterior to lung root","in front"],"The phrenic nerve runs anterior to the root, whereas the vagus passes posterior."),
  t("thorax",3,"thorax-intercostal","Between which two intercostal muscle layers does the main neurovascular bundle run?","Internal and innermost intercostals",["Internal and innermost intercostals","innermost and internal intercostals","internal and innermost intercostal muscles","innermost and internal intercostal muscles","internal and innermost","innermost and internal"],"The main bundle lies in the neurovascular plane deep to internal intercostal."),
  t("thorax",3,"thorax-diaphragm-t10","Which major alimentary structure passes through the diaphragm at about T10?","Oesophagus",["Oesophagus","esophagus","the oesophagus","the esophagus"],"The oesophageal hiatus is in muscular diaphragm, largely formed by fibres of the right crus."),
  t("thorax",3,"thorax-mediastinum","Which subdivision of the inferior mediastinum contains the heart and pericardium?","Middle mediastinum",["Middle mediastinum","middle"],"The middle mediastinum also contains roots of several great vessels."),
  t("thorax",3,"thorax-sternal-angle","Which rib articulates at the sternal angle and is useful for counting ribs?","Second rib",["Second rib","rib 2","2nd rib","second","2","second costal cartilage"],"The second costal cartilage attaches at the manubriosternal joint."),
  t("thorax",3,"thorax-internal-thoracic","Which artery descends just lateral to the sternum on the inner anterior chest wall?","Internal thoracic artery",["Internal thoracic artery","internal mammary artery","internal thoracic","internal mammary"],"It arises from the subclavian artery and gives anterior intercostal branches."),
  // thorax LV.4
  t("thorax",4,"thorax-aspiration","An inhaled object has reached one of the main bronchi. Which side is more likely in a typical adult?","Right main bronchus",["Right main bronchus","right bronchus","right mainstem bronchus","right"],"The right main bronchus is typically wider, shorter and more vertical."),
  t("thorax",4,"thorax-recess","An upright chest model shows fluid collecting in the lowest pleural recess. Name the recess.","Costodiaphragmatic recess",["Costodiaphragmatic recess","costophrenic recess","costodiaphragmatic sinus","costophrenic sulcus","costophrenic angle"],"This recess lies where costal pleura reflects onto diaphragmatic pleura."),
  t("thorax",4,"thorax-intercostal-order","Immediately under a rib, give the order of the main intercostal bundle from superior to inferior.","Vein artery nerve",["Vein artery nerve","VAN","vein then artery then nerve"],"The usual superior-to-inferior sequence is vein, artery, then nerve."),
  t("thorax",4,"thorax-mitral-listen","Which valve is auscultated at the cardiac apex, typically near the left fifth intercostal space in the midclavicular line?","Mitral valve",["Mitral valve","mitral","bicuspid valve"],"This is the standard mitral listening area, not the anatomical position of the valve."),
  t("thorax",4,"thorax-circumflex","An angiogram shows a branch of the left coronary artery curving towards the left border in the atrioventricular groove. Name it.","Left circumflex artery",["Left circumflex artery","circumflex artery","left circumflex","circumflex","LCX"],"The circumflex branch runs within the left portion of the coronary sulcus."),
  t("thorax",4,"thorax-pericardial-referred","Irritation of the fibrous pericardium can refer pain to the shoulder. Which nerve carries the nociceptive fibres?","Phrenic nerve",["Phrenic nerve","phrenic"],"The phrenic nerve carries sensory fibres from the fibrous and parietal serous pericardium."),
  t("thorax",4,"thorax-transverse-sinus","On a pericardial model a probe passes behind the ascending aorta and pulmonary trunk and in front of the superior vena cava. Name the passage.","Transverse pericardial sinus",["Transverse pericardial sinus","transverse sinus of pericardium","transverse sinus"],"This pericardial recess lies between the arterial and venous ends of the heart."),
  t("thorax",4,"thorax-duct-injury","After posterior mediastinal surgery, a pleural drain collects chyle. Which major lymphatic vessel was likely injured?","Thoracic duct",["Thoracic duct"],"The thoracic duct ascends through the posterior mediastinum delivering lymph to the venous system."),
  // back LV.1
  t("back",1,"back-cervical-count","How many vertebrae are in the cervical region of a typical adult?","Seven",["Seven","7","seven vertebrae","7 vertebrae"],"The cervical vertebrae are numbered C1 to C7."),
  t("back",1,"back-lumbar-count","How many lumbar vertebrae are usually present?","Five",["Five","5","five vertebrae","5 vertebrae"],"The lumbar vertebrae are usually numbered L1 to L5."),
  t("back",1,"back-atlas","Which vertebra articulates directly with the occipital condyles?","Atlas",["Atlas","C1","first cervical vertebra"],"The atlas supports the skull at the atlanto-occipital joints."),
  t("back",1,"back-dens","Name the tooth-like projection of the axis.","Dens",["Dens","odontoid process","odontoid peg"],"It projects upwards from C2."),
  t("back",1,"back-sacrum","Name the bone formed by the fusion of the five sacral vertebrae.","Sacrum",["Sacrum","sacral bone"],"It lies between the two hip bones and articulates with L5 superiorly."),
  t("back",1,"back-disc","What fibrocartilaginous structure normally lies between the bodies of adjacent lumbar vertebrae?","Intervertebral disc",["Intervertebral disc","intervertebral disk","disc","disk"],"Discs join adjacent vertebral bodies and distribute compressive loads."),
  t("back",1,"back-lamina","What part of a vertebral arch links the spinous process to each side of the arch posteriorly?","Lamina",["Lamina","laminae","vertebral lamina"],"The two laminae meet near the midline behind the vertebral canal."),
  stationDiagram("back",1,"back-vertebra-labels","labels","Label the body, spinous process and indicated transverse process of this vertebra.","lumbarBone","The body lies anteriorly, the spinous process projects in the midline posteriorly, and the transverse process projects laterally."),
  // back LV.2
  t("back",2,"back-annulus","Name the fibrous outer part of an intervertebral disc.","Annulus fibrosus",["Annulus fibrosus","anulus fibrosus","fibrous annulus","annulus"],"Concentric collagen-rich lamellae surround the nucleus pulposus."),
  t("back",2,"back-nucleus","Name the hydrated central core of an intervertebral disc.","Nucleus pulposus",["Nucleus pulposus"],"This gelatinous core helps distribute compressive loads."),
  t("back",2,"back-erector","Which longitudinal group of intrinsic back muscles is made up of iliocostalis, longissimus and spinalis?","Erector spinae",["Erector spinae","erector spinae group"],"The group helps extend and laterally flex the spine."),
  t("back",2,"back-multifidus","Which transversospinalis muscle is particularly well developed in the lumbar region?","Multifidus",["Multifidus","multifidus muscle"],"Multifidus spans multiple levels and contributes to segmental stability."),
  t("back",2,"back-facet","What type of joint is a zygapophyseal joint?","Plane synovial joint",["Plane synovial joint","synovial plane joint","synovial","plane joint","gliding synovial joint"],"Articular facets of adjacent vertebrae meet at paired synovial joints."),
  t("back",2,"back-all","Which ligament along the anterior vertebral bodies limits hyperextension?","Anterior longitudinal ligament",["Anterior longitudinal ligament","ALL"],"The ligament is broad and strong across the anterior bodies and discs."),
  t("back",2,"back-flavum","Which elastic ligament joins the laminae of adjacent vertebrae?","Ligamentum flavum",["Ligamentum flavum","ligamenta flava","yellow ligament"],"Its high elastin content gives it a yellow appearance."),
  t("back",2,"back-thoracic-curvature","Is the normal thoracic curvature kyphotic or lordotic?","Kyphotic",["Kyphotic","kyphosis","thoracic kyphosis"],"The normal thoracic spine is convex posteriorly."),
  // back LV.3
  t("back",3,"back-transverse-foramen","Which artery typically ascends through the transverse foramina from C6 to C1?","Vertebral artery",["Vertebral artery","vertebral"],"It usually enters at C6, although anatomical variation occurs."),
  t("back",3,"back-foraminal-exit","At the L4–L5 intervertebral foramen, which lumbar spinal nerve normally exits?","L4",["L4","L4 nerve","L4 spinal nerve","fourth lumbar nerve","fourth lumbar spinal nerve"],"Lumbar spinal nerves exit just below the pedicle of their same-numbered vertebra."),
  t("back",3,"back-thoracic-rib","Which part of a typical rib articulates with the transverse process of the vertebra of the same number?","Tubercle",["Tubercle","rib tubercle","tubercle of the rib"],"This is the costotransverse articulation."),
  t("back",3,"back-supraspinous","Which named ligament links the tips of the spinous processes from approximately C7 to the sacrum?","Supraspinous ligament",["Supraspinous ligament","supraspinal ligament"],"It runs superficially along the tips, unlike the interspinous ligaments between processes."),
  t("back",3,"back-dorsal-rami","Which spinal nerve rami supply the intrinsic muscles of the back?","Posterior rami",["Posterior rami","dorsal rami","posterior ramus","dorsal ramus"],"The deep back muscles retain segmental supply via dorsal rami."),
  t("back",3,"back-suboccipital","Which nerve is the dorsal ramus of C1 and supplies the suboccipital muscles?","Suboccipital nerve",["Suboccipital nerve","suboccipital","dorsal ramus of C1","posterior ramus of C1"],"It runs in the suboccipital region near the vertebral artery."),
  t("back",3,"back-epidural","What is the name of the spinal space between the dura and the wall of the vertebral canal?","Epidural space",["Epidural space","spinal epidural space","extradural space","peridural space"],"The space contains fat and the internal vertebral venous plexus."),
  t("back",3,"back-intercristal","A line joining the highest points of the iliac crests commonly crosses near what lumbar level?","L4",["L4","L4 L5","L4 L5 interspace","L4 level","fourth lumbar vertebra","L4 spinous process"],"The level varies, but L4 or the L4–L5 interspace is a common teaching landmark."),
  // back LV.4
  t("back",4,"back-lumbar-cistern","At which vertebral levels does the spinal cord usually end in an adult? Give the typical range or one of its two levels.","L1–L2",["L1–L2","L1 L2","L1 to L2","L1","L2"],"The adult cord usually terminates near L1–L2, while the lumbar cistern extends further caudally."),
  t("back",4,"back-disc-root","A posterolateral L4–L5 disc herniation most commonly compresses which traversing nerve root?","L5",["L5","L5 nerve root","fifth lumbar nerve root"],"The exiting L4 root is higher in the foramen. The L5 root traverses this lateral recess."),
  t("back",4,"back-spondylolysis","An oblique lumbar image shows a defect between the superior and inferior articular processes. Name that segment.","Pars interarticularis",["Pars interarticularis","pars"],"A defect of the pars is called spondylolysis."),
  t("back",4,"back-hangman","A fracture passes through the pars interarticularis on both sides of the axis. Which vertebra is fractured?","C2",["C2","axis","second cervical vertebra"],"This fracture pattern involves the neural arch of the axis."),
  t("back",4,"back-dens-ligament","Which ligament holding the dens against the anterior arch of C1 might fail in atlantoaxial instability?","Transverse ligament of the atlas",["Transverse ligament of the atlas","transverse atlantal ligament","transverse ligament of atlas","transverse ligament"],"It restrains the dens relative to the anterior arch of C1."),
  t("back",4,"back-posterior-column-ligament","A model shows a torn ligament along the posterior surfaces of vertebral bodies, inside the canal. Name it.","Posterior longitudinal ligament",["Posterior longitudinal ligament","PLL"],"This ligament lies anterior to the dura and posterior to the bodies and discs."),
  t("back",4,"back-pedicle","A fixation screw starts posteriorly and passes through the short bony bridge from the vertebral arch into a vertebral body. Name the bridge.","Pedicle",["Pedicle","vertebral pedicle"],"Each pedicle lies lateral to the canal and connects the body to the arch."),
  t("back",4,"back-junction","An image shows a tethered fibrous strand descending from the conus through the cauda equina. Name that strand.","Filum terminale",["Filum terminale","terminal filament"],"It is a thin anchoring strand derived from pia, distinct from the nerve roots around it."),
  // lower LV.1
  t("lower",1,"lower-femur","Name the long bone of the thigh.","Femur",["Femur","thigh bone"],"The femur articulates with the hip bone and with the tibia and patella."),
  t("lower",1,"lower-patella","Name the sesamoid bone in the quadriceps tendon at the front of the knee.","Patella",["Patella","kneecap","knee cap"],"The patella articulates with the anterior distal femur."),
  t("lower",1,"lower-tibia","Name the larger, medial, weight-bearing bone of the leg below the knee.","Tibia",["Tibia","shin bone","shinbone"],"The tibia carries load from the femur towards the talus."),
  t("lower",1,"lower-lateral-malleolus","Which palpable projection forms the outer ankle prominence?","Lateral malleolus",["Lateral malleolus","external malleolus","fibular malleolus"],"The lateral malleolus is the distal end of the fibula."),
  t("lower",1,"lower-calcaneus","Name the bone that forms the heel.","Calcaneus",["Calcaneus","calcaneum","heel bone","os calcis"],"The calcaneus lies below the talus and receives the calcaneal tendon."),
  t("lower",1,"lower-talus","Which tarsal bone articulates superiorly with the tibia and fibula at the ankle?","Talus",["Talus","astragalus"],"The talar trochlea fits within the ankle mortise."),
  t("lower",1,"lower-achilles","Name the large tendon connecting the calf muscles to the calcaneus.","Achilles tendon",["Achilles tendon","calcaneal tendon","tendo achillis","achilles"],"Gastrocnemius and soleus contribute to this tendon."),
  stationDiagram("lower",1,"lower-foot-tap","tap","Select the first metatarsal.","footDorsum","The first metatarsal is the long bone in the medial ray immediately proximal to the great toe’s proximal phalanx.","first-meta"),
  // lower LV.2
  t("lower",2,"lower-quadriceps","Which anterior thigh muscle group extends the knee?","Quadriceps femoris",["Quadriceps femoris","quadriceps","quads"],"Its tendon transmits force through the patella and patellar ligament."),
  t("lower",2,"lower-tibialis-anterior","Which muscle beside the anterior tibial border dorsiflexes and inverts the foot?","Tibialis anterior",["Tibialis anterior","anterior tibialis"],"Its tendon crosses anterior to the ankle, giving it a dorsiflexion moment."),
  t("lower",2,"lower-femoral-nerve","Which named nerve supplies quadriceps femoris?","Femoral nerve",["Femoral nerve","femoral"],"The quadriceps are in the anterior compartment of the thigh."),
  t("lower",2,"lower-obturator-nerve","Which named nerve supplies most muscles of the medial thigh compartment?","Obturator nerve",["Obturator nerve","obturator"],"Most adductors receive obturator innervation."),
  t("lower",2,"lower-hamstrings","What collective name is given to the posterior thigh flexors semitendinosus, semimembranosus and biceps femoris?","Hamstrings",["Hamstrings","hamstring muscles"],"The hamstrings share a role in knee flexion."),
  t("lower",2,"lower-acl","Which cruciate ligament limits anterior translation of the tibia relative to the femur?","Anterior cruciate ligament",["Anterior cruciate ligament","ACL"],"The ACL is a primary restraint to anterior tibial translation."),
  t("lower",2,"lower-gluteus-max","Which superficial gluteal muscle strongly extends the hip, especially when climbing stairs?","Gluteus maximus",["Gluteus maximus","glute max"],"It extends the hip powerfully when rising or climbing."),
  t("lower",2,"lower-lateral-compartment","Which nerve supplies fibularis longus and brevis?","Superficial fibular nerve",["Superficial fibular nerve","superficial peroneal nerve","superficial fibular","superficial peroneal"],"These evertors occupy the lateral leg compartment."),
  // lower LV.3
  t("lower",3,"lower-femoral-triangle","In the femoral triangle, which major vessel lies immediately medial to the femoral artery?","Femoral vein",["Femoral vein","femoral venous vessel"],"The lateral-to-medial sequence starts nerve, artery, then vein."),
  t("lower",3,"lower-popliteal","Which arterial name is used after the femoral artery passes through the adductor hiatus?","Popliteal artery",["Popliteal artery","popliteal"],"The vessel enters the popliteal fossa behind the knee."),
  t("lower",3,"lower-tarsal-tunnel","Which nerve passes behind the medial malleolus under the flexor retinaculum?","Tibial nerve",["Tibial nerve","posterior tibial nerve"],"It passes through the tarsal tunnel and divides into plantar branches."),
  t("lower",3,"lower-saphenous","Which superficial vein runs anterior to the medial malleolus?","Great saphenous vein",["Great saphenous vein","long saphenous vein","greater saphenous vein","GSV"],"It ascends medially towards the femoral vein."),
  t("lower",3,"lower-dorsalis","Which artery is the continuation of the anterior tibial artery distal to the ankle?","Dorsalis pedis artery",["Dorsalis pedis artery","dorsalis pedis"],"It runs on the dorsum of the foot, generally lateral to the extensor hallucis longus tendon."),
  t("lower",3,"lower-meniscus","Which meniscus is attached to the deep part of the tibial collateral ligament?","Medial meniscus",["Medial meniscus","medial"],"The medial meniscus is less mobile than the lateral meniscus."),
  t("lower",3,"lower-sciatic-exit","In the usual relationship, does the sciatic nerve emerge superior or inferior to piriformis?","Inferior",["Inferior","below","inferior to piriformis","below piriformis"],"It usually exits the greater sciatic foramen below piriformis."),
  // lower LV.4
  t("lower",4,"lower-trendelenburg","When a patient stands on the right leg, the left side of the pelvis drops. Which right-sided nerve supplies the weak hip abductors?","Superior gluteal nerve",["Superior gluteal nerve","right superior gluteal nerve","superior gluteal"],"It supplies gluteus medius and minimus, which keep the pelvis level on single-leg stance."),
  t("lower",4,"lower-femoral-head","After a displaced intracapsular femoral neck fracture, which artery is the major source of the retinacular supply at risk in an adult?","Medial circumflex femoral artery",["Medial circumflex femoral artery","medial femoral circumflex artery","medial circumflex femoral","MCFA"],"Its branches ascend the femoral neck and usually supply much of the femoral head."),
  t("lower",4,"lower-drawer","A posterior drawer shows excessive posterior displacement of the tibia. Which ligament is injured?","Posterior cruciate ligament",["Posterior cruciate ligament","PCL"],"The PCL is the principal restraint to posterior tibial translation."),
  t("lower",4,"lower-deep-fibular","An anterior compartment lesion reduces sensation in the first dorsal web space. Which sensory nerve is involved?","Deep fibular nerve",["Deep fibular nerve","deep peroneal nerve","deep fibular","deep peroneal"],"The deep fibular nerve supplies cutaneous sensation to this small web space."),
  t("lower",4,"lower-sural","An incision posterior to the lateral malleolus injures the nerve supplying the lateral border of the foot. Name the nerve.","Sural nerve",["Sural nerve","sural"],"The sural nerve descends posterolaterally and passes behind the lateral malleolus."),
  t("lower",4,"lower-patellar","A patellar tendon tap tests a reflex mediated by which named peripheral nerve?","Femoral nerve",["Femoral nerve","femoral"],"Afferent and efferent fibres for this reflex travel in the femoral nerve."),
  t("lower",4,"lower-inversion","After ankle inversion in plantarflexion, which lateral ankle ligament is most commonly injured?","Anterior talofibular ligament",["Anterior talofibular ligament","ATFL","anterior talo fibular ligament"],"It is particularly stressed with the ankle plantarflexed during inversion."),
  t("lower",4,"lower-obturator-canal","After trauma to the obturator canal, which thigh movement is most directly weakened?","Hip adduction",["Hip adduction","thigh adduction","adduction of the thigh","adduction of the hip","adduction"],"The obturator nerve supplies most muscles that adduct the thigh."),
  // abdomen LV.2
  t("abdomen",2,"abdomen-duodenum","Which part of the small intestine receives bile and pancreatic juice?","Duodenum",["Duodenum","second part of the duodenum","descending duodenum","D2"],"In the usual anatomy the major duodenal papilla is in the descending second part."),
  t("abdomen",2,"abdomen-greater-omentum","Which apron-like peritoneal fold descends from the greater curvature of the stomach?","Greater omentum",["Greater omentum","great omentum"],"It hangs anterior to loops of small bowel and returns towards the transverse colon."),
  t("abdomen",2,"abdomen-hilum","Name the indentation on the medial kidney where vessels and the renal pelvis enter or leave.","Renal hilum",["Renal hilum","kidney hilum","hilum"],"The hilum leads into the renal sinus."),
  t("abdomen",2,"abdomen-renal-pelvis","Name the funnel-shaped collecting structure that continues into the ureter.","Renal pelvis",["Renal pelvis","pelvis of the kidney"],"The major calyces drain into the renal pelvis."),
  t("abdomen",2,"abdomen-spleen","In which upper abdominal quadrant is the spleen normally located?","Left upper quadrant",["Left upper quadrant","LUQ","upper left quadrant","left hypochondrium"],"It lies largely under the left lower ribs in the left upper abdomen."),
  t("abdomen",2,"abdomen-gastric-curvature","What name is given to the short, concave border of the stomach?","Lesser curvature",["Lesser curvature","lesser gastric curvature","lesser curvature of the stomach"],"The lesser omentum attaches along this border."),
  t("abdomen",2,"abdomen-renal-cortex","Which gross layer of the kidney contains the renal corpuscles?","Renal cortex",["Renal cortex","cortex","renal cortical layer"],"Glomeruli and their capsules lie in the cortex, not within the medullary pyramids."),
  stationDiagram("abdomen",2,"abdomen-kidney-labels","labels","Label the marked medullary pyramid, major calyx and ureter.","kidneyCut","Pyramids are wedges in the medulla. Major calyces drain into the renal pelvis, which continues as the ureter."),
  // abdomen LV.3
  t("abdomen",3,"abdomen-portal-triad","Which vessel lies posterior to the proper hepatic artery and bile duct within the free edge of the lesser omentum?","Portal vein",["Portal vein","hepatic portal vein"],"The portal vein is generally the posterior component of the portal triad."),
  t("abdomen",3,"abdomen-mesenteric-artery","Which artery supplies midgut derivatives?","Superior mesenteric artery",["Superior mesenteric artery","SMA"],"Its branches supply most small bowel and the proximal part of the colon."),
  t("abdomen",3,"abdomen-renal-vein","Which renal vein passes anterior to the aorta and posterior to the superior mesenteric artery?","Left renal vein",["Left renal vein","left kidney vein"],"The left renal vein crosses the midline to reach the inferior vena cava."),
  t("abdomen",3,"abdomen-inguinal-ring","Is the deep inguinal ring medial or lateral to the inferior epigastric vessels?","Lateral",["Lateral","lateral to the vessels","lateral to inferior epigastric vessels"],"The deep ring is an opening in the transversalis fascia."),
  t("abdomen",3,"abdomen-pancreatic-tail","The tail of the pancreas approaches the hilum of which organ?","Spleen",["Spleen","splenic hilum"],"The pancreatic tail extends towards the spleen in the splenorenal ligament."),
  t("abdomen",3,"abdomen-lesser-sac","Which named opening connects the greater sac and lesser sac of the peritoneal cavity?","Omental foramen",["Omental foramen","epiploic foramen","foramen of winslow","winslow's foramen"],"The opening lies posterior to the free edge of the lesser omentum."),
  t("abdomen",3,"abdomen-duodenal-posterior","Which major vein lies directly posterior to the horizontal third part of the duodenum on the right side?","Inferior vena cava",["Inferior vena cava","IVC"],"The third part passes in front of the aorta and inferior vena cava."),
  t("abdomen",3,"abdomen-hepatic-flexure","At which named flexure does ascending colon become transverse colon?","Right colic flexure",["Right colic flexure","hepatic flexure","right flexure"],"This bend lies near the inferior surface of the liver."),
  // abdomen LV.4
  t("abdomen",4,"abdomen-direct-hernia","An inguinal hernia protrudes through the posterior wall of the canal, medial to the inferior epigastric vessels. Is it direct or indirect?","Direct inguinal hernia",["Direct inguinal hernia","direct","direct hernia"],"A direct hernia emerges through the inguinal triangle, rather than the deep ring."),
  t("abdomen",4,"abdomen-gastroduodenal","A posterior ulcer in the first part of the duodenum erodes a vessel. Which artery is classically at risk?","Gastroduodenal artery",["Gastroduodenal artery","gastroduodenal","GDA"],"The artery runs posterior to the proximal duodenum."),
  t("abdomen",4,"abdomen-left-shoulder","Blood beneath the left hemidiaphragm irritates the diaphragm and refers pain to the left shoulder. Which nerve carries this diaphragmatic sensation?","Phrenic nerve",["Phrenic nerve","left phrenic nerve","phrenic"],"Sensory fibres from the central diaphragm travel with the phrenic nerve to cervical segments."),
  t("abdomen",4,"abdomen-pringle","During liver surgery an instrument compresses the free edge of the lesser omentum. Name the ligament being compressed.","Hepatoduodenal ligament",["Hepatoduodenal ligament","hepato duodenal ligament"],"This ligament contains the hepatic artery, bile duct and portal vein."),
  t("abdomen",4,"abdomen-ureter-upj","A stone lodges where the renal pelvis narrows into the ureter. Name this junction.","Pelviureteric junction",["Pelviureteric junction","ureteropelvic junction","PUJ","UPJ","pelvi ureteric junction"],"This junction is one of the classic sites of ureteric narrowing."),
  t("abdomen",4,"abdomen-sma-syndrome","A scan shows compression of the horizontal duodenum between the superior mesenteric artery and which posterior artery?","Abdominal aorta",["Abdominal aorta","aorta"],"The third part normally passes anterior to the aorta and posterior to the superior mesenteric vessels."),
  t("abdomen",4,"abdomen-portal-collateral","Portal hypertension dilates veins around the umbilicus. Which small portal tributaries track along the round ligament of the liver?","Paraumbilical veins",["Paraumbilical veins","para umbilical veins","paraumbilical vein"],"Their connections with systemic abdominal wall veins can form a collateral route."),
  // pelvis LV.1
  t("pelvis",1,"pelvis-ilium","Name the broad superior part of the hip bone with a palpable crest.","Ilium",["Ilium","iliac bone"],"The iliac crest forms the upper border of the ilium."),
  t("pelvis",1,"pelvis-ischial","Name the palpable weight-bearing prominence that supports you when sitting.","Ischial tuberosity",["Ischial tuberosity","tuberosity of the ischium","ischial tuberosities","sitting bone","sit bone"],"The ischial tuberosity is the large posteroinferior prominence of the hip bone."),
  t("pelvis",1,"pelvis-pubic-symphysis","Name the midline joint uniting the two pubic bones anteriorly.","Pubic symphysis",["Pubic symphysis","symphysis pubis"],"A fibrocartilaginous disc lies between the pubic surfaces."),
  t("pelvis",1,"pelvis-acetabulum","Name the cup-shaped socket for the head of the femur.","Acetabulum",["Acetabulum","acetabular socket"],"The ilium, ischium and pubis all contribute to the socket."),
  t("pelvis",1,"pelvis-coccyx","Name the small terminal bone immediately below the sacrum.","Coccyx",["Coccyx","tailbone","tail bone"],"The coccyx usually consists of several fused rudimentary vertebral segments."),
  t("pelvis",1,"pelvis-bladder","Name the hollow pelvic organ that stores urine.","Urinary bladder",["Urinary bladder","bladder"],"The bladder receives urine through the ureters and empties via the urethra."),
  t("pelvis",1,"pelvis-cervix","Name the lower part of the uterus projecting into the upper vagina.","Cervix",["Cervix","uterine cervix","cervix of the uterus"],"The cervical canal connects the uterine cavity to the vagina."),
  stationDiagram("pelvis",1,"pelvis-pelvis-tap","tap","Select the obturator foramen on the side marked by a leader line.","pelvisFront","The obturator foramen is the opening below the acetabulum, bounded by pubis and ischium.","obturator"),
  // pelvis LV.2
  t("pelvis",2,"pelvis-levator","Which paired muscle group forms most of the pelvic diaphragm?","Levator ani",["Levator ani","levator ani muscles"],"It comprises puborectalis, pubococcygeus and iliococcygeus."),
  t("pelvis",2,"pelvis-perineal-body","Name the central fibromuscular attachment between the anal and urogenital regions of the perineum.","Perineal body",["Perineal body","central tendon of perineum","central tendon of the perineum"],"Several perineal muscles attach to this body, helping support the pelvic floor."),
  t("pelvis",2,"pelvis-pudendal-roots","Give the three sacral roots contributing to the pudendal nerve.","S2 S3 S4",["S2 S3 S4","S2 to S4","S2 S4","S2 4","S2 through S4"],"The pudendal nerve is derived from the ventral rami of S2–S4."),
  t("pelvis",2,"pelvis-rectum","Name the part of the large bowel between sigmoid colon and the anal canal.","Rectum",["Rectum"],"The rectum follows the curve of the sacrum and terminates at the anorectal junction."),
  t("pelvis",2,"pelvis-prostate","Which gland surrounds the proximal male urethra immediately inferior to the bladder?","Prostate",["Prostate","prostate gland"],"The urethral segment traversing it is the prostatic urethra."),
  t("pelvis",2,"pelvis-trigone","What is the smooth triangular area between the two ureteric openings and the internal urethral opening called?","Trigone",["Trigone","vesical trigone","bladder trigone"],"The three openings define the corners of the trigone."),
  t("pelvis",2,"pelvis-ampulla","Name the expanded segment of the uterine tube where fertilisation usually occurs.","Ampulla",["Ampulla","tubal ampulla","ampulla of uterine tube","ampulla of the uterine tube"],"The ampulla lies between the infundibulum and isthmus."),
  t("pelvis",2,"pelvis-anal-sphincter","Which anal sphincter is composed of smooth muscle?","Internal anal sphincter",["Internal anal sphincter","internal sphincter","IAS"],"It is a thickening of the circular smooth muscle; the external sphincter is skeletal muscle."),
  // pelvis LV.3
  t("pelvis",3,"pelvis-uterine-artery","Near the cervix, does the uterine artery pass superior or inferior to the ureter?","Superior",["Superior","above","over","superior to the ureter","passes over the ureter"],"A standard mnemonic is water under the bridge, with urine in the ureter below the artery."),
  t("pelvis",3,"pelvis-ischial-spine","Which bony landmark does the pudendal nerve curve around between the greater and lesser sciatic foramina?","Ischial spine",["Ischial spine","spine of the ischium"],"The nerve passes close to the ischial spine and sacrospinous ligament."),
  t("pelvis",3,"pelvis-vesicouterine","Name the peritoneal pouch between the bladder and the uterus.","Vesicouterine pouch",["Vesicouterine pouch","vesico uterine pouch","uterovesical pouch","vesicouterine excavation"],"It results from peritoneum reflecting between the bladder and anterior uterus."),
  t("pelvis",3,"pelvis-cardinal","Which lateral cervical support ligament contains the uterine vessels?","Cardinal ligament",["Cardinal ligament","transverse cervical ligament","Mackenrodt's ligament","mackenrodt ligament","lateral cervical ligament"],"It supports the cervix and upper vagina, attaching towards the lateral pelvic wall."),
  t("pelvis",3,"pelvis-obturator-internus","Which muscle lines much of the lateral pelvic wall and exits the pelvis via the lesser sciatic foramen?","Obturator internus",["Obturator internus","obturator internus muscle","internal obturator"],"Its tendon turns through the lesser sciatic foramen to approach the femur."),
  t("pelvis",3,"pelvis-alcock","Name the fascial canal on the lateral wall of the ischioanal fossa that carries the pudendal nerve.","Pudendal canal",["Pudendal canal","Alcock's canal","alcock canal"],"The canal is formed by obturator fascia and also transmits the internal pudendal vessels."),
  t("pelvis",3,"pelvis-ejaculatory","Which duct joins the duct of the seminal vesicle to form the ejaculatory duct?","Ductus deferens",["Ductus deferens","vas deferens","ampulla of vas deferens","ampulla of the ductus deferens"],"The dilated terminal ductus deferens joins the seminal vesicle duct near the base of the prostate."),
  t("pelvis",3,"pelvis-rectal-blood","Which named artery, a continuation of the inferior mesenteric artery, supplies the upper rectum?","Superior rectal artery",["Superior rectal artery","superior haemorrhoidal artery","superior hemorrhoidal artery"],"It descends into the pelvis and contributes to rectal arterial supply."),
  // pelvis LV.4
  t("pelvis",4,"pelvis-pouch","In a standing patient with a uterus, free intraperitoneal fluid may collect between the posterior uterus and the rectum. Name the recess.","Rectouterine pouch",["Rectouterine pouch","recto uterine pouch","pouch of douglas","douglas pouch","posterior cul de sac"],"The rectouterine pouch is a dependent peritoneal recess posterior to the uterus."),
  t("pelvis",4,"pelvis-pelvic-pain","A painful tear lies in the anal canal just below the pectinate line. Which named nerve branches carry somatic sensation here?","Inferior rectal nerves",["Inferior rectal nerves","inferior rectal nerve","inferior anal nerves","inferior rectal branches of pudendal nerve"],"These branches of the pudendal nerve carry sensation from the lower anal canal."),
  t("pelvis",4,"pelvis-puborectalis","A pelvic floor model shows a sling that maintains the anorectal angle. Name the muscle that forms it.","Puborectalis",["Puborectalis","puborectalis muscle"],"It wraps around the anorectal junction and contributes to continence."),
  t("pelvis",4,"pelvis-urethral-injury","A pelvic fracture avulses the urethral segment between the prostate and the bulb. Name the segment passing through the external sphincter.","Membranous urethra",["Membranous urethra","intermediate urethra","membranous part","intermediate part of the urethra"],"This short segment passes through the external urethral sphincter and perineal membrane."),
  t("pelvis",4,"pelvis-parasympathetic","Pelvic surgery injures parasympathetic fibres from S2–S4 that travel towards the inferior hypogastric plexus. Name these nerves.","Pelvic splanchnic nerves",["Pelvic splanchnic nerves","pelvic splanchnics","pelvic splanchnic nerve","nervi erigentes"],"Pelvic splanchnic nerves carry sacral parasympathetic fibres, including those involved in bladder emptying."),
  t("pelvis",4,"pelvis-prostate-exam","Which prostate surface is palpable through the anterior rectal wall?","Posterior surface",["Posterior surface","posterior","posterior aspect","posterior surface of the prostate"],"The rectum lies posterior to the prostate, putting this surface closest to its anterior wall."),
  t("pelvis",4,"pelvis-perineal-artery","A vessel is traced through the perineum alongside the pudendal nerve. Which internal iliac branch is it?","Internal pudendal artery",["Internal pudendal artery","internal pudendal"],"It leaves the pelvis and enters the perineal region with the nerve."),
  t("pelvis",4,"pelvis-ovarian-vessels","In an adnexal model, name the peritoneal fold running from the ovary towards the lateral pelvic wall that carries the ovarian vessels.","Suspensory ligament of the ovary",["Suspensory ligament of the ovary","suspensory ligament of ovary","infundibulopelvic ligament","IP ligament"],"This fold conveys the ovarian vessels and is distinct from the ovarian ligament to the uterus."),
);


// ---------------------------------------------------------------------------
// Correction diagrams for text stations, and two new station formats.
// CORRECTION_DIAGRAMS are original schematics. A region entry is {id,name,lx,ly}
// where lx,ly place the callout text. CORRECTIONS maps a question ID to a diagram
// and the region IDs to highlight. Questions with no entry are listed by coverage.cjs.
// ---------------------------------------------------------------------------
const CORRECTION_DIAGRAMS = {
  heartSchematic: {
    title: 'Heart schematic · coronal section',
    alt: 'Simplified coronal section of the heart, patient’s right on the left of the picture. Two atria sit above two ventricles, divided by a midline septum. The superior vena cava enters the upper right atrium, the pulmonary trunk leaves the right ventricle, and the aorta leaves the left ventricle. The apex points down and to the patient’s left.',
    art: `
      <text x="14" y="22">Patient’s right</text><text x="316" y="22">Patient’s left</text>
      <g stroke-width="3" stroke-linejoin="round">
        <path data-region="ra" class="filled-region" d="M84 128Q84 112 100 112H172V170H100Q84 170 84 150Z" fill="#c6d8e3" stroke="#425163"/>
        <path data-region="la" class="filled-region" d="M276 112H328Q344 112 344 128V154Q344 170 328 170H276Z" fill="#f0c3b8" stroke="#8b4a4f"/>
        <path d="M344 132h28v18h-28z" fill="#f0c3b8" stroke="#8b4a4f"/>
        <path data-region="rv" class="filled-region" d="M84 182H196V252Q140 262 100 240Q84 222 84 182Z" fill="#a9c3d3" stroke="#425163"/>
        <path data-region="lv" class="filled-region" d="M226 182H340Q350 226 318 262Q256 254 226 238Z" fill="#e79a91" stroke="#8b4a4f"/>
        <path d="M196 112h30v70h-30z" fill="#d8b9b0" stroke="#6b4a4a"/>
        <path data-region="septum" class="filled-region" d="M196 182h30v56q-15 8-30 14z" fill="#d8b9b0" stroke="#6b4a4a"/>
        <path data-region="tricuspid" class="filled-region" d="M112 170h52l-6 12h-40z" fill="#ffe08a" stroke="#6b5a1f"/>
        <path data-region="mitral" class="filled-region" d="M264 170h52l-6 12h-40z" fill="#ffe08a" stroke="#6b5a1f"/>
        <path data-region="svc" class="filled-region" d="M100 68h28v44h-28z" fill="#9abbcd" stroke="#425163"/>
        <path data-region="pulmonary-trunk" class="filled-region" d="M174 182V84Q174 68 185 68T196 84V182z" fill="#b5cdd9" stroke="#425163"/>
        <path d="M247 182V104Q247 84 268 84Q290 84 290 100" fill="none" stroke="#7a3b3f" stroke-width="28"/>
        <path d="M247 182V104Q247 84 268 84Q290 84 290 100" fill="none" stroke="#e29a8f" stroke-width="21"/>
      </g>
    `,
    regions: [
      { id: 'svc', name: 'Superior vena cava', lx: 14, ly: 56 },
      { id: 'ra', name: 'Right atrium', lx: 92, ly: 146 },
      { id: 'rv', name: 'Right ventricle', lx: 92, ly: 224 },
      { id: 'la', name: 'Left atrium', lx: 288, ly: 146 },
      { id: 'lv', name: 'Left ventricle', lx: 236, ly: 216 },
      { id: 'tricuspid', name: 'Tricuspid valve', lx: 86, ly: 204 },
      { id: 'mitral', name: 'Mitral valve', lx: 248, ly: 204 },
      { id: 'pulmonary-trunk', name: 'Pulmonary trunk', lx: 150, ly: 56 },
      { id: 'septum', name: 'Interventricular septum', lx: 70, ly: 264 }
    ]
  },
  // Dedicated SVC view. Keep the shared heart schematic for its other stations.
  venaCava: {
    title: 'Systemic venous return · anterior cutaway',
    alt: 'Anterior cutaway of the right atrium, on the patient’s right. The superior vena cava brings blood from the upper body through a separate opening at the top. The inferior vena cava brings blood from the lower body through a posteroinferior opening shown from below. The coronary sinus and other chambers are not shown.',
    inlineLabels: true,
    art: `
      <g class="study-art">
        <text class="study-note" x="15" y="23">PATIENT RIGHT</text>
        <text class="study-note" x="405" y="23" text-anchor="end">ANTERIOR VIEW</text>
        <path d="M100 84C72 95 66 120 75 150Q85 181 116 193L114 245H154L155 203C196 201 228 172 236 138C246 94 190 67 146 77V35H100Z"
          fill="#c8dae5"/>
        <path data-region="svc" class="filled-region cava-region" d="M100 35H146V77Q129 93 100 84Z"
          fill="#9abbcd"/>
        <path d="M114 245L116 193Q134 183 155 203L154 245Z" fill="#9abbcd"/>
        <path d="M100 84C72 95 66 120 75 150Q85 181 116 193L114 245H154L155 203C196 201 228 172 236 138C246 94 190 67 146 77V35H100Z"
          fill="none" stroke="#32465f" stroke-width="3.5" stroke-linejoin="round"/>
        <path class="study-leader" d="M146 57H186M237 137H258M155 227H183"/>
        <path d="M123 48V109m-7-8 7 8 7-8M134 234V174m-7 8 7-8 7 8" fill="none" stroke="#263c54" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="195" y="61">Superior vena cava</text>
        <text class="study-detail" x="195" y="83">From head + arms</text>
        <text x="266" y="144">Right atrium</text>
        <text x="191" y="229">Inferior vena cava</text>
        <text class="study-detail" x="191" y="251">From lower body</text>
      </g>
    `,
    regions: [{ id: 'svc', name: 'Superior vena cava', lx: 195, ly: 61 }]
  },
  rightLungLateral: {
    title: 'Right lung · lateral surface',
    alt: 'Right lateral lung, with posterior to the left and anterior to the right. The horizontal fissure runs from the oblique fissure to the anterior edge, separating the superior and middle lobes. The oblique fissure separates both from the inferior lobe.',
    inlineLabels: true,
    art: `
      <g class="study-art" stroke-linejoin="round">
        <text class="study-note" x="18" y="23">POSTERIOR</text>
        <text class="study-note" x="402" y="23" text-anchor="end">ANTERIOR</text>
        <path data-region="superior" d="M80 82C105 44 142 32 174 43C223 59 255 91 294 117Q303 123 311 133H183Q135 112 80 82Z"
          fill="#f2ccbf" stroke="#66434b" stroke-width="3"/>
        <path data-region="middle" d="M183 133H311C332 156 344 193 339 225Q308 211 283 218Q236 160 183 133Z"
          fill="#f7e3b6" stroke="#66434b" stroke-width="3"/>
        <path data-region="inferior" d="M80 82Q135 112 183 133Q236 160 283 218Q243 230 206 249C162 265 96 242 76 207C57 174 59 123 80 82Z"
          fill="#d1dce9" stroke="#66434b" stroke-width="3"/>
        <path data-region="horizontal" d="M183 133H311" fill="none" stroke="#66434b" stroke-width="5" stroke-linecap="round"/>
        <path class="study-leader" d="M305 133H354V84"/>
        <text x="147" y="96">Superior</text>
        <text x="257" y="172">Middle</text>
        <text x="107" y="191">Inferior</text>
        <text class="study-detail" x="397" y="55" text-anchor="end">Horizontal</text>
        <text class="study-detail" x="397" y="75" text-anchor="end">fissure</text>
        <path class="study-leader" d="M256 193L287 236H314"/>
        <text class="study-detail" x="402" y="256" text-anchor="end">Oblique fissure</text>
      </g>
    `,
    regions: [
      { id: 'superior', name: 'Superior lobe', lx: 147, ly: 96 },
      { id: 'middle', name: 'Middle lobe', lx: 257, ly: 172 },
      { id: 'inferior', name: 'Inferior lobe', lx: 107, ly: 191 },
      { id: 'horizontal', name: 'Horizontal fissure', lx: 258, ly: 55 }
    ]
  },
  leftLungLingula: {
    title: 'Left lung · lateral surface',
    alt: 'Left lateral lung, with anterior to the left and posterior to the right. The highlighted superior lobe includes the tongue-like lingula, which projects from its anterior edge just below the cardiac notch. An oblique fissure separates the superior and inferior lobes.',
    inlineLabels: true,
    art: `
      <g class="study-art" stroke-linejoin="round">
        <text class="study-note" x="18" y="23">ANTERIOR</text>
        <text class="study-note" x="402" y="23" text-anchor="end">POSTERIOR</text>
        <path d="M306 80C339 111 352 165 340 207Q323 251 254 248Q194 246 147 220Q216 166 306 80Z"
          fill="#d1dce9" stroke="#66434b" stroke-width="3.5"/>
        <path data-region="superior" class="filled-region" d="M306 80Q216 166 147 220C132 217 125 213 114 214Q141 199 143 182Q147 161 107 160Q101 159 105 148Q129 94 158 62C192 24 269 47 306 80Z"
          fill="#f2ccbf" stroke="#66434b" stroke-width="3.5"/>
        <path class="study-leader" d="M102 175L132 190M97 119L125 162M329 75H313L273 110"/>
        <circle cx="132" cy="190" r="3.5" fill="#32465f"/>
        <text x="158" y="91">Left superior</text>
        <text x="158" y="113">lobe</text>
        <text x="194" y="210">Inferior lobe</text>
        <text class="study-detail" x="18" y="105">Cardiac</text>
        <text class="study-detail" x="18" y="125">notch</text>
        <text x="18" y="180">Lingula</text>
        <text class="study-detail" x="400" y="52" text-anchor="end">Oblique</text>
        <text class="study-detail" x="400" y="72" text-anchor="end">fissure</text>
      </g>
    `,
    regions: [{ id: 'superior', name: 'Left superior lobe', lx: 158, ly: 91 }]
  },
  pleuralFissure: {
    title: 'Pleura · section through a lung fissure',
    alt: 'Magnified section. Visceral pleura coats the surface of both lobes and lines both faces of the fissure between them. Parietal pleura lines the chest wall and does not turn into the fissure. The pleural space is exaggerated.',
    inlineLabels: true,
    art: `
      <g class="study-art">
        <path d="M20 54Q50 43 74 57Q101 91 96 148Q98 187 78 218Q55 232 20 219Z" fill="#eadbc5" stroke="#8b736b" stroke-width="2"/>
        <path d="M74 57Q101 91 96 148Q98 187 78 218" fill="none" stroke="#654c6d" stroke-width="5"/>
        <path d="M329 61Q225 34 162 62Q126 82 123 109Q173 115 256 137Q223 142 127 137Q130 191 176 212Q227 237 332 200Z" fill="#f2ccbf"/>
        <path data-region="visceral" d="M329 61Q225 34 162 62Q126 82 123 109Q173 115 256 137Q223 142 127 137Q130 191 176 212Q227 237 332 200"
          fill="none" stroke="#567e6b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="study-leader" d="M109 237L96 190M302 245L285 215M312 130H276L255 137"/>
        <text class="study-note" x="20" y="24">PLEURAL SPACE ENLARGED</text>
        <text x="20" y="248">Parietal pleura</text>
        <text x="296" y="250" text-anchor="middle">Visceral pleura</text>
        <text x="203" y="93">Upper lobe</text>
        <text x="203" y="182">Lower lobe</text>
        <text class="study-detail" x="318" y="135">Fissure</text>
      </g>
    `,
    regions: [{ id: 'visceral', name: 'Visceral pleura', lx: 222, ly: 250 }]
  },
  papillarySection: {
    title: 'Left ventricle · mitral apparatus in systole',
    alt: 'Schematic section of the left ventricle in systole. Two papillary muscles project from the ventricular walls. Each pulls on the chordae tendineae attached to the closed mitral leaflets, helping prevent prolapse into the atrium.',
    inlineLabels: true,
    art: `
      <g class="study-art" stroke-linecap="round" stroke-linejoin="round">
        <text class="study-note" x="18" y="23">LEFT VENTRICLE · SYSTOLE</text>
        <path d="M105 90Q98 143 117 186Q138 230 195 237Q264 233 286 183Q302 146 289 90H267Q276 135 260 173Q241 209 192 214Q148 208 138 171Q121 137 131 90Z"
          fill="#edb7a9" stroke="#784a4d" stroke-width="3.5"/>
        <path d="M127 90Q162 111 197 103Q239 111 271 90" fill="none" stroke="#69405b" stroke-width="6"/>
        <path d="M139 98L153 154M171 106L153 154L220 106M255 98L239 152M225 106L239 152L174 106" fill="none" stroke="#55465b" stroke-width="2"/>
        <path data-region="papillary" class="filled-region" d="M133 162Q145 156 153 154Q157 174 156 200Q142 191 133 162ZM260 165Q253 156 239 152Q234 175 237 201Q251 190 260 165Z"
          fill="#edb7a9" stroke="#784a4d" stroke-width="3.5"/>
        <path class="study-leader" d="M274 85L302 73M250 120L286 123H298M146 181L74 219V234M243 179L269 219H74"/>
        <text x="401" y="76" text-anchor="end">Mitral valve</text>
        <text class="study-detail" x="407" y="121" text-anchor="end">Chordae</text>
        <text class="study-detail" x="407" y="141" text-anchor="end">tendineae</text>
        <text x="30" y="255">Papillary muscles</text>
      </g>
    `,
    regions: [{ id: 'papillary', name: 'Papillary muscles', lx: 30, ly: 255 }]
  },
  pericardiumLayers: {
    title: 'Pericardial sac · simplified section',
    alt: 'Concentric schematic. The heart muscle sits at the centre, wrapped by a thin inner serous layer, a narrow fluid-filled space, then the outer pericardial sac made of a tough fibrous layer lined by serous membrane.',
    art: `
      <path data-region="pericardium" class="filled-region" d="M210 28c92 0 150 52 150 108s-58 112-150 112S60 192 60 136 118 28 210 28z" fill="#e9dcc2" stroke="#6b5a3a" stroke-width="5"/>
      <path d="M210 48c78 0 128 44 128 88s-50 92-128 92-128-48-128-92 50-88 128-88z" fill="#f7f1e2" stroke="#9a8a68" stroke-width="2.5" stroke-dasharray="7 5"/>
      <path d="M210 66c64 0 108 36 108 70s-44 74-108 74-108-40-108-74 44-70 108-70z" fill="#ebac9f" stroke="#613c46" stroke-width="3.5"/>
      <path d="M210 98c36 0 62 18 62 38s-26 40-62 40-62-20-62-40 26-38 62-38z" fill="#dd9089" stroke="#784553" stroke-width="2.5"/>
    `,
    regions: [{ id: 'pericardium', name: 'Pericardium (fibrous and serous sac)', lx: 114, ly: 262 }]
  },
  aorticArch: {
    title: 'Aortic arch · anterior view',
    alt: 'Schematic of the aortic arch. The ascending aorta rises on the left of the picture, arches over to the patient’s left and descends on the right. Three branches leave the top of the arch, in order from the patient’s right to left: the brachiocephalic trunk, the left common carotid artery and the left subclavian artery.',
    art: `
      <text x="14" y="22">Patient’s right</text><text x="316" y="22">Patient’s left</text>
      <path d="M170 262V150Q170 92 232 92T294 150V262" fill="none" stroke="#7a3b3f" stroke-width="42" stroke-linejoin="round"/>
      <path d="M170 262V150Q170 92 232 92T294 150V262" fill="none" stroke="#e29a8f" stroke-width="34" stroke-linejoin="round"/>
      <path data-region="brachiocephalic" class="filled-region" d="M174 96V56q0-14 12-14t12 14v40z" fill="#e29a8f" stroke="#7a3b3f" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M220 76V42q0-14 12-14t12 14v34z" fill="#e29a8f" stroke="#7a3b3f" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M266 90V64q0-14 12-14t12 14v26z" fill="#e29a8f" stroke="#7a3b3f" stroke-width="3.5" stroke-linejoin="round"/>
      <text x="252" y="40" font-size="11">Left common carotid</text>
      <text x="296" y="62" font-size="11">Left subclavian</text>
    `,
    regions: [{ id: 'brachiocephalic', name: 'Brachiocephalic trunk', lx: 14, ly: 70 }]
  }
};
const CORRECTIONS = {
  'cardio-la': { diagram: 'heartSchematic', highlight: ['la'] },
  'cardio-tricuspid': { diagram: 'heartSchematic', highlight: ['tricuspid'] },
  'cardio-pulmonary-trunk': { diagram: 'heartSchematic', highlight: ['pulmonary-trunk'] },
  'cardio-apex': { diagram: 'heartSchematic', highlight: ['lv'] },
  'cardio-svc': { diagram: 'venaCava', highlight: ['svc'] },
  'cardio-pericardium': { diagram: 'pericardiumLayers', highlight: ['pericardium'] },
  'cardio-first-arch': { diagram: 'aorticArch', highlight: ['brachiocephalic'] },
  'thorax-right-lobes': { diagram: 'rightLungLateral', highlight: ['superior', 'middle', 'inferior'] },
  'thorax-lingula': { diagram: 'leftLungLingula', highlight: ['superior'] },
  'thorax-fissure': { diagram: 'rightLungLateral', highlight: ['horizontal'] },
  'thorax-visceral-pleura': { diagram: 'pleuralFissure', highlight: ['visceral'] },
  'thorax-papillary': { diagram: 'papillarySection', highlight: ['papillary'] },
  'thorax-mitral': { diagram: 'heartSchematic', highlight: ['mitral'] },
  'thorax-interventricular': { diagram: 'heartSchematic', highlight: ['septum'] }
};

// New formats. Both let the learner change their mind until Submit.
// region: tap an SVG shape (or Tab to it and press Enter/Space). reorder: drag, or Move up/down.
QUESTIONS.push(
  { id: 'thorax-chamber-region', area: 'thorax', level: 1, type: 'region',
    text: 'On the heart schematic, select the chamber that pumps blood into the pulmonary trunk.',
    answer: 'Right ventricle', diagram: 'heartSchematic',
    regions: [{ id: 'ra', name: 'Right atrium' }, { id: 'rv', name: 'Right ventricle' }, { id: 'la', name: 'Left atrium' }, { id: 'lv', name: 'Left ventricle' }],
    correctRegion: 'rv',
    explanation: 'The right ventricle ejects blood through the pulmonary valve into the pulmonary trunk. The left ventricle supplies the aorta.' },
  { id: 'thorax-right-heart-flow', area: 'thorax', level: 2, type: 'reorder',
    text: 'Order these four blood-flow milestones from the superior vena cava (SVC) towards the lungs. Some structures are omitted.',
    answer: 'SVC → Right atrium → Right ventricle → Pulmonary trunk (selected milestones)',
    items: [{ id: 'rv', name: 'Right ventricle' }, { id: 'svc', name: 'SVC' },
      { id: 'ra', name: 'Right atrium' }, { id: 'pt', name: 'Pulmonary trunk' }],
    correctOrder: ['svc', 'ra', 'rv', 'pt'],
    via: { rv: 'Tricuspid valve', pt: 'Pulmonary valve' },
    explanation: 'Blood enters the right atrium from the SVC, passes through the tricuspid valve into the right ventricle, then passes through the pulmonary valve into the pulmonary trunk.' }
);

if (typeof module !== 'undefined') module.exports = { AREAS, LEVEL_TITLES, QUESTIONS, DIAGRAMS, CORRECTION_DIAGRAMS, CORRECTIONS };
