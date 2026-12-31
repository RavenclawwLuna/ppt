/* =========================================================
   4. build the map
   ========================================================= */
const world = document.getElementById('world');
const stage = document.getElementById('stage');
const ov = document.getElementById('overlay');
const mm = document.getElementById('mm');
const nodes = [];
let W = 1000, H = 1000, idx = 0, overview = false, raf = 0;

function nodeMarkup(s, i) {
  const isCover = s.kind.indexOf('cover') === 0;
  const isCheck = s.kind.indexOf('check') === 0;
  const meta = `<div class="meta"><span>${String(i + 1).padStart(2, '0')} / 30</span><span><i>${DIST[s.d].tag}</i> · ${DIST[s.d].name}</span></div>`;
  if (isCover) {
    return `<div class="txt">
        <div class="kicker">${s.kicker}</div>
        <h1>${s.title}</h1>
        <p class="lead">${s.body[0]}</p>
        <div class="tags">${s.tags.map(x => `<span>${x}</span>`).join('')}</div>
      </div>
      <div class="art">${s.dia ? s.dia() : ''}</div>`;
  }
  if (isCheck) {
    return `<div class="txt">
        <div class="kicker">${s.kicker}</div>
        <div class="q">${s.title}</div>
        <button class="reveal">Reveal answer</button>
        <div class="ans">${s.answer}</div>
      </div>${meta}`;
  }
  let art = '';
  if (s.sim) art = `<div class="art"><div class="sim"></div></div>`;
  else if (s.dia) art = `<div class="art">${s.dia()}</div>`;
  return `<div class="txt">
      <div class="kicker">${s.kicker}</div>
      <h2>${s.title}</h2>
      ${s.html || s.body.map(p => `<p>${p}</p>`).join('')}
    </div>${art}${meta}`;
}

DATA.forEach((s, i) => {
  const el = document.createElement('div');
  const isCover = s.kind.indexOf('cover') === 0;
  const isCheck = s.kind.indexOf('check') === 0;
  const cls = ['node', isCover ? 'cover' : (isCheck ? 'check' : 'stop')];
  if (s.kind.indexOf('wide') > -1) cls.push('wide');
  el.className = cls.join(' ');
  el.style.setProperty('--acc', DIST[s.d].acc);
  el.style.left = s.x + 'px';
  el.style.top = s.y + 'px';
  el.style.width = s.w + 'px';
  el.style.minHeight = (isCover ? 1200 : (isCheck ? 860 : 1240)) + 'px';
  el.innerHTML = nodeMarkup(s, i);
  el.addEventListener('click', () => { if (Date.now() - lastDrag > 220) go(i); });
  world.appendChild(el);
  const simHost = el.querySelector('.sim');
  if (simHost) mountSim(simHost, s.sim);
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

/* district bounds (used by the overlay labels) */
const ZONES = ['intro', 'tp1', 'tp2', 'concl'].map(key => {
  const list = nodes.filter(n => n.d === key);
  if (!list.length) return null;
  const x1 = Math.min.apply(null, list.map(n => n.x)), y1 = Math.min.apply(null, list.map(n => n.y));
  const x2 = Math.max.apply(null, list.map(n => n.x + n.w)), y2 = Math.max.apply(null, list.map(n => n.y + n.h));
  return {key, first: list[0], x: x1, y: y1, w: x2 - x1, h: y2 - y1,
          label: DIST[key].tag + '  ' + DIST[key].name};
}).filter(Boolean);

/* minimap */
mm.setAttribute('viewBox', `0 0 ${W} ${H}`);
mm.innerHTML = nodes.map(n => `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="40"
  fill="${n.d === 'tp1' ? 'rgba(227,182,94,.5)' : n.d === 'tp2' ? 'rgba(110,193,255,.5)' : 'rgba(150,180,205,.42)'}"/>`).join('')
  + `<rect id="mmv" fill="rgba(227,182,94,.13)" stroke="#e3b65e" stroke-width="3"/>`;

/* overlay skeletons */
ov.innerHTML = `<path id="ovPath" fill="none" stroke="#e3b65e" stroke-width="1.6" stroke-dasharray="7 7" opacity=".5"/>`
  + nodes.map((n, i) => `<circle class="ovDot" r="4.2" fill="#8fb2cd"/>`).join('')
  + ZONES.map(z => `<text class="ovZone" font-size="10.5" fill="#7f9cb5" letter-spacing="2.4">${z.label}</text>`).join('');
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
    const z = ZONES[i];
    el.setAttribute('x', px(z.first.x).toFixed(1));
    el.setAttribute('y', (py(z.first.y) - 8).toFixed(1));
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
  document.body.classList.toggle('overview', overview);
  nodes[idx].el.querySelectorAll('.ans').forEach(a => a.classList.remove('show'));
  nodes[idx].el.querySelectorAll('.reveal').forEach(b => b.textContent = 'Reveal answer');
}

function go(n, instant) {
  idx = clamp(n, 0, DATA.length - 1);
  overview = false;
  const node = nodes[idx];
  const s = Math.min(innerWidth * .84 / node.w, innerHeight * .76 / node.h, 1.25);
  const tgt = {x: node.cx, y: node.cy, s};
  const far = Math.hypot(tgt.x - view.x, tgt.y - view.y) > 2700 && view.s > .13 && s > .13;
  if (instant) setView(tgt);
  else if (far) animateTo([{x: (view.x + tgt.x) / 2, y: (view.y + tgt.y) / 2, s: Math.min(view.s, s) * .45}, tgt], [400, 780]);
  else animateTo([tgt], [860]);
  sync();
}

function showMap(instant) {
  overview = true;
  const s = Math.min(innerWidth * .94 / W, innerHeight * .84 / H);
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

/* simulators are mounted during the build pass, before measuring */

/* resize */
let rt = 0;
addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(() => { overview ? showMap(true) : go(idx, true); }, 140);
});

/* boot: deep link (#3), overview (#map), or show the map then dive into the cover */
const deep = /^#(\d+)$/.exec(location.hash);
if (deep) {
  showMap(true);
  go(+deep[1], true);
} else if (/^#map$/.test(location.hash)) {
  showMap(true);
} else {
  showMap(true);
  setTimeout(() => go(0), 900);
}
</script>
</body>
</html>
