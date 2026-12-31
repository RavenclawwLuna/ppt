
/* =========================================================
   EO M370.01 — spatial deck data
   x/y/w (world px) · h = min height · dia = diagram fn
   ========================================================= */
const DIST = {
  intro: {name:'Introduction',           tag:'01'},
  tp1:   {name:'Teaching Point 1 · The System',      tag:'02'},
  tp2:   {name:'Teaching Point 2 · The Instruments', tag:'03'},
  concl: {name:'Conclusion',             tag:'04'}
};

const DATA = [
  /* ---------- INTRODUCTION ---------- */
  {d:'intro', kind:'cover', x:5800, y:250, w:2900, h:1500,
   kicker:'EO M370.01 · 30-minute lesson',
   title:'The Pitot-Static System',
   body:['How does an aircraft use air pressure to tell us its speed and altitude?'],
   tags:['Static pressure','Pitot pressure','Three instruments'],
   dia:()=>svgHero()},

  {d:'intro', kind:'stop', x:10150, y:470, w:2300, h:1150,
   kicker:'Lesson overview', title:'What we&rsquo;ll cover',
   html:`<div class="agenda">
     <div class="ag"><b>10 min</b><span>How the pitot-static system works</span></div>
     <div class="ag"><b>15 min</b><span>How the three instruments work</span></div>
     <div class="ag"><b>5 min</b><span>Review and questions</span></div>
   </div>`,
   dia:null},

  /* ---------- TEACHING POINT 1 ---------- */
  {d:'tp1', kind:'stop', x:400, y:2450, w:2350, h:1250,
   kicker:'The basics', title:'Two types of pressure',
   html:`<div class="two">
     <div class="tcard"><h3>Static pressure</h3><p>The pressure of the outside air, away from disturbed airflow.</p></div>
     <div class="tcard pitot"><h3>Pitot pressure</h3><p>The pressure created as air enters the tube during forward motion.</p></div>
   </div>`,
   dia:null},

  {d:'tp1', kind:'stop', x:2960, y:2500, w:2600, h:1400,
   kicker:'Where static pressure enters', title:'Static vent',
   body:['It is placed where the airflow won&rsquo;t significantly disturb the pressure. Its location varies by aircraft.',
         'It supplies outside air pressure to the static line.'],
   dia:()=>svgStaticVent()},

  {d:'tp1', kind:'stop', x:400, y:4100, w:2350, h:1250,
   kicker:'Where the pressure goes', title:'Static line',
   body:['A hollow line carries static pressure to all three instruments.',
         'As the aircraft climbs, the pressure in the line decreases.'],
   dia:()=>svgStaticLine()},

  {d:'tp1', kind:'stop', x:2960, y:4150, w:2600, h:1400,
   kicker:'Where impact pressure enters', title:'Pitot pressure chamber',
   body:['The pitot tube faces the airflow. Forward motion creates impact pressure at the opening.',
         'It is positioned to minimize disturbance to the airflow.'],
   dia:()=>svgPitot({})},

  {d:'tp1', kind:'stop', x:400, y:5750, w:2350, h:1250,
   kicker:'When the aircraft is parked', title:'Pitot tube cover',
   body:['The cover keeps insects and debris out of the opening.',
         'Remove it before takeoff.'],
   dia:()=>svgPitot({cover:true})},

  {d:'tp1', kind:'stop', x:2960, y:5800, w:2600, h:1400,
   kicker:'Pressure to the airspeed indicator', title:'Pitot line',
   body:['A hollow line carries pitot pressure from the chamber to the airspeed indicator.'],
   dia:()=>svgPitotLine()},

  {d:'tp1', kind:'stop', x:400, y:7400, w:2400, h:1300,
   kicker:'A combined design', title:'Pitot-static tube',
   body:['Some aircraft combine the pitot tube and static vent in one unit.',
         'Before flight, check both openings for blockages.'],
   dia:()=>svgPitot({statics:true})},

  {d:'tp1', kind:'stop wide', x:2900, y:7450, w:2660, h:1500,
   kicker:'Two pressure pathways', title:'How the system works',
   body:['The system carries static and pitot pressure to the instruments.',
         'Only the airspeed indicator uses both. An incorrect reading may point to a blockage in the pitot tube, the static vent, or both.'],
   dia:()=>svgDual()},

  {d:'tp1', kind:'check', x:400, y:9150, w:1320, h:940,
   kicker:'Confirmation · TP 1', title:'What is the pitot-static system used for?',
   answer:'To operate the instruments that measure and use air pressure.'},

  {d:'tp1', kind:'check', x:1830, y:9150, w:1320, h:940,
   kicker:'Confirmation · TP 1', title:'How does a change in static pressure reach the instruments?',
   answer:'Through the static lines.'},

  {d:'tp1', kind:'check', x:3260, y:9150, w:1320, h:940,
   kicker:'Confirmation · TP 1', title:'Which instrument measures pitot pressure?',
   answer:'The airspeed indicator. It uses both pitot and static pressure.'},

  /* ---------- TEACHING POINT 2 : AIRSPEED ---------- */
  {d:'tp2', kind:'stop', x:7200, y:2450, w:2600, h:1560,
   kicker:'Speed', title:'Airspeed indicator',
   body:['It measures the difference between pitot and static pressure.',
         'The reading is shown in knots, miles per hour, or both.'],
   sim:'asi'},

  {d:'tp2', kind:'stop', x:10200, y:2500, w:2450, h:1400,
   kicker:'Equal pressures', title:'On the ground',
   body:['In calm air the pressures are equal, and the indicator should read zero.',
         'A strong wind blowing directly into the tube can affect the reading.'],
   dia:()=>svgAsiGround()},

  {d:'tp2', kind:'stop', x:7200, y:4200, w:2600, h:1450,
   kicker:'The diaphragm moves', title:'In flight',
   body:['As impact pressure increases, the diaphragm expands. As it decreases, the diaphragm contracts.'],
   dia:()=>svgDiaphragm()},

  {d:'tp2', kind:'stop', x:10200, y:4250, w:2450, h:1450,
   kicker:'From movement to a reading', title:'The mechanism',
   body:['Gears and shafts transfer the diaphragm&rsquo;s movement to the pointer.'],
   dia:()=>svgMechanism('asi')},

  /* ---------- TEACHING POINT 2 : VSI ---------- */
  {d:'tp2', kind:'stop', x:7200, y:5850, w:2600, h:1450,
   kicker:'Climbing, descending or level', title:'Vertical speed indicator',
   body:['Also called the vertical velocity indicator (VVI), it uses only static pressure to show the direction and rate of vertical movement.'],
   dia:()=>svgVsiDial()},

  {d:'tp2', kind:'stop', x:10200, y:5900, w:2450, h:1500,
   kicker:'Direct and restricted pressure', title:'Inside the VSI',
   body:['Static pressure enters the diaphragm directly.',
         'The surrounding case receives it through a restricted opening.'],
   dia:()=>svgVsiCase()},

  {d:'tp2', kind:'stop', x:7200, y:7550, w:2600, h:1600,
   kicker:'A temporary pressure difference', title:'VSI in flight',
   body:['During a climb or descent, the pressure difference moves the diaphragm and pointer.',
         'In steady, calibrated level flight, the VSI reads zero.'],
   sim:'vsi'},

  /* ---------- TEACHING POINT 2 : ALTIMETER ---------- */
  {d:'tp2', kind:'stop', x:10200, y:7500, w:2450, h:1650,
   kicker:'Altitude above sea level', title:'Altimeter',
   body:['It uses static pressure. As altitude increases, atmospheric pressure decreases.',
         'The reading is in feet.'],
   sim:'alt'},

  {d:'tp2', kind:'stop', x:7200, y:9350, w:2600, h:1500,
   kicker:'Sealed aneroid wafers', title:'Inside the altimeter',
   body:['A stack of sealed wafers expands and contracts as pressure changes.',
         'Mechanical linkages transfer this movement to the pointer.'],
   dia:()=>svgAltWafers()},

  {d:'tp2', kind:'stop', x:10200, y:9400, w:2450, h:1450,
   kicker:'Altimeter settings', title:'Atmospheric pressure errors',
   body:['Weather changes atmospheric pressure.',
         'The altimeter needs to be adjusted whenever the pressure setting changes.'],
   dia:()=>svgAltSetting()},

  {d:'tp2', kind:'stop', x:7200, y:11100, w:2600, h:1500,
   kicker:'Atmospheric pressure errors', title:'High to low, look out below',
   body:['High to low pressure: actual altitude is lower than indicated.',
         'Low to high pressure: actual altitude is higher than indicated.'],
   dia:()=>svgError()},

  {d:'tp2', kind:'check', x:10200, y:11050, w:1320, h:940,
   kicker:'Confirmation · TP 2', title:'What does an airspeed indicator measure?',
   answer:'The difference between pitot and static pressure.'},

  {d:'tp2', kind:'check', x:11630, y:11050, w:1320, h:940,
   kicker:'Confirmation · TP 2', title:'What does a vertical speed indicator measure?',
   answer:'The change in static pressure over time, which indicates the rate of climb or descent.'},

  {d:'tp2', kind:'check', x:13060, y:11050, w:1320, h:940,
   kicker:'Confirmation · TP 2', title:'What does an altimeter measure?',
   answer:'Static pressure compared with standard pressure, usually at sea level.'},

  /* ---------- CONCLUSION ---------- */
  {d:'concl', kind:'check wide', x:7000, y:12950, w:2900, h:1100,
   kicker:'Final review · discuss as a group',
   title:'Which instrument measures pitot pressure? Why are pitot tube covers used? What is the difference between a pitot tube and a pitot-static tube?',
   answer:'Airspeed indicator · Prevent blockage when parked · A pitot-static tube combines the pitot tube and the static vent.'},

  {d:'concl', kind:'stop', x:7000, y:14500, w:2900, h:1450,
   kicker:'Before flight', title:'Safety reminders',
   body:['Never blow into the pitot tube or the static vent; this could damage the instruments.',
         'A certified mechanic should clean blocked openings.'],
   dia:()=>svgSafety()},

  {d:'concl', kind:'stop', x:7000, y:16100, w:2900, h:1350,
   kicker:'Key points', title:'Wrap-up',
   html:`<div class="agenda">
     <div class="ag"><b>1</b><span>Static vent and static line</span></div>
     <div class="ag"><b>2</b><span>Pitot pressure chamber and pitot line</span></div>
     <div class="ag"><b>3</b><span>Airspeed indicator, VSI and altimeter</span></div>
   </div>
   <p style="margin-top:34px;color:var(--gold)">Any questions?</p>`,
   dia:null}
];
/* =========================================================
   1. SVG kit
   ========================================================= */
const PAL = {ink:'#e9f3fc', dim:'#9db4c8', gold:'#e3b65e', cyan:'#59c8f4',
             orange:'#ffb36b', blue:'#6ec1ff', red:'#d95c58', line:'#52738f'};

function t(x, y, s, o = {}) {
  const size = o.size ?? 24, fill = o.fill ?? PAL.ink, anchor = o.anchor ?? 'middle';
  const weight = o.weight ?? 400, ls = o.ls ?? 0, op = o.op ?? 1, fam = o.mono ? "font-family:'IBM Plex Mono',monospace;" : '';
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}" style="letter-spacing:${ls}px;opacity:${op};${fam}" dominant-baseline="middle">${s}</text>`;
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function polar(r, deg) {
  const a = (deg - 90) * Math.PI / 180;
  return [r * Math.cos(a), r * Math.sin(a)];
}
function arcPath(r, a1, a2) {
  const [x1, y1] = polar(r, a1), [x2, y2] = polar(r, a2);
  const large = Math.abs(a2 - a1) > 180 ? 1 : 0;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
function flow(path, color, dur = 3, n = 2, r = 7) {
  let s = '';
  for (let i = 0; i < n; i++) {
    s += `<circle r="${r}" fill="${color}" opacity=".95"><animateMotion dur="${dur}s" begin="${(i * dur / n).toFixed(2)}s" repeatCount="indefinite" path="${path}"/></circle>`;
  }
  return s;
}
function arrowHead(x, y, rot, color, k = 1) {
  return `<path d="M0 0 L-13 7 L-13 -7 Z" transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" fill="${color}"/>`;
}
const angFor = (min, max, v) => -135 + ((v - min) / (max - min)) * 270;

/* dial: centered on 0,0 */
function dialInner(o) {
  const min = o.min ?? 0, max = o.max ?? 100, major = o.major ?? 10, minor = o.minor ?? 2;
  const value = o.value ?? min, r = 170;
  let s = `<circle r="${r + 16}" fill="#060e18" stroke="#0c1a27" stroke-width="2"/>`;
  s += `<circle r="${r}" fill="url(#caseG)" stroke="#7f9cb3" stroke-width="3"/>`;
  s += `<circle r="${r - 1.5}" fill="none" stroke="#2b4459" stroke-width="1"/>`;
  (o.arcs || []).forEach(a => { s += `<path d="${arcPath(r - 13, angFor(min, max, a.from), angFor(min, max, a.to))}" fill="none" stroke="${a.color}" stroke-width="11" opacity=".9"/>`; });
  for (let v = min; v <= max + 1e-9; v += minor) {
    const A = angFor(min, max, v);
    const big = Math.abs(v / major - Math.round(v / major)) < 1e-6;
    s += `<line x1="0" y1="${-(r - 5)}" x2="0" y2="${-(r - (big ? 32 : 17))}" stroke="${big ? '#e6f2fb' : '#8aa3b7'}" stroke-width="${big ? 3.2 : 1.6}" stroke-linecap="round" transform="rotate(${A})"/>`;
    if (big) {
      const p = polar(r - 50, A);
      s += `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" font-size="23" fill="#c3d7e7" text-anchor="middle" dominant-baseline="middle" transform="rotate(${A} ${p[0].toFixed(1)} ${p[1].toFixed(1)})">${o.tickFmt ? o.tickFmt(v) : v}</text>`;
    }
  }
  if (o.label) s += t(0, -62, o.label, {size: 19, fill: '#8ea8bd', ls: 4});
  s += `<g class="ndl" transform="rotate(${angFor(min, max, value).toFixed(1)})"><path d="M0 22 L-8 -6 L-3 ${-(r - 26)} L0 ${-(r - 34)} L3 ${-(r - 26)} L8 -6 Z" fill="#f3f9ff"/></g>`;
  s += `<circle r="11" fill="#e3b65e"/><circle r="4.5" fill="#07101b"/>`;
  s += `<rect x="-76" y="30" width="152" height="50" rx="2" fill="#050d16" stroke="#31506b" stroke-width="1.4"/>`;
  s += `<text class="dg" x="0" y="56" font-size="29" fill="${PAL.cyan}" text-anchor="middle" dominant-baseline="middle" style="font-family:'IBM Plex Mono',monospace;letter-spacing:1px">${o.dig ?? ''}</text>`;
  if (o.unit) s += `<text class="un" x="0" y="108" font-size="15" fill="#6f889d" text-anchor="middle" dominant-baseline="middle" style="letter-spacing:3px">${o.unit}</text>`;
  return s;
}
function dial(x, y, k, o) { return `<g transform="translate(${x} ${y}) scale(${k})">${dialInner(o)}</g>`; }
function dialSVG(o) {
  return `<svg viewBox="0 0 420 440" role="img" aria-label="${o.label || 'instrument'}"><g transform="translate(210,196)">${dialInner(o)}</g></svg>`;
}

/* aircraft side view, nose left, local box 640 x 250 */
function airframe(x, y, k, port) {
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <path d="M0 120 C0 88 58 66 130 62 L500 62 C566 62 610 84 620 120 C610 156 566 178 500 178 L130 178 C58 174 0 152 0 120 Z" fill="url(#metal)" stroke="#9db8cc" stroke-width="2"/>
    <path d="M330 178 L486 178 L452 250 L318 250 Z" fill="#2b4257" stroke="#7f9cb3" stroke-width="1.6"/>
    <path d="M498 62 L530 8 L566 6 L556 62 Z" fill="#2b4257" stroke="#7f9cb3" stroke-width="1.6"/>
    <path d="M452 68 L512 72 L494 92 L440 86 Z" fill="#0f2334" stroke="#7f9cb3" stroke-width="1.2"/>
    <path d="M0 118 L-46 110 L-46 130 L0 124 Z" fill="url(#metal)" stroke="#9db8cc" stroke-width="1.4"/>
    <circle cx="-52" cy="120" r="7" fill="none" stroke="#ffb36b" stroke-width="2"/>
    ${port ? '<circle cx="236" cy="178" r="7" fill="#6ec1ff"/>' : ''}
  </g>`;
}

/* pitot tube, local box 520 x 120 (opening at x=0) */
function pitotArt(o) {
  o = o || {};
  let s = '';
  s += `<rect x="0" y="0" width="520" height="120" rx="16" fill="url(#metal)" stroke="#a6c0d4" stroke-width="2.4"/>`;
  s += `<rect x="0" y="0" width="26" height="120" fill="#050d16"/>`;
  s += `<rect x="26" y="18" width="470" height="84" rx="6" fill="#081320" stroke="${o.statics ? PAL.cyan : PAL.orange}" stroke-width="2" opacity=".95"/>`;
  s += `<path d="M320 18 V102" stroke="#2b455c" stroke-width="2"/>`;
  s += flow('M48 60 H480', PAL.orange, 3.4, 3, 6);
  if (o.statics) { [400, 440, 480].forEach(x => { s += `<circle cx="${x}" cy="0" r="8" fill="${PAL.cyan}"/>`; }); }
  else { s += `<circle cx="470" cy="120" r="7" fill="#7f9cb3"/>`; }
  return s;
}

/* =========================================================
   2. diagrams
   ========================================================= */
function svgHero() {
  const p1 = 'M70 240 C300 300 470 372 700 420';
  const p2 = 'M356 298 C470 356 640 424 860 470';
  let s = `<svg viewBox="0 0 1140 640" role="img" aria-label="Aircraft with pitot and static pressure feeding three instruments">`;
  s += airframe(120, 120, 1, true);
  s += `<path d="${p1}" fill="none" stroke="${PAL.orange}" stroke-width="4" stroke-linecap="round" opacity=".85"/>`;
  s += `<path d="${p2}" fill="none" stroke="${PAL.blue}" stroke-width="4" stroke-linecap="round" opacity=".85"/>`;
  s += flow(p1, PAL.orange, 3, 2, 7) + flow(p2, PAL.blue, 3.6, 2, 7);
  s += t(56, 200, 'PITOT', {size: 18, fill: PAL.orange, ls: 2.6, anchor: 'start'});
  s += t(300, 350, 'STATIC VENT', {size: 20, fill: PAL.blue, ls: 2});
  s += dial(700, 468, .56, {min: 0, max: 200, major: 20, minor: 10, value: 118, label: 'ASI', dig: '118', unit: 'KNOTS',
    arcs: [{from: 45, to: 125, color: '#3f7f63'}, {from: 125, to: 165, color: '#8a6f2c'}]});
  s += dial(856, 508, .56, {min: -2, max: 2, major: .5, minor: .5, value: .3, label: 'VSI', dig: '+0.3', unit: '×1000 FT/MIN', tickFmt: v => (v === 0 ? '0' : String(v))});
  s += dial(1012, 468, .56, {min: 0, max: 10, major: 1, minor: 1, value: 4.5, label: 'ALT', dig: '4500', unit: '×1000 FEET'});
  s += `</svg>`;
  return s;
}

function svgStaticVent() {
  let s = `<svg viewBox="0 0 940 560" role="img" aria-label="Static vent on the aircraft">`;
  [40, 74].forEach(y => {
    s += `<path d="M40 ${y} C220 ${y - 12} 420 ${y - 12} 520 ${y + 4}" fill="none" stroke="${PAL.blue}" stroke-width="2" opacity=".4" stroke-dasharray="26 16"/>`;
  });
  s += t(96, 34, 'UNDISTURBED AIRFLOW', {size: 21, fill: PAL.blue, ls: 2.4, anchor: 'start'});
  s += airframe(120, 110, .92, true);
  const px = 120 + 236 * .92, py = 110 + 178 * .92;
  s += `<circle cx="${px}" cy="${py}" r="30" fill="none" stroke="${PAL.cyan}" stroke-width="2" opacity=".9"><animate attributeName="r" values="20;32;20" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;.25;.9" dur="2.6s" repeatCount="indefinite"/></circle>`;
  s += `<path d="M${px} ${py} L380 420" stroke="${PAL.cyan}" stroke-width="1.6" stroke-dasharray="7 6"/>`;
  s += t(380, 452, 'STATIC VENT', {size: 26, fill: PAL.cyan, weight: 500, ls: 3});
  s += t(380, 492, 'outside air pressure, away from disturbed flow', {size: 22, fill: PAL.dim});
  s += `</svg>`;
  return s;
}

function svgStaticLine() {
  let s = `<svg viewBox="0 0 960 560" role="img" aria-label="Static line feeding all three instruments">`;
  s += `<rect x="30" y="235" width="180" height="86" rx="2" fill="#0d1c2b" stroke="${PAL.cyan}" stroke-width="2"/>`;
  s += t(120, 262, 'STATIC', {size: 22, fill: PAL.cyan, ls: 3});
  s += t(120, 292, 'VENT', {size: 22, fill: PAL.cyan, ls: 3});
  const trunk = 'M210 278 H600';
  s += `<path d="M210 278 H600 V120 H790 M600 278 H790 M600 278 V440 H790" fill="none" stroke="${PAL.blue}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += flow('M210 278 H600', PAL.blue, 3, 2, 6);
  s += flow('M600 278 V440 H790', PAL.blue, 3.4, 2, 6);
  s += t(400, 248, 'STATIC LINE', {size: 22, fill: PAL.blue, ls: 4});
  s += dial(846, 120, .40, {min: 0, max: 200, major: 50, minor: 25, value: 90, label: 'ASI', dig: '—', unit: ''});
  s += dial(846, 278, .40, {min: -2, max: 2, major: 1, minor: .5, value: 0, label: 'VSI', dig: '—', tickFmt: v => (v === 0 ? '0' : String(v))});
  s += dial(846, 440, .40, {min: 0, max: 10, major: 2, minor: 1, value: 4, label: 'ALT', dig: '—'});
  s += t(480, 530, 'ONE LINE FEEDS ALL THREE INSTRUMENTS', {size: 21, fill: PAL.gold, ls: 2.6});
  s += `</svg>`;
  return s;
}

function svgPitot(o) {
  let s = `<svg viewBox="0 0 1000 520" role="img" aria-label="Pitot tube${o.cover ? ' with cover' : ''}">`;
  s += `<g transform="translate(170 160)">${pitotArt(o)}</g>`;
  // strut
  s += `<path d="M420 280 V368" stroke="#7f9cb3" stroke-width="12" stroke-linecap="round"/>`;
  s += `<rect x="356" y="368" width="128" height="16" rx="2" fill="#2b4257" stroke="#7f9cb3" stroke-width="1.6"/>`;
  // airflow
  [200, 230, 260].forEach((y, i) => {
    s += `<path d="M${30 + i * 8} ${y} H150" stroke="${PAL.orange}" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
    s += arrowHead(158, y, 0, PAL.orange, .9);
  });
  s += t(78, 130, 'AIRFLOW', {size: 21, fill: PAL.orange, ls: 3});
  s += t(250, 440, 'PITOT OPENING', {size: 22, fill: PAL.orange, ls: 2.6, anchor:'start'});
  s += `<path d="M240 420 L182 300" stroke="${PAL.orange}" stroke-width="1.4" stroke-dasharray="6 5" opacity=".7"/>`;
  s += t(520, 440, 'PRESSURE CHAMBER', {size: 22, fill: PAL.dim, ls: 2.4, anchor: 'start'});
  s += `<path d="M560 420 L560 290" stroke="#3f5c74" stroke-width="1.4" stroke-dasharray="6 5"/>`;
  if (o.statics) {
    s += `<path d="M570 160 V90 H880" fill="none" stroke="${PAL.cyan}" stroke-width="4" stroke-linecap="round"/>`;
    s += flow('M570 160 V90 H880', PAL.cyan, 3.2, 2, 6);
    s += t(760, 62, 'STATIC PRESSURE', {size: 21, fill: PAL.cyan, ls: 2.6});
  } else if (o.cover) {
    s += `<rect x="118" y="140" width="96" height="160" rx="4" fill="#c14a44" stroke="#ffd1ca" stroke-width="2"/>`;
    s += `<path d="M136 150 V290 M158 150 V290 M180 150 V290" stroke="#8f352f" stroke-width="3"/>`;
    s += t(166, 118, 'COVER', {size: 20, fill: '#ffd1ca', ls: 3});
    s += t(250, 470, 'REMOVE BEFORE TAKEOFF', {size: 24, fill: PAL.gold, ls: 2.6, anchor: 'start'});
  } else {
    s += `<path d="M690 220 H900" fill="none" stroke="${PAL.orange}" stroke-width="4" stroke-linecap="round"/>`;
    s += arrowHead(906, 220, 0, PAL.orange, 1);
    s += t(800, 192, 'TO AIRSPEED INDICATOR', {size: 20, fill: PAL.orange, ls: 2.2});
  }
  s += `</svg>`;
  return s;
}

function svgPitotLine() {
  let s = `<svg viewBox="0 0 980 560" role="img" aria-label="Pitot line to the airspeed indicator">`;
  s += `<g transform="translate(60 210) scale(.78)">${pitotArt({})}</g>`;
  const x0 = 60 + 520 * .78, y0 = 210 + 60 * .78;
  s += `<path d="M${x0} ${y0} H600 V420 H790" fill="none" stroke="${PAL.orange}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += flow(`M${x0} ${y0} H600 V420 H790`, PAL.orange, 3.4, 2, 7);
  s += t(704, 300, 'PITOT LINE', {size: 22, fill: PAL.orange, ls: 4});
  s += dial(856, 420, .46, {min: 0, max: 200, major: 50, minor: 25, value: 118, label: 'ASI', dig: '118', unit: 'KNOTS'});
  s += t(180, 470, 'PITOT PRESSURE ONLY', {size: 20, fill: PAL.dim, ls: 2.4, anchor: 'start'});
  s += `</svg>`;
  return s;
}

function svgDual() {
  const routeP = 'M470 150 H660 V128 H878';
  const routeS = 'M470 150 H660 V128 H878';
  let s = `<svg viewBox="0 0 1180 660" role="img" aria-label="Two pressure pathways to three instruments">`;
  s += `<g transform="translate(56 84) scale(.72)">${pitotArt({statics:true})}</g>`;
  s += `<rect x="56" y="440" width="182" height="86" rx="2" fill="#0d1c2b" stroke="${PAL.cyan}" stroke-width="2"/>`;
  s += t(147, 468, 'STATIC', {size: 21, fill: PAL.cyan, ls: 3});
  s += t(147, 498, 'VENT', {size: 21, fill: PAL.cyan, ls: 3});
  const po = 'M432 128 H700 V150 H878';
  const st = 'M238 483 H700';
  s += `<path d="${po}" fill="none" stroke="${PAL.orange}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += `<path d="${st} V150 H878 M700 483 V330 H878 M700 483 V540 H878" fill="none" stroke="${PAL.blue}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += flow(po, PAL.orange, 3.2, 2, 7);
  s += flow('M700 483 V540 H878', PAL.blue, 3.6, 2, 7);
  s += dial(930, 150, .40, {min: 0, max: 200, major: 50, minor: 25, value: 118, label: 'ASI', dig: '118'});
  s += dial(930, 330, .40, {min: -2, max: 2, major: 1, minor: .5, value: 0, label: 'VSI', dig: '0', tickFmt: v => (v === 0 ? '0' : String(v))});
  s += dial(930, 540, .40, {min: 0, max: 10, major: 2, minor: 1, value: 4, label: 'ALT', dig: '4500'});
  s += t(600, 96, 'PITOT PRESSURE', {size: 21, fill: PAL.orange, ls: 3});
  s += t(300, 452, 'STATIC PRESSURE', {size: 21, fill: PAL.blue, ls: 3});
  s += t(590, 634, 'ONLY THE AIRSPEED INDICATOR RECEIVES BOTH PRESSURES', {size: 21, fill: PAL.gold, ls: 2.2});
  s += `</svg>`;
  return s;
}

function svgAsiGround() {
  let s = `<svg viewBox="0 0 980 560" role="img" aria-label="Airspeed indicator reading zero on the ground">`;
  s += dial(280, 250, .70, {min: 0, max: 200, major: 20, minor: 10, value: 0, label: 'ASI', dig: '0', unit: 'KNOTS'});
  s += `<g transform="translate(620 190) scale(.55)">${pitotArt({})}</g>`;
  [200, 230].forEach(y => { s += `<path d="M500 ${y} H612" stroke="${PAL.orange}" stroke-width="3" stroke-dasharray="14 10" opacity=".75"/>`; });
  s += t(560, 150, 'WIND', {size: 21, fill: PAL.orange, ls: 3});
  s += t(280, 440, 'PITOT = STATIC  ·  READS ZERO', {size: 22, fill: PAL.gold, ls: 2.4});
  s += t(760, 430, 'A STRONG WIND INTO', {size: 20, fill: PAL.dim, ls: 2, anchor:'middle'});
  s += t(760, 462, 'THE TUBE CAN RAISE IT', {size: 20, fill: PAL.dim, ls: 2, anchor:'middle'});
  s += `</svg>`;
  return s;
}

function svgDiaphragm() {
  const cap = (x, y, w, h) => {
    let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="#16304a" stroke="${PAL.cyan}" stroke-width="2.5"/>`;
    for (let i = 1; i <= 4; i++) g += `<path d="M${x + w * i / 5} ${y + 12} V${y + h - 12}" stroke="#52738f" stroke-width="2"/>`;
    return g;
  };
  let s = `<svg viewBox="0 0 1000 560" role="img" aria-label="Diaphragm expands and contracts">`;
  s += `<rect x="60" y="150" width="300" height="250" rx="4" fill="#0b1724" stroke="#2f4c66" stroke-width="2"/>`;
  s += `<rect x="640" y="150" width="320" height="260" rx="4" fill="#0b1724" stroke="#2f4c66" stroke-width="2"/>`;
  s += cap(150, 190, 120, 170);
  s += cap(700, 185, 200, 190);
  s += arrowHead(420, 240, 0, PAL.gold, 1.6);
  s += `<path d="M360 240 H414" stroke="${PAL.gold}" stroke-width="3"/>`;
  s += t(210, 430, 'PITOT PRESSURE DROPS', {size: 22, fill: PAL.dim, ls: 2.2, anchor: 'middle'});
  s += t(800, 440, 'PITOT PRESSURE RISES', {size: 22, fill: PAL.orange, ls: 2.2, anchor: 'middle'});
  s += t(210, 132, 'CONTRACTS', {size: 24, fill: PAL.cyan, ls: 3});
  s += t(800, 132, 'EXPANDS', {size: 24, fill: PAL.cyan, ls: 3});
  [110, 130].forEach(y => { s += `<path d="M600 ${y} H690" stroke="${PAL.orange}" stroke-width="3" opacity=".55"/>`; s += arrowHead(696, y, 0, PAL.orange, .7); });
  s += `</svg>`;
  return s;
}

function svgMechanism() {
  let s = `<svg viewBox="0 0 1020 560" role="img" aria-label="Diaphragm movement transferred to the pointer">`;
  s += `<rect x="30" y="90" width="580" height="400" rx="4" fill="#0b1724" stroke="#2f4c66" stroke-width="2"/>`;
  s += `<rect x="70" y="150" width="150" height="210" rx="75" fill="#16304a" stroke="${PAL.cyan}" stroke-width="2.5"/>`;
  s += `<path d="M220 255 H330" stroke="${PAL.gold}" stroke-width="4"/>`;
  s += `<circle cx="360" cy="255" r="44" fill="#12283c" stroke="${PAL.gold}" stroke-width="3" stroke-dasharray="6 6"/>`;
  s += `<circle cx="360" cy="255" r="12" fill="${PAL.gold}"/>`;
  s += `<circle cx="452" cy="200" r="26" fill="#12283c" stroke="${PAL.gold}" stroke-width="2.5" stroke-dasharray="5 5"/>`;
  s += `<circle cx="452" cy="200" r="8" fill="${PAL.gold}"/>`;
  s += `<path d="M512 200 H600" stroke="#52738f" stroke-width="4"/>`;
  s += `<rect x="596" y="176" width="18" height="48" fill="#2b4257" stroke="#7f9cb3" stroke-width="1.6"/>`;
  s += dial(830, 290, .58, {min: 0, max: 200, major: 50, minor: 25, value: 118, label: 'ASI', dig: '118'});
  s += t(145, 470, 'DIAPHRAGM', {size: 21, fill: PAL.cyan, ls: 2.6});
  s += t(406, 470, 'GEARS & SHAFTS', {size: 21, fill: PAL.gold, ls: 2.2});
  s += t(300, 120, 'AIRSPEED INDICATOR CASE', {size: 19, fill: PAL.dim, ls: 2.6});
  s += `</svg>`;
  return s;
}

function svgVsiDial() {
  let s = `<svg viewBox="0 0 1200 560" role="img" aria-label="VSI indications in descent, level flight and climb">`;
  const o = v => ({min: -2, max: 2, major: .5, minor: .5, value: v, label: 'VSI', dig: (v > 0 ? '+' : '') + v,
    tickFmt: x => (x === 0 ? '0' : String(x))});
  s += dial(230, 250, .52, o(-.6));
  s += dial(600, 250, .52, o(0));
  s += dial(970, 250, .52, o(.6));
  s += t(230, 460, 'DESCENT', {size: 24, fill: PAL.cyan, ls: 3.4});
  s += t(600, 460, 'LEVEL', {size: 24, fill: PAL.gold, ls: 3.4});
  s += t(970, 460, 'CLIMB', {size: 24, fill: PAL.cyan, ls: 3.4});
  s += t(600, 520, 'DIRECTION AND RATE OF VERTICAL MOTION  ·  ×1000 FT/MIN', {size: 20, fill: PAL.dim, ls: 2.2});
  s += `</svg>`;
  return s;
}

function svgVsiCase() {
  let s = `<svg viewBox="0 0 1040 560" role="img" aria-label="Static pressure direct and restricted inside the VSI">`;
  s += `<rect x="60" y="110" width="520" height="350" rx="4" fill="#0b1724" stroke="#2f4c66" stroke-width="2"/>`;
  s += `<circle cx="250" cy="285" r="86" fill="#16304a" stroke="${PAL.cyan}" stroke-width="2.5"/>`;
  s += `<path d="M10 285 H160" stroke="${PAL.blue}" stroke-width="4.5"/>`;
  s += arrowHead(164, 285, 0, PAL.blue, 1);
  s += t(50, 250, 'DIRECT', {size: 20, fill: PAL.blue, ls: 3, anchor: 'start'});
  s += `<path d="M60 420 H300" stroke="${PAL.blue}" stroke-width="4.5"/>`;
  s += `<circle cx="300" cy="420" r="14" fill="#050d16" stroke="${PAL.blue}" stroke-width="3"/>`;
  s += `<path d="M292 412 L308 428 M292 428 L308 412" stroke="#7f9cb3" stroke-width="1.6"/>`;
  s += arrowHead(300, 392, -90, PAL.blue, .9);
  s += `<path d="M300 432 V478" stroke="${PAL.blue}" stroke-width="1.4" stroke-dasharray="6 5" opacity=".7"/>`;
  s += t(300, 502, 'RESTRICTED ORIFICE', {size: 19, fill: PAL.blue, ls: 2.4});
  s += t(250, 285, 'DIAPHRAGM', {size: 18, fill: '#8fb6d2', ls: 2});
  s += `<path d="M336 285 H500" stroke="${PAL.gold}" stroke-width="4" opacity=".8"/>`;
  s += dial(830, 285, .58, {min: -2, max: 2, major: .5, minor: .5, value: .6, label: 'VSI', dig: '+0.6',
    tickFmt: v => (v === 0 ? '0' : String(v))});
  s += t(560, 505, 'Diaphragm pressure vs case pressure', {size: 21, fill: PAL.dim, ls: 1.6});
  s += `</svg>`;
  return s;
}

function svgAltWafers() {
  let s = `<svg viewBox="0 0 1040 600" role="img" aria-label="Sealed aneroid wafers in the altimeter">`;
  s += `<rect x="50" y="90" width="600" height="420" rx="4" fill="#0b1724" stroke="#2f4c66" stroke-width="2"/>`;
  for (let i = 0; i < 3; i++) {
    s += `<rect x="110" y="${150 + i * 92}" width="250" height="72" rx="36" fill="#16304a" stroke="${PAL.cyan}" stroke-width="2.4"/>`;
    s += `<path d="M${110 + 250 / 2} ${156 + i * 92} V${216 + i * 92}" stroke="#52738f" stroke-width="2"/>`;
  }
  s += `<path d="M366 300 H470 V200 H560" stroke="${PAL.gold}" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
  s += `<circle cx="470" cy="300" r="9" fill="${PAL.gold}"/>`;
  s += `<circle cx="470" cy="200" r="9" fill="${PAL.gold}"/>`;
  s += dial(830, 300, .60, {min: 0, max: 10, major: 1, minor: .5, value: 4.5, label: 'ALT', dig: '4500', unit: 'FEET'});
  s += t(235, 490, 'SEALED ANEROID WAFERS', {size: 21, fill: PAL.cyan, ls: 2.4});
  s += t(430, 350, 'LINKAGE', {size: 20, fill: PAL.gold, ls: 2.6, anchor: 'start'});
  s += t(350, 120, 'ALTIMETER CASE', {size: 19, fill: PAL.dim, ls: 2.6});
  s += `</svg>`;
  return s;
}

function svgAltSetting() {
  let s = `<svg viewBox="0 0 1000 560" role="img" aria-label="Altimeter pressure setting">`;
  s += dial(300, 270, .74, {min: 0, max: 10, major: 1, minor: .5, value: 4.5, label: 'ALT', dig: '4500', unit: 'SET 29.92'});
  s += `<path d="M300 300 V440" stroke="${PAL.gold}" stroke-width="3" opacity=".5"/>`;
  s += `<circle cx="300" cy="470" r="34" fill="#12283c" stroke="${PAL.gold}" stroke-width="3" stroke-dasharray="7 5"/>`;
  s += `<circle cx="300" cy="470" r="9" fill="${PAL.gold}"/>`;
  s += t(300, 530, 'PRESSURE SETTING KNOB', {size: 20, fill: PAL.gold, ls: 2.4});
  [170, 340].forEach(y => { s += `<path d="M660 ${y} H880" stroke="${PAL.blue}" stroke-width="3" opacity=".6"/>`; });
  s += arrowHead(886, 170, 0, PAL.blue, 1);
  s += arrowHead(654, 340, 180, PAL.blue, 1);
  s += t(790, 138, 'HIGHER PRESSURE', {size: 21, fill: PAL.blue, ls: 2.4});
  s += t(790, 378, 'LOWER PRESSURE', {size: 21, fill: PAL.blue, ls: 2.4});
  s += t(770, 250, 'WEATHER CHANGES', {size: 22, fill: PAL.ink, ls: 2.2});
  s += t(770, 284, 'ATMOSPHERIC PRESSURE', {size: 22, fill: PAL.ink, ls: 2.2});
  s += `</svg>`;
  return s;
}

function svgError() {
  let s = `<svg viewBox="0 0 1000 560" role="img" aria-label="Altimeter errors flying from high to low pressure">`;
  s += `<rect x="30" y="70" width="600" height="150" rx="3" fill="#0d1c2b" stroke="#7a5a3a" stroke-width="2"/>`;
  s += t(70, 112, 'HIGH → LOW PRESSURE', {size: 26, fill: PAL.orange, ls: 2.6, anchor: 'start'});
  s += t(70, 158, 'Actual altitude is LOWER', {size: 22, fill: PAL.ink, ls: 1.6, anchor: 'start'});
  s += t(70, 190, 'than indicated.', {size: 22, fill: PAL.ink, ls: 1.6, anchor: 'start'});
  s += dial(760, 145, .40, {min: 0, max: 10, major: 2, minor: 1, value: 5.2, label: 'ALT', dig: '5200'});
  s += `<rect x="30" y="290" width="600" height="150" rx="3" fill="#0d1c2b" stroke="#2f5e73" stroke-width="2"/>`;
  s += t(70, 332, 'LOW → HIGH PRESSURE', {size: 26, fill: PAL.cyan, ls: 2.6, anchor: 'start'});
  s += t(70, 378, 'Actual altitude is HIGHER', {size: 22, fill: PAL.ink, ls: 1.6, anchor: 'start'});
  s += t(70, 410, 'than indicated.', {size: 22, fill: PAL.ink, ls: 1.6, anchor: 'start'});
  s += dial(760, 365, .40, {min: 0, max: 10, major: 2, minor: 1, value: 4.0, label: 'ALT', dig: '4000'});
  s += t(500, 512, 'HIGH TO LOW, LOOK OUT BELOW', {size: 30, fill: PAL.gold, ls: 3.4, weight: 500});
  s += `</svg>`;
  return s;
}

function svgSafety() {
  let s = `<svg viewBox="0 0 960 540" role="img" aria-label="Safety precautions for the pitot tube and static vent">`;
  s += `<g transform="translate(40 200) scale(.70)">${pitotArt({})}</g>`;
  s += `<circle cx="150" cy="244" r="46" fill="none" stroke="${PAL.red}" stroke-width="4" opacity=".9"/>`;
  s += `<path d="M118 212 L182 276" stroke="${PAL.red}" stroke-width="4"/>`;
  [-30, 0, 30].forEach(d => { s += `<path d="M250 ${244 + d * .5} H190" stroke="${PAL.red}" stroke-width="2.5" opacity=".5"/>`; });
  s += t(120, 330, 'DO NOT BLOW', {size: 22, fill: PAL.red, ls: 2.6});
  s += `<rect x="520" y="120" width="300" height="150" rx="3" fill="#0d1c2b" stroke="#3c6079" stroke-width="2"/>`;
  s += `<rect x="552" y="150" width="60" height="78" rx="3" fill="#16304a" stroke="${PAL.cyan}" stroke-width="2"/>`;
  s += `<circle cx="582" cy="170" r="11" fill="none" stroke="${PAL.cyan}" stroke-width="2"/>`;
  s += t(582, 206, 'AMT', {size: 15, fill: PAL.cyan, ls: 1});
  s += t(660, 168, 'CERTIFIED MECHANIC', {size: 21, fill: PAL.ink, ls: 2, anchor: 'start'});
  s += t(660, 200, 'CLEARS BLOCKED', {size: 20, fill: PAL.dim, ls: 1.6, anchor: 'start'});
  s += t(660, 228, 'OPENINGS', {size: 20, fill: PAL.dim, ls: 1.6, anchor: 'start'});
  s += t(480, 460, 'BLOWING INTO THE TUBE OR VENT CAN DAMAGE THE INSTRUMENTS', {size: 20, fill: PAL.gold, ls: 2});
  s += `</svg>`;
  return s;
}

/* =========================================================
   3. simulators
   ========================================================= */
function mountSim(container, type) {
  if (type === 'asi') {
    container.innerHTML = `
      ${dialSVG({min: 0, max: 200, major: 20, minor: 10, value: 0, label: 'AIRSPEED · KNOTS', dig: '0', unit: 'INDICATED',
        arcs: [{from: 45, to: 125, color: '#3f7f63'}, {from: 125, to: 165, color: '#8a6f2c'}, {from: 165, to: 200, color: '#8c3b36'}]})}
      <div class="ctl">
        <div class="lab"><span>Airspeed</span><b class="out">0 KT</b></div>
        <input type="range" min="0" max="200" step="1" value="0" aria-label="airspeed">
        <button class="tg" aria-pressed="false">Pitot tube blocked</button>
      </div>`;
    const svg = container.querySelector('svg'), ndl = svg.querySelector('.ndl'), dg = svg.querySelector('.dg');
    const inp = container.querySelector('input'), out = container.querySelector('.out'), tg = container.querySelector('.tg');
    let frozen = null;
    const paint = v => {
      ndl.setAttribute('transform', `rotate(${angFor(0, 200, v).toFixed(1)})`);
      dg.textContent = String(Math.round(v));
      out.textContent = Math.round(v) + ' KT';
    };
    inp.oninput = () => {
      const v = +inp.value;
      if (frozen === null) paint(v);
      else out.textContent = 'FROZEN · ' + Math.round(frozen) + ' KT';
    };
    tg.onclick = () => {
      const on = tg.getAttribute('aria-pressed') === 'true';
      tg.setAttribute('aria-pressed', String(!on));
      if (!on) { frozen = +inp.value; out.textContent = 'FROZEN · ' + Math.round(frozen) + ' KT'; }
      else { frozen = null; paint(+inp.value); }
    };
    inp.oninput();
  }
  if (type === 'vsi') {
    container.innerHTML = `
      ${dialSVG({min: -2, max: 2, major: .5, minor: .1, value: 0, label: 'VERTICAL SPEED', dig: '0', unit: '×1000 FT/MIN',
        tickFmt: v => (v === 0 ? '0' : String(v))})}
      <div class="ctl">
        <div class="lab"><span>Rate of climb / descent</span><b class="out">0 FT/MIN</b></div>
        <input type="range" min="-2000" max="2000" step="50" value="0" aria-label="vertical speed">
        <div class="lab" style="color:#6f889d"><span>Static pressure only</span><span>restricted orifice</span></div>
      </div>`;
    const svg = container.querySelector('svg'), ndl = svg.querySelector('.ndl'), dg = svg.querySelector('.dg');
    const inp = container.querySelector('input'), out = container.querySelector('.out');
    inp.oninput = () => {
      const fpm = +inp.value, v = fpm / 1000;
      ndl.setAttribute('transform', `rotate(${angFor(-2, 2, v).toFixed(1)})`);
      dg.textContent = (fpm > 0 ? '+' : '') + v.toFixed(1).replace('.0', '');
      out.textContent = (fpm > 0 ? '+' : '') + fpm + ' FT/MIN';
    };
    inp.oninput();
  }
  if (type === 'alt') {
    container.innerHTML = `
      ${dialSVG({min: 0, max: 10, major: 1, minor: .5, value: 4.5, label: 'ALTITUDE · FEET', dig: '4,500', unit: 'SET 29.92'})}
      <div class="ctl">
        <div class="lab"><span>True altitude</span><b class="out">4,500 FT</b></div>
        <input type="range" min="0" max="12000" step="100" value="4500" aria-label="true altitude">
        <div class="lab"><span>Pressure setting</span><b class="set">29.92</b></div>
        <input type="range" min="28" max="31" step="0.01" value="29.92" aria-label="pressure setting">
      </div>`;
    const svg = container.querySelector('svg'), ndl = svg.querySelector('.ndl'), dg = svg.querySelector('.dg');
    const un = svg.querySelector('.un');
    const ins = container.querySelectorAll('input'), out = container.querySelector('.out'), set = container.querySelector('.set');
    const paint = () => {
      const truth = +ins[0].value, setting = +ins[1].value;
      const ind = truth + (29.92 - setting) * 1000;
      const shown = clamp(ind, 0, 12000);
      ndl.setAttribute('transform', `rotate(${angFor(0, 10, (shown % 10000) / 1000).toFixed(1)})`);
      dg.textContent = Math.round(ind).toLocaleString('en-US');
      out.textContent = Math.round(truth).toLocaleString('en-US') + ' FT';
      set.textContent = setting.toFixed(2);
      if (un) un.textContent = 'SET ' + setting.toFixed(2);
    };
    ins.forEach(i => i.oninput = paint);
    paint();
  }
}
/* =========================================================
   4. build the map
   ========================================================= */
const world = document.getElementById('world');
const stage = document.getElementById('stage');
const ov = document.getElementById('overlay');
const mm = document.getElementById('mm');
const nodes = [];
let W = 1000, H = 1000, idx = 0, overview = false, raf = 0;

function nodeMarkup(s) {
  if (s.kind === 'cover') {
    return `<div class="txt">
        <div class="kicker">${s.kicker}</div>
        <h1>${s.title}</h1>
        <p class="lead">${s.body[0]}</p>
        <div class="tags">${s.tags.map(x => `<span>${x}</span>`).join('')}</div>
      </div>
      <div class="art">${s.dia ? s.dia() : ''}</div>`;
  }
  if (s.kind === 'check') {
    return `<div class="txt">
        <div class="kicker">${s.kicker}</div>
        <div class="q">${s.title}</div>
        <button class="reveal">Reveal answer</button>
        <div class="ans">${s.answer}</div>
      </div>`;
  }
  let art = '';
  if (s.sim) art = `<div class="art"><div class="sim"></div></div>`;
  else if (s.dia) art = `<div class="art">${s.dia()}</div>`;
  return `<div class="txt">
      <div class="kicker">${s.kicker}</div>
      <h2>${s.title}</h2>
      ${s.html || s.body.map(p => `<p>${p}</p>`).join('')}
    </div>${art}`;
}

DATA.forEach((s, i) => {
  const el = document.createElement('div');
  const cls = ['node', s.kind === 'cover' ? 'cover' : (s.kind === 'check' ? 'check' : 'stop')];
  if (s.kind === 'check' && s.wide) cls.push('wide');
  el.className = cls.join(' ');
  el.style.left = s.x + 'px';
  el.style.top = s.y + 'px';
  el.style.width = s.w + 'px';
  el.style.minHeight = (s.kind === 'cover' ? 820 : (s.kind === 'check' ? 520 : 0)) + 'px';
  el.innerHTML = nodeMarkup(s);
  el.addEventListener('click', () => { if (Date.now() - lastDrag > 220) go(i); });
  world.appendChild(el);
  nodes.push(Object.assign({}, s, {el, i}));
});

/* measure */
nodes.forEach(n => {
  n.w = n.el.offsetWidth;
  n.h = n.el.offsetHeight;
  n.cx = n.x + n.w / 2;
  n.cy = n.y + n.h / 2;
});
W = Math.max.apply(null, nodes.map(n => n.x + n.w)) + 220;
H = Math.max.apply(null, nodes.map(n => n.y + n.h)) + 220;
world.style.width = W + 'px';
world.style.height = H + 'px';

/* district frames */
const ZONES = ['intro', 'tp1', 'tp2', 'concl'].map(key => {
  const list = nodes.filter(n => n.d === key);
  if (!list.length) return null;
  const x1 = Math.min.apply(null, list.map(n => n.x)), y1 = Math.min.apply(null, list.map(n => n.y));
  const x2 = Math.max.apply(null, list.map(n => n.x + n.w)), y2 = Math.max.apply(null, list.map(n => n.y + n.h));
  return {key, x: x1 - 130, y: y1 - 130, w: x2 - x1 + 260, h: y2 - y1 + 260,
          label: DIST[key].tag + '  ' + DIST[key].name};
});
ZONES.forEach(z => {
  if (!z) return;
  const d = document.createElement('div');
  d.className = 'zone';
  d.style.cssText = `left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px`;
  world.appendChild(d);
});

/* minimap */
mm.setAttribute('viewBox', `0 0 ${W} ${H}`);
mm.innerHTML = nodes.map(n => `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="40"
  fill="${n.d === 'tp1' ? 'rgba(227,182,94,.5)' : n.d === 'tp2' ? 'rgba(110,193,255,.5)' : 'rgba(150,180,205,.42)'}"/>`).join('')
  + `<rect id="mmv" fill="rgba(227,182,94,.13)" stroke="#e3b65e" stroke-width="3"/>`;

/* overlay skeletons */
ov.innerHTML = `<path id="ovPath" fill="none" stroke="#e3b65e" stroke-width="1.6" stroke-dasharray="7 7" opacity=".55"/>`
  + nodes.map((n, i) => `<circle class="ovDot" r="4.2" fill="#8fb2cd"/>`).join('')
  + ZONES.filter(Boolean).map(z => `<text class="ovZone" font-size="11" fill="#7f9cb5" letter-spacing="2.4">${z.label}</text>`).join('');
const ovPath = document.getElementById('ovPath');
const ovDots = Array.from(document.querySelectorAll('.ovDot'));
const ovZones = Array.from(document.querySelectorAll('.ovZone'));

/* =========================================================
   5. camera
   ========================================================= */
const view = {x: W / 2, y: H / 2, s: .06};
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function smoothPath(pts) {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || pts[i + 1];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function apply() {
  const vw = innerWidth, vh = innerHeight;
  world.style.transform = `translate(${(vw / 2 - view.x * view.s).toFixed(2)}px,${(vh / 2 - view.y * view.s).toFixed(2)}px) scale(${view.s.toFixed(5)})`;
  drawOverlay();
  const v = document.getElementById('mmv');
  if (v) {
    v.setAttribute('x', view.x - vw / 2 / view.s);
    v.setAttribute('y', view.y - vh / 2 / view.s);
    v.setAttribute('width', vw / view.s);
    v.setAttribute('height', vh / view.s);
  }
}

function drawOverlay() {
  const s = view.s, vw = innerWidth, vh = innerHeight;
  const a = clamp((0.30 - s) / 0.16, 0, 1);
  ov.style.opacity = a.toFixed(3);
  if (a < 0.02) return;
  const px = x => vw / 2 + (x - view.x) * s;
  const py = y => vh / 2 + (y - view.y) * s;
  ovPath.setAttribute('d', smoothPath(nodes.map(n => [px(n.cx), py(n.cy)])));
  ovDots.forEach((c, i) => {
    c.setAttribute('cx', px(nodes[i].cx).toFixed(1));
    c.setAttribute('cy', py(nodes[i].cy).toFixed(1));
    c.setAttribute('r', i === idx ? 7 : 4);
    c.setAttribute('fill', i === idx ? '#e3b65e' : '#8fb2cd');
  });
  ovZones.forEach((el, i) => {
    const z = ZONES.filter(Boolean)[i];
    el.setAttribute('x', px(z.x) + 6);
    el.setAttribute('y', py(z.y) + 22);
  });
}

function setView(v) { view.x = v.x; view.y = v.y; view.s = v.s; apply(); }

function animateTo(keys, durs) {
  cancelAnimationFrame(raf);
  const pts = [Object.assign({}, view)].concat(keys);
  const total = durs.reduce((a, b) => a + b, 0);
  const t0 = performance.now();
  (function step() {
    const t = performance.now() - t0;
    if (t >= total) { setView(pts[pts.length - 1]); return; }
    let acc = 0, i = 0;
    for (; i < durs.length; i++) { if (t < acc + durs[i]) break; acc += durs[i]; }
    if (i >= durs.length) i = durs.length - 1;
    const k = clamp((t - acc) / durs[i], 0, 1);
    const e = (i === 0 && durs.length > 1) ? easeOut(k) : easeInOut(k);
    const A = pts[i], B = pts[i + 1];
    view.s = Math.exp(Math.log(A.s) + (Math.log(B.s) - Math.log(A.s)) * e);
    view.x = A.x + (B.x - A.x) * e;
    view.y = A.y + (B.y - A.y) * e;
    apply();
    raf = requestAnimationFrame(step);
  })();
}

function sync() {
  const n = DATA[idx];
  document.getElementById('dist').textContent = DIST[n.d].name.toUpperCase();
  document.getElementById('crumb').textContent = n.title.replace(/&[a-z]+;/g, "'");
  document.getElementById('counter').innerHTML = `<b>${String(idx + 1).padStart(2, '0')}</b> / ${DATA.length}`;
  document.getElementById('rail').firstElementChild.style.width = ((idx + 1) / DATA.length * 100) + '%';
  document.getElementById('prev').disabled = idx === 0;
  document.getElementById('next').disabled = idx === DATA.length - 1;
  nodes.forEach((x, i) => x.el.classList.toggle('active', i === idx && !overview));
  document.getElementById('btnMap').classList.toggle('on', overview);
  nodes[idx].el.querySelectorAll('.ans').forEach(a => a.classList.remove('show'));
  nodes[idx].el.querySelectorAll('.reveal').forEach(b => b.textContent = 'Reveal answer');
}

function go(n, instant) {
  idx = clamp(n, 0, DATA.length - 1);
  overview = false;
  const node = nodes[idx];
  const s = Math.min(innerWidth * .90 / node.w, innerHeight * .84 / node.h, 1.25);
  const tgt = {x: node.cx, y: node.cy, s};
  const far = Math.hypot(tgt.x - view.x, tgt.y - view.y) > 2700 && view.s > .13 && s > .13;
  if (instant) setView(tgt);
  else if (far) animateTo([{x: (view.x + tgt.x) / 2, y: (view.y + tgt.y) / 2, s: Math.min(view.s, s) * .45}, tgt], [400, 780]);
  else animateTo([tgt], [860]);
  sync();
}

function showMap(instant) {
  overview = true;
  const s = Math.min(innerWidth * .92 / W, innerHeight * .86 / H);
  const tgt = {x: W / 2, y: H / 2, s};
  if (instant) setView(tgt); else animateTo([tgt], [900]);
  sync();
}

/* =========================================================
   6. input
   ========================================================= */
let drag = null, lastDrag = 0;

stage.addEventListener('pointerdown', e => {
  if (e.target.closest('input,button,label,.reveal,.tg')) return;
  drag = {x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: 0};
  stage.classList.add('drag');
  try { stage.setPointerCapture(e.pointerId); } catch (err) {}
});
stage.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
  if (drag.moved > 5) {
    cancelAnimationFrame(raf);
    view.x = drag.vx - dx / view.s;
    view.y = drag.vy - dy / view.s;
    apply();
  }
});
function endDrag() {
  if (drag && drag.moved > 5) lastDrag = Date.now();
  drag = null;
  stage.classList.remove('drag');
}
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);

stage.addEventListener('wheel', e => {
  e.preventDefault();
  cancelAnimationFrame(raf);
  const f = Math.exp(-e.deltaY * 0.0013);
  const s2 = clamp(view.s * f, 0.025, 1.6);
  const wx = view.x + (e.clientX - innerWidth / 2) / view.s;
  const wy = view.y + (e.clientY - innerHeight / 2) / view.s;
  view.s = s2;
  view.x = wx - (e.clientX - innerWidth / 2) / s2;
  view.y = wy - (e.clientY - innerHeight / 2) / s2;
  apply();
}, {passive: false});

document.getElementById('prev').onclick = () => go(idx - 1);
document.getElementById('next').onclick = () => go(idx + 1);
document.getElementById('btnMap').onclick = () => { if (overview) go(idx); else showMap(); };
document.getElementById('btnFull').onclick = () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
  else document.exitFullscreen && document.exitFullscreen();
};

document.addEventListener('keydown', e => {
  if (e.target.closest('input')) return;
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); go(idx + 1); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(idx - 1); }
  else if (e.key === 'o' || e.key === 'O') { overview ? go(idx) : showMap(); }
  else if (e.key === 'f' || e.key === 'F') { document.getElementById('btnFull').click(); }
  else if (e.key === 'Escape' && overview) go(idx);
});

mm.addEventListener('click', e => {
  const r = mm.getBoundingClientRect();
  const wx = (e.clientX - r.left) / r.width * W;
  const wy = (e.clientY - r.top) / r.height * H;
  let best = 0, bd = 1e9;
  nodes.forEach((n, i) => { const d = Math.hypot(n.cx - wx, n.cy - wy); if (d < bd) { bd = d; best = i; } });
  go(best);
});

/* reveal buttons */
nodes.forEach(n => {
  const b = n.el.querySelector('.reveal');
  if (!b) return;
  b.onclick = e => {
    e.stopPropagation();
    const a = n.el.querySelector('.ans');
    const on = a.classList.toggle('show');
    b.textContent = on ? 'Hide answer' : 'Reveal answer';
  };
});

/* simulators */
nodes.forEach(n => {
  const host = n.el.querySelector('.sim');
  if (host) mountSim(host, n.sim);
});

/* resize */
let rt = 0;
addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(() => { overview ? showMap(true) : go(idx, true); }, 140);
});

/* boot: show the whole map, then dive into the cover */
showMap(true);
setTimeout(() => go(0), 620);
