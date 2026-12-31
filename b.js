/* =========================================================
   EO M370.01 — spatial deck data
   5 × 6 wall · cell pitch 3000 x 1180 · cards 2600 wide
   ========================================================= */
const DIST = {
  intro: {name:'Introduction',                      tag:'01', acc:'#9db4c8'},
  tp1:   {name:'Teaching Point 1 — The System',      tag:'02', acc:'#e3b65e'},
  tp2:   {name:'Teaching Point 2 — The Instruments', tag:'03', acc:'#59c8f4'},
  concl: {name:'Conclusion',                         tag:'04', acc:'#b9a06a'}
};

const DATA = [
  /* ---------- row 0 ---------- */
  {d:'intro', kind:'cover', x:200, y:200, w:2600,
   kicker:'EO M370.01 · 30-minute lesson',
   title:'The Pitot-Static System',
   body:['How does an aircraft use air pressure to tell us its speed and altitude?'],
   tags:['Static pressure','Pitot pressure','Three instruments'],
   dia:()=>svgHero()},

  {d:'intro', kind:'stop', x:3200, y:200, w:2600,
   kicker:'Lesson overview', title:'What we&rsquo;ll cover',
   html:`<div class="agenda">
     <div class="ag"><b>10 min</b><span>How the pitot-static system works</span></div>
     <div class="ag"><b>15 min</b><span>How the three instruments work</span></div>
     <div class="ag"><b>5 min</b><span>Review and questions</span></div>
   </div>`},

  {d:'tp1', kind:'stop', x:6200, y:200, w:2600,
   kicker:'The basics', title:'Two types of pressure',
   html:`<div class="two">
     <div class="tcard"><h3>Static pressure</h3><p>The pressure of the outside air, away from disturbed airflow.</p></div>
     <div class="tcard pitot"><h3>Pitot pressure</h3><p>The pressure created as air enters the tube during forward motion.</p></div>
   </div>`},

  {d:'tp1', kind:'stop', x:9200, y:200, w:2600,
   kicker:'Where static pressure enters', title:'Static vent',
   body:['It is placed where the airflow won&rsquo;t significantly disturb the pressure. Its location varies by aircraft.',
         'It supplies outside air pressure to the static line.'],
   dia:()=>svgStaticVent()},

  {d:'tp1', kind:'stop', x:12200, y:200, w:2600,
   kicker:'Where the pressure goes', title:'Static line',
   body:['A hollow line carries static pressure to all three instruments.',
         'As the aircraft climbs, the pressure in the line decreases.'],
   dia:()=>svgStaticLine()},

  /* ---------- row 1 (right to left) ---------- */
  {d:'tp1', kind:'stop', x:12200, y:1700, w:2600,
   kicker:'Where impact pressure enters', title:'Pitot pressure chamber',
   body:['The pitot tube faces the airflow. Forward motion creates impact pressure at the opening.',
         'It is positioned to minimize disturbance to the airflow.'],
   dia:()=>svgPitot({})},

  {d:'tp1', kind:'stop', x:9200, y:1700, w:2600,
   kicker:'When the aircraft is parked', title:'Pitot tube cover',
   body:['The cover keeps insects and debris out of the opening.',
         'Remove it before takeoff.'],
   dia:()=>svgPitot({cover:true})},

  {d:'tp1', kind:'stop', x:6200, y:1700, w:2600,
   kicker:'Pressure to the airspeed indicator', title:'Pitot line',
   body:['A hollow line carries pitot pressure from the chamber to the airspeed indicator.'],
   dia:()=>svgPitotLine()},

  {d:'tp1', kind:'stop', x:3200, y:1700, w:2600,
   kicker:'A combined design', title:'Pitot-static tube',
   body:['Some aircraft combine the pitot tube and static vent in one unit.',
         'Before flight, check both openings for blockages.'],
   dia:()=>svgPitot({statics:true})},

  {d:'tp1', kind:'stop', x:200, y:1700, w:2600,
   kicker:'Two pressure pathways', title:'How the system works',
   body:['The system carries static and pitot pressure to the instruments.',
         'Only the airspeed indicator uses both. An incorrect reading may point to a blockage in the pitot tube, the static vent, or both.'],
   dia:()=>svgDual()},

  /* ---------- row 2 ---------- */
  {d:'tp1', kind:'check', x:700, y:3200, w:1600,
   kicker:'Confirmation · TP 1', title:'What is the pitot-static system used for?',
   answer:'To operate the instruments that measure and use air pressure.'},

  {d:'tp1', kind:'check', x:3700, y:3200, w:1600,
   kicker:'Confirmation · TP 1', title:'How does a change in static pressure reach the instruments?',
   answer:'Through the static lines.'},

  {d:'tp1', kind:'check', x:6700, y:3200, w:1600,
   kicker:'Confirmation · TP 1', title:'Which instrument measures pitot pressure?',
   answer:'The airspeed indicator. It uses both pitot and static pressure.'},

  {d:'tp2', kind:'stop', x:9200, y:3200, w:2600,
   kicker:'Speed', title:'Airspeed indicator',
   body:['It measures the difference between pitot and static pressure.',
         'The reading is shown in knots, miles per hour, or both.'],
   sim:'asi'},

  {d:'tp2', kind:'stop', x:12200, y:3200, w:2600,
   kicker:'Equal pressures', title:'On the ground',
   body:['In calm air the pressures are equal, and the indicator should read zero.',
         'A strong wind blowing directly into the tube can affect the reading.'],
   dia:()=>svgAsiGround()},

  /* ---------- row 3 (right to left) ---------- */
  {d:'tp2', kind:'stop', x:12200, y:4700, w:2600,
   kicker:'The diaphragm moves', title:'In flight',
   body:['As impact pressure increases, the diaphragm expands. As it decreases, the diaphragm contracts.'],
   dia:()=>svgDiaphragm()},

  {d:'tp2', kind:'stop', x:9200, y:4700, w:2600,
   kicker:'From movement to a reading', title:'The mechanism',
   body:['Gears and shafts transfer the diaphragm&rsquo;s movement to the pointer.'],
   dia:()=>svgMechanism('asi')},

  {d:'tp2', kind:'stop', x:6200, y:4700, w:2600,
   kicker:'Climbing, descending or level', title:'Vertical speed indicator',
   body:['Also called the vertical velocity indicator (VVI), it uses only static pressure to show the direction and rate of vertical movement.'],
   dia:()=>svgVsiDial()},

  {d:'tp2', kind:'stop', x:3200, y:4700, w:2600,
   kicker:'Direct and restricted pressure', title:'Inside the VSI',
   body:['Static pressure enters the diaphragm directly.',
         'The surrounding case receives it through a restricted opening.'],
   dia:()=>svgVsiCase()},

  {d:'tp2', kind:'stop', x:200, y:4700, w:2600,
   kicker:'A temporary pressure difference', title:'VSI in flight',
   body:['During a climb or descent, the pressure difference moves the diaphragm and pointer.',
         'In steady, calibrated level flight, the VSI reads zero.'],
   sim:'vsi'},

  /* ---------- row 4 ---------- */
  {d:'tp2', kind:'stop', x:200, y:6200, w:2600,
   kicker:'Altitude above sea level', title:'Altimeter',
   body:['It uses static pressure. As altitude increases, atmospheric pressure decreases.',
         'The reading is in feet.'],
   sim:'alt'},

  {d:'tp2', kind:'stop', x:3200, y:6200, w:2600,
   kicker:'Sealed aneroid wafers', title:'Inside the altimeter',
   body:['A stack of sealed wafers expands and contracts as pressure changes.',
         'Mechanical linkages transfer this movement to the pointer.'],
   dia:()=>svgAltWafers()},

  {d:'tp2', kind:'stop', x:6200, y:6200, w:2600,
   kicker:'Altimeter settings', title:'Atmospheric pressure errors',
   body:['Weather changes atmospheric pressure.',
         'The altimeter needs to be adjusted whenever the pressure setting changes.'],
   dia:()=>svgAltSetting()},

  {d:'tp2', kind:'stop', x:9200, y:6200, w:2600,
   kicker:'Atmospheric pressure errors', title:'High to low, look out below',
   body:['High to low pressure: actual altitude is lower than indicated.',
         'Low to high pressure: actual altitude is higher than indicated.'],
   dia:()=>svgError()},

  {d:'tp2', kind:'check', x:12700, y:6200, w:1600,
   kicker:'Confirmation · TP 2', title:'What does an airspeed indicator measure?',
   answer:'The difference between pitot and static pressure.'},

  /* ---------- row 5 (right to left) ---------- */
  {d:'tp2', kind:'check', x:12700, y:7700, w:1600,
   kicker:'Confirmation · TP 2', title:'What does a vertical speed indicator measure?',
   answer:'The change in static pressure over time, which indicates the rate of climb or descent.'},

  {d:'tp2', kind:'check', x:9700, y:7700, w:1600,
   kicker:'Confirmation · TP 2', title:'What does an altimeter measure?',
   answer:'Static pressure compared with standard pressure, usually at sea level.'},

  {d:'concl', kind:'check', x:6200, y:7700, w:2600,
   kicker:'Final review · discuss as a group',
   title:'Which instrument measures pitot pressure? Why are pitot tube covers used? What is the difference between a pitot tube and a pitot-static tube?',
   answer:'Airspeed indicator · Prevent blockage when parked · A pitot-static tube combines the pitot tube and the static vent.'},

  {d:'concl', kind:'stop', x:3200, y:7700, w:2600,
   kicker:'Before flight', title:'Safety reminders',
   body:['Never blow into the pitot tube or the static vent; this could damage the instruments.',
         'A certified mechanic should clean blocked openings.'],
   dia:()=>svgSafety()},

  {d:'concl', kind:'stop', x:200, y:7700, w:2600,
   kicker:'Key points', title:'Wrap-up',
   html:`<div class="agenda">
     <div class="ag"><b>1</b><span>Static vent and static line</span></div>
     <div class="ag"><b>2</b><span>Pitot pressure chamber and pitot line</span></div>
     <div class="ag"><b>3</b><span>Airspeed indicator, VSI and altimeter</span></div>
   </div>
   <p style="margin-top:30px;color:var(--gold)">Any questions?</p>`}
];
