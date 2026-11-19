const svg = (body) => `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="240" cy="326" rx="181" ry="17" fill="#292446" opacity=".13"/>${body}</svg>`;
const sparkle = (x, y, color = '#fff') => `<path class="success-spark" d="M${x} ${y-17} L${x+6} ${y-5} L${x+20} ${y} L${x+6} ${y+5} L${x} ${y+17} L${x-6} ${y+5} L${x-20} ${y} L${x-6} ${y-5} Z" fill="${color}" stroke="#282344" stroke-width="3"/>`;

// Each static, original SVG has a different cartoon staging. CSS supplies motion.
const SCENES = {
  triceps: svg(`
    <path d="M30 319 H452" stroke="#282344" stroke-width="5" stroke-linecap="round"/>
    <g class="car-lift">
      <rect x="73" y="108" width="329" height="90" rx="19" fill="#ff8a9a" stroke="#282344" stroke-width="7"/>
      <path d="M150 108 L192 61 H295 L340 108Z" fill="#f8f8fa" stroke="#282344" stroke-width="7"/>
      <path d="M200 68 L173 106 M293 67 L321 107" stroke="#282344" stroke-width="5"/>
      <circle cx="133" cy="195" r="33" fill="#292344"/><circle cx="133" cy="195" r="17" fill="#fff7e8"/>
      <circle cx="345" cy="195" r="33" fill="#292344"/><circle cx="345" cy="195" r="17" fill="#fff7e8"/>
      <rect x="80" y="140" width="35" height="10" rx="5" fill="#ffe99b"/><rect x="363" y="140" width="32" height="10" rx="5" fill="#ffe99b"/>
    </g>
    <path d="M169 236 L136 207 L133 181 M307 236 L332 207 L338 181" stroke="#282344" stroke-width="18" stroke-linecap="round" fill="none"/>
    <path d="M171 236 L139 211 L134 183 M303 236 L333 211 L339 182" stroke="#f5be95" stroke-width="12" stroke-linecap="round" fill="none"/>
    <rect x="182" y="229" width="114" height="78" rx="29" fill="#ffca64" stroke="#282344" stroke-width="6"/>
    <rect x="190" y="226" width="98" height="25" rx="10" fill="#7f67d9" stroke="#282344" stroke-width="5"/>
    <circle cx="239" cy="179" r="53" fill="#f5be95" stroke="#282344" stroke-width="7"/>
    <path d="M191 161 Q184 121 232 119 Q279 118 288 162" fill="#514565" stroke="#282344" stroke-width="6"/>
    <rect x="196" y="125" width="85" height="20" rx="7" fill="#d6f26e" stroke="#282344" stroke-width="5"/>
    <ellipse cx="220" cy="183" rx="6" ry="9" fill="#282344"/><ellipse cx="256" cy="183" rx="6" ry="9" fill="#282344"/>
    <path d="M224 212 Q238 199 254 212" stroke="#282344" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path class="sweat" d="M288 181 Q310 204 290 212 Q276 203 288 181Z" fill="#7cdded"/>
    <path d="M207 303 L195 322 M270 303 L282 322" stroke="#282344" stroke-width="13" stroke-linecap="round"/>
    ${sparkle(93, 77, '#d5f37c')}${sparkle(390, 64, '#fff')}
  `),
  olecranon: svg(`
    <rect x="296" y="161" width="160" height="30" rx="7" fill="#ffbd80" stroke="#282344" stroke-width="6"/>
    <path d="M322 191 L309 321 M428 191 L440 321" stroke="#282344" stroke-width="10" stroke-linecap="round"/>
    <path d="M90 322 H458" stroke="#282344" stroke-width="5"/>
    <g class="wobble">
      <ellipse cx="191" cy="180" rx="85" ry="106" fill="#7ed8da" stroke="#282344" stroke-width="8"/>
      <path d="M153 106 Q193 83 229 104" fill="none" stroke="#dcfffa" stroke-width="11" stroke-linecap="round"/>
      <circle cx="168" cy="162" r="9" fill="#282344"/><circle cx="211" cy="162" r="9" fill="#282344"/>
      <ellipse cx="189" cy="196" rx="13" ry="16" fill="#282344"/><ellipse cx="188" cy="193" rx="6" ry="4" fill="white"/>
      <ellipse cx="137" cy="197" rx="18" ry="10" fill="#ff9bb1"/><ellipse cx="245" cy="197" rx="18" ry="10" fill="#ff9bb1"/>
    </g>
    <path d="M124 231 L81 264 L99 289 M258 230 L295 202 L330 202" fill="none" stroke="#282344" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M124 231 L81 264 L99 289 M258 230 L295 202 L330 202" fill="none" stroke="#7ed8da" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="296" cy="202" r="9" fill="#ff8c9e" stroke="#282344" stroke-width="4"/>
    <path d="M158 273 L150 307 M218 273 L228 307" stroke="#282344" stroke-width="18" stroke-linecap="round"/>
    <path d="M137 312 H165 M218 312 H246" stroke="#282344" stroke-width="17" stroke-linecap="round"/>
    <path class="blink-star" d="M302 126 L310 144 L329 150 L310 158 L302 178 L294 158 L275 150 L294 144Z" fill="#fff171" stroke="#282344" stroke-width="4"/>
    <text x="333" y="111" font-size="23" font-weight="900" fill="#282344" transform="rotate(9 333 111)">BONK!</text>
    ${sparkle(81, 116, '#fff')}
  `),
  fibular: svg(`
    <path d="M42 320 H440" stroke="#282344" stroke-width="6"/>
    <path d="M43 131 Q111 80 167 132" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="12 14"/>
    <g class="floaty"><rect x="67" y="51" width="160" height="60" rx="15" fill="#fff9e4" stroke="#282344" stroke-width="5"/><text x="90" y="89" fill="#282344" font-size="22" font-weight="900">FOOT DROP?!</text></g>
    <path d="M228 180 Q190 213 206 264 L200 298" fill="none" stroke="#282344" stroke-width="27" stroke-linecap="round"/>
    <path d="M228 180 Q190 213 206 264 L200 298" fill="none" stroke="#ebcda3" stroke-width="18" stroke-linecap="round"/>
    <path d="M267 188 Q310 236 297 273 L310 297" fill="none" stroke="#282344" stroke-width="27" stroke-linecap="round"/>
    <path d="M267 188 Q310 236 297 273 L310 297" fill="none" stroke="#ebcda3" stroke-width="18" stroke-linecap="round"/>
    <path d="M169 285 Q194 279 214 292 L233 314 Q235 332 217 334 L167 331 Q147 318 169 285Z" fill="#7a65d7" stroke="#282344" stroke-width="6"/>
    <path class="wobble" d="M285 289 Q317 280 333 298 L345 329 Q347 339 330 339 L286 337 Q271 325 285 289Z" fill="#7a65d7" stroke="#282344" stroke-width="6"/>
    <rect x="172" y="126" width="124" height="88" rx="37" fill="#f9f3dc" stroke="#282344" stroke-width="7"/>
    <circle cx="237" cy="89" r="54" fill="#f0d1ac" stroke="#282344" stroke-width="7"/>
    <path d="M182 87 Q185 18 243 27 Q288 28 294 90 L278 77 L199 81Z" fill="#292344" stroke="#292344" stroke-width="5"/>
    <path d="M197 38 L284 48 L289 76 L196 69Z" fill="#f16f8e" stroke="#282344" stroke-width="5"/>
    <circle cx="213" cy="94" r="7" fill="#282344"/><circle cx="256" cy="94" r="7" fill="#282344"/>
    <path d="M221 120 Q238 110 252 121" fill="none" stroke="#282344" stroke-width="5" stroke-linecap="round"/>
    <path d="M179 153 L142 196 L118 181 M296 149 L339 192 L357 168" fill="none" stroke="#282344" stroke-width="19" stroke-linecap="round"/>
    <path d="M179 153 L142 196 L118 181 M296 149 L339 192 L357 168" fill="none" stroke="#f0d1ac" stroke-width="12" stroke-linecap="round"/>
    <path d="M348 152 L368 170 L350 188 L331 169Z" fill="#ffd96c" stroke="#282344" stroke-width="4"/>
    ${sparkle(381, 105, '#fff')}
  `),
  laryngeal: svg(`
    <path d="M35 320 H448" stroke="#282344" stroke-width="5"/>
    <path d="M38 23 L70 110 L106 38 M372 38 L409 110 L445 25" fill="none" stroke="#fff2a8" stroke-width="18" opacity=".75"/>
    <path d="M49 36 H428" stroke="#282344" stroke-width="9"/>
    <path d="M66 36 L90 106 L104 35 M370 35 L390 100 L412 36" fill="none" stroke="#282344" stroke-width="4"/>
    <circle cx="226" cy="165" r="67" fill="#8dd8ff" stroke="#282344" stroke-width="8"/>
    <path d="M192 121 H262 Q271 124 270 137 L266 146 H188 L184 132Z" fill="#ff84a3" stroke="#282344" stroke-width="5"/>
    <rect x="183" y="82" width="84" height="45" rx="12" fill="#b2f15c" stroke="#282344" stroke-width="6"/>
    <rect x="196" y="99" width="60" height="16" rx="7" fill="#282344"/>
    <circle cx="201" cy="157" r="7" fill="#282344"/><circle cx="248" cy="157" r="7" fill="#282344"/>
    <path d="M201 191 Q229 182 253 194" fill="none" stroke="#282344" stroke-width="6" stroke-linecap="round"/>
    <rect x="179" y="235" width="97" height="75" rx="19" fill="#aa9bf5" stroke="#282344" stroke-width="7"/>
    <path d="M187 248 L159 279 M274 247 L310 226" fill="none" stroke="#282344" stroke-width="19" stroke-linecap="round"/>
    <path d="M187 248 L159 279 M274 247 L310 226" fill="none" stroke="#8dd8ff" stroke-width="12" stroke-linecap="round"/>
    <path d="M205 309 L198 324 M251 309 L255 324" stroke="#282344" stroke-width="12" stroke-linecap="round"/>
    <rect x="329" y="188" width="24" height="40" rx="12" fill="#fef4d8" stroke="#282344" stroke-width="5"/>
    <path d="M341 226 L341 315 M315 315 H365" stroke="#282344" stroke-width="8" stroke-linecap="round"/>
    <path class="sing-note" d="M305 90 V55 L331 49 V85 M305 89 Q285 82 287 98 Q303 109 305 89 M331 85 Q312 78 314 94 Q329 106 331 85" fill="#f8709a" stroke="#282344" stroke-width="4"/>
    <path class="sing-note" d="M107 169 V133 L130 129 V165 M107 166 Q90 160 91 177 Q107 187 107 166 M130 165 Q112 159 114 176 Q129 185 130 165" fill="#f8709a" stroke="#282344" stroke-width="4" style="animation-delay:.5s"/>
    ${sparkle(103, 86, '#ffe57b')}${sparkle(372, 120, '#ffe57b')}
  `),
  hepatorenal: svg(`
    <rect x="68" y="53" width="347" height="262" rx="20" fill="#fffdf5" stroke="#282344" stroke-width="7"/>
    <rect x="89" y="78" width="305" height="210" rx="13" fill="#2f3559" stroke="#282344" stroke-width="5"/>
    <path d="M116 102 Q162 87 221 118 Q278 144 345 111 Q357 176 314 195 Q262 220 183 177 Q143 172 118 147Z" fill="#d4a4ff" stroke="#f2deff" stroke-width="6"/>
    <path d="M216 236 Q197 198 245 197 Q299 193 320 224 Q328 261 298 276 Q243 289 216 236Z" fill="#ffbb93" stroke="#ffd9c7" stroke-width="6"/>
    <path class="liquid" d="M184 195 Q206 187 219 198 Q242 187 261 194 Q238 211 220 213 Q199 215 184 195Z" fill="#75e5fc" stroke="#fff" stroke-width="4"/>
    <path d="M122 160 Q153 183 189 179 M253 236 Q274 224 305 238" fill="none" stroke="#fff" stroke-width="4" opacity=".65"/>
    <text x="122" y="125" font-size="17" font-weight="900" fill="#282344">LIVER</text>
    <text x="239" y="263" font-size="14" font-weight="900" fill="#282344">RIGHT KIDNEY</text>
    <rect x="180" y="297" width="123" height="20" rx="10" fill="#282344"/>
    <path d="M235 317 V332" stroke="#282344" stroke-width="8"/>
    <path class="floaty" d="M368 10 Q405 -7 430 32 Q444 60 420 75 Q377 81 365 48 Q351 25 368 10Z" fill="#8ce6ec" stroke="#282344" stroke-width="5"/>
    <circle cx="386" cy="30" r="4" fill="#282344"/><circle cx="411" cy="32" r="4" fill="#282344"/>
    <path d="M391 48 Q404 58 416 47" fill="none" stroke="#282344" stroke-width="4"/>
    ${sparkle(116, 56, '#fff')}
  `),
  medulla: svg(`
    <path d="M45 321 H438" stroke="#282344" stroke-width="5"/>
    <g class="ship-rock">
      <path d="M84 245 H394 L351 308 H134Z" fill="#ffad76" stroke="#282344" stroke-width="8" stroke-linejoin="round"/>
      <path d="M128 245 L146 204 H332 L357 245Z" fill="#fff7e7" stroke="#282344" stroke-width="7"/>
      <path d="M235 207 V68" stroke="#282344" stroke-width="10"/>
      <path d="M240 80 L349 164 L239 164Z" fill="#fb749f" stroke="#282344" stroke-width="6"/>
      <path d="M227 87 L131 177 L227 177Z" fill="#e0cf82" stroke="#282344" stroke-width="6"/>
      <rect x="191" y="182" width="92" height="69" rx="24" fill="#9e83e9" stroke="#282344" stroke-width="6"/>
      <path d="M205 219 L175 232 M279 218 L309 234" stroke="#282344" stroke-width="17" stroke-linecap="round"/>
      <circle cx="235" cy="155" r="48" fill="#a5f2dc" stroke="#282344" stroke-width="7"/>
      <path d="M191 143 Q206 114 234 108 Q259 109 280 141" fill="none" stroke="#282344" stroke-width="7"/>
      <path d="M200 118 H274 L290 134 H184Z" fill="#f9d663" stroke="#282344" stroke-width="5"/>
      <circle cx="220" cy="157" r="6" fill="#282344"/><circle cx="251" cy="157" r="6" fill="#282344"/>
      <path d="M225 180 Q239 167 249 179" fill="none" stroke="#282344" stroke-width="4"/>
      <path d="M228 251 L219 272 M258 251 L271 272" stroke="#282344" stroke-width="10" stroke-linecap="round"/>
    </g>
    <path d="M68 281 Q92 265 114 282 Q140 292 165 282 M314 284 Q350 267 380 284 Q408 294 432 282" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
    <path class="blink-star" d="M81 115 L101 94 L112 120 L98 133 L119 148 L82 164 L93 140 L66 136Z" fill="#fff06d" stroke="#282344" stroke-width="5"/>
    <path class="blink-star" d="M375 93 L391 72 L401 94 L394 110 L408 124 L378 135 L384 114 L358 112Z" fill="#fff06d" stroke="#282344" stroke-width="5"/>
    <text x="334" y="59" font-size="20" font-weight="900" fill="#282344" transform="rotate(9 334 59)">SOS!</text>
    ${sparkle(120, 56, '#fff')}${sparkle(425, 203, '#d2f17e')}
  `)
};

// Dr Caliper is an original field examiner. Decorative motion stays off the anatomy art.
const EXAMINER = `<svg viewBox="0 0 260 215" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="123" cy="196" rx="86" ry="10" fill="#201a3c" opacity=".15"/>
  <path d="M65 173Q70 143 94 141h67q25 2 31 29l5 19H60z" fill="#fffaf1" stroke="#201a3c" stroke-width="5"/>
  <path d="m100 144 26 41 26-41m-25 11v34" fill="none" stroke="#201a3c" stroke-width="4"/>
  <path d="M65 88q0-52 59-54 64 0 69 53 9 47-32 62-39 14-69-6-29-18-27-55" fill="#ffb680" stroke="#201a3c" stroke-width="5"/>
  <path d="M61 75q-6-26 16-37 7-25 36-16 22-18 41 1 31-5 38 22 19 10 11 28l-30 5-12-24q-41 22-68 10L79 82z" fill="#648a75" stroke="#201a3c" stroke-width="5" stroke-linejoin="round"/>
  <path d="M74 101h15m69 0h20m-56-3q8-7 16 0" fill="none" stroke="#201a3c" stroke-width="5"/>
  <rect x="87" y="86" width="37" height="29" rx="9" fill="#fbf0fd" stroke="#201a3c" stroke-width="4"/><rect x="137" y="86" width="37" height="29" rx="9" fill="#fbf0fd" stroke="#201a3c" stroke-width="4"/>
  <g class="examiner-eyes" fill="#201a3c"><circle cx="108" cy="101" r="4.5"/><circle cx="157" cy="101" r="4.5"/></g>
  <path d="M119 130q11 9 24-2" fill="none" stroke="#201a3c" stroke-width="4" stroke-linecap="round"/>
  <g class="examiner-board"><path d="m168 143 52-17 19 57-53 16z" fill="#bb9cf7" stroke="#201a3c" stroke-width="4" stroke-linejoin="round"/><path d="m183 138-2-7 21-7 2 7z" fill="#ffd575" stroke="#201a3c" stroke-width="3"/><path d="m187 156 8 4 8-12m-12 26 21-7" fill="none" stroke="#201a3c" stroke-width="3" stroke-linecap="round"/></g>
  <path d="M40 112l5 9 10 3-10 4-5 9-4-9-10-4 10-3z" fill="#ffd575" stroke="#201a3c" stroke-width="2"/>
</svg>`;
const RESCUE_DISPATCH = svg(`
  <path d="M48 282h384" fill="none" stroke="#282344" stroke-width="6" stroke-linecap="round"/>
  <g class="floaty"><path d="M139 224l-36 44m225-44 34 44" stroke="#282344" stroke-width="12" stroke-linecap="round"/>
  <rect x="130" y="98" width="218" height="148" rx="35" fill="#f9d879" stroke="#282344" stroke-width="8"/>
  <rect x="152" y="122" width="174" height="77" rx="23" fill="#fff9e8" stroke="#282344" stroke-width="6"/>
  <ellipse cx="205" cy="159" rx="9" ry="14" fill="#282344"/><ellipse cx="273" cy="159" rx="9" ry="14" fill="#282344"/>
  <path d="M222 183q17 14 34 0" fill="none" stroke="#282344" stroke-width="5" stroke-linecap="round"/>
  <path d="M239 98V68m-14 0h28" fill="none" stroke="#282344" stroke-width="6" stroke-linecap="round"/>
  <path d="M212 216h54" fill="none" stroke="#bd70b5" stroke-width="10" stroke-linecap="round"/></g>
  <path d="m82 110-12 37h25l-10 33 35-51H95l11-19zM377 69l-12 37h25l-10 33 35-51h-25l11-19z" fill="#fff2ac" stroke="#282344" stroke-width="4" stroke-linejoin="round"/>
  ${sparkle(107, 58, '#fff')}${sparkle(391, 194, '#d5f37c')}
`);

// Original stage actors. The answer interface and anatomy SVGs are in a separate layer.
const DAILY_SCENES = {
  dispatch: RESCUE_DISPATCH,
  balance: svg(`
    <path d="M48 284h384" stroke="#292344" stroke-width="6" stroke-linecap="round"/>
    <g class="floaty">
      <path d="M178 256l-24 29m146-27 24 27" fill="none" stroke="#292344" stroke-width="13" stroke-linecap="round"/>
      <path d="M139 187l-55-21m254 23 59-36" fill="none" stroke="#292344" stroke-width="12" stroke-linecap="round"/>
      <path d="M149 126q14-70 88-70t92 72l12 59q7 76-98 85-106-5-103-82z" fill="#ffd16f" stroke="#292344" stroke-width="8"/>
      <path d="M151 137q35-55 92-56 56 0 87 54l-17 30q-63-30-148 0z" fill="#ff7cab" stroke="#292344" stroke-width="7"/>
      <ellipse cx="207" cy="184" rx="10" ry="16" fill="#292344"/><ellipse cx="277" cy="181" rx="9" ry="13" fill="#292344"/>
      <path class="pose-normal" d="M222 212q16-16 34 2" fill="none" stroke="#292344" stroke-width="6" stroke-linecap="round"/>
      <path class="pose-happy" d="M214 204q24 15 48-1-7 25-23 24-17 0-25-23z" fill="#fff" stroke="#292344" stroke-width="5"/>
      <ellipse class="pose-alarm" cx="238" cy="214" rx="11" ry="14" fill="#292344"/>
      <path d="M59 146h59m244-9h59" stroke="#292344" stroke-width="6" stroke-linecap="round"/>
      <path d="m67 145 12-31 12 31zm24 0 10-22 12 22zm278-9 13-34 12 34zm23 0 10-22 10 22z" fill="#9a76ea" stroke="#292344" stroke-width="4"/>
    </g>${sparkle(99,64,'#fff4b0')}${sparkle(383,76,'#fff')}
  `),
  signal: svg(`
    <path d="M44 279h392" stroke="#292344" stroke-width="6" stroke-linecap="round"/>
    <g class="floaty">
      <path d="M149 171q-63 18-55 59m242-44 44 43" fill="none" stroke="#292344" stroke-width="12" stroke-linecap="round"/>
      <path d="M177 244l-21 35m151-35 24 35" fill="none" stroke="#292344" stroke-width="13" stroke-linecap="round"/>
      <path d="M151 146q-4-63 83-76 82 12 96 67l6 72q0 56-95 55-92 0-92-50z" fill="#a295ff" stroke="#292344" stroke-width="8"/>
      <path d="M159 150q28-29 69-30m23 0q40 3 68 29" fill="none" stroke="#eef1ff" stroke-width="10" stroke-linecap="round"/>
      <circle cx="207" cy="173" r="21" fill="#e8fcdf" stroke="#292344" stroke-width="5"/><circle cx="273" cy="173" r="21" fill="#e8fcdf" stroke="#292344" stroke-width="5"/>
      <circle cx="210" cy="173" r="7" fill="#292344"/><circle cx="269" cy="173" r="7" fill="#292344"/>
      <path class="pose-normal" d="M223 217h32" stroke="#292344" stroke-width="6" stroke-linecap="round"/>
      <path class="pose-happy" d="M218 211l13 15 28-28" fill="none" stroke="#292344" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse class="pose-alarm" cx="239" cy="214" rx="11" ry="15" fill="#292344"/>
      <path d="M234 70V44m-18-11 18 11 18-11" fill="none" stroke="#292344" stroke-width="6" stroke-linecap="round"/>
      <path class="blink-star" d="M371 102q30 13 45 42m-45-17q14 6 21 18m-355 8q12-26 43-41m-23 43q7-12 23-18" fill="none" stroke="#6949b8" stroke-width="6" stroke-linecap="round"/>
    </g>${sparkle(108,78,'#fff0a4')}${sparkle(389,72,'#fff')}
  `)
};
