const A = (cx, cy, rx, ry, a0, a1, n = 14) => Array.from({ length: n + 1 }, (_, i) => {
  const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
});
const BASE = {
  A: [[[0,1],[.5,0],[1,1]], [[.2,.65],[.8,.65]]],
  B: [[[0,0],[0,1]], [[0,0],[.5,0],...A(.5,.25,.4,.25,-90,90),[0,.5]], [[0,.5],[.55,.5],...A(.55,.75,.45,.25,-90,90),[0,1]]],
  C: [A(.5,.5,.5,.5,40,320)],
  D: [[[0,0],[0,1]], [[0,0],[.45,0],...A(.45,.5,.55,.5,-90,90),[0,1]]],
  E: [[[1,0],[0,0],[0,1],[1,1]], [[0,.5],[.8,.5]]],
  F: [[[1,0],[0,0],[0,1]], [[0,.5],[.8,.5]]],
  G: [[...A(.5,.5,.5,.5,320,0),[.55,.5]]],
  H: [[[0,0],[0,1]], [[1,0],[1,1]], [[0,.5],[1,.5]]],
  I: [[[.2,0],[.8,0]], [[.5,0],[.5,1]], [[.2,1],[.8,1]]],
  J: [[[.8,0],[.8,.7],...A(.45,.7,.35,.3,0,180)]],
  K: [[[0,0],[0,1]], [[1,0],[0,.55]], [[.3,.4],[1,1]]],
  L: [[[0,0],[0,1],[1,1]]],
  M: [[[0,1],[0,0],[.5,.6],[1,0],[1,1]]],
  N: [[[0,1],[0,0],[1,1],[1,0]]],
  O: [A(.5,.5,.5,.5,0,360,20)],
  P: [[[0,1],[0,0]], [[0,0],[.5,0],...A(.5,.27,.5,.27,-90,90),[0,.54]]],
  Q: [A(.5,.5,.5,.5,0,360,20), [[.6,.65],[1,1]]],
  R: [[[0,1],[0,0]], [[0,0],[.5,0],...A(.5,.27,.5,.27,-90,90),[0,.54]], [[.45,.54],[1,1]]],
  S: [[...A(.5,.25,.5,.25,330,90),...A(.5,.75,.5,.25,270,510)]],
  T: [[[0,0],[1,0]], [[.5,0],[.5,1]]],
  U: [[[0,0],...A(.5,.65,.5,.35,180,0),[1,0]]],
  V: [[[0,0],[.5,1],[1,0]]],
  W: [[[0,0],[.25,1],[.5,.4],[.75,1],[1,0]]],
  X: [[[0,0],[1,1]], [[1,0],[0,1]]],
  Y: [[[0,0],[.5,.5],[1,0]], [[.5,.5],[.5,1]]],
  Z: [[[0,0],[1,0],[0,1],[1,1]]],

  '0': [A(.5,.5,.38,.5,0,360,20)],
  '1': [[[.25,.2],[.55,0],[.55,1]], [[.25,1],[.85,1]]],
  '2': [[...A(.5,.28,.48,.28,180,380,12),[0,1],[1,1]]],
  '3': [[...A(.45,.25,.5,.25,-150,90),...A(.45,.75,.5,.25,-90,150)]],
  '4': [[[.75,1],[.75,0],[0,.7],[1,.7]]],
  '5': [[[.95,0],[.1,0],[.05,.45],...A(.48,.7,.52,.3,-120,140)]],
  '6': [A(.5,.68,.5,.32,0,360,18), [[0,.68],...A(.5,.5,.5,.5,180,265,8),[.9,.05]]],
  '7': [[[0,0],[1,0],[.35,1]]],
  '8': [A(.5,.26,.42,.26,0,360,16), A(.5,.74,.5,.26,0,360,16)],
  '9': [A(.5,.32,.5,.32,0,360,18), [[1,.32],[1,.55],...A(.5,.5,.5,.5,0,85,8),[.1,.95]]],

  '.': [[[.5,.96],[.5,1]]],
  ',': [[[.5,.96],[.5,1.02],[.35,1.2]]],
  '!': [[[.5,0],[.5,.65]], [[.5,.96],[.5,1]]],
  '?': [[...A(.5,.27,.45,.27,180,450),[.5,.7]], [[.5,.96],[.5,1]]],
  "'": [[[.5,0],[.5,.25]]],
  '"': [[[.3,0],[.3,.25]], [[.7,0],[.7,.25]]],
  '-': [[[.15,.5],[.85,.5]]],
  ':': [[[.5,.3],[.5,.34]], [[.5,.96],[.5,1]]],
  ';': [[[.5,.3],[.5,.34]], [[.5,.96],[.5,1.02],[.35,1.2]]],
  '(': [A(.95,.5,.55,.62,230,130,10)],
  ')': [A(.05,.5,.55,.62,-50,50,10)],
  '[': [[[.8,0],[.3,0],[.3,1],[.8,1]]],
  ']': [[[.2,0],[.7,0],[.7,1],[.2,1]]],
  '{': [[[.8,0],[.55,.05],[.5,.2],[.5,.4],[.3,.5],[.5,.6],[.5,.8],[.55,.95],[.8,1]]],
  '}': [[[.2,0],[.45,.05],[.5,.2],[.5,.4],[.7,.5],[.5,.6],[.5,.8],[.45,.95],[.2,1]]],
  '/': [[[.9,0],[.1,1]]],
  '\\': [[[.1,0],[.9,1]]],
  '&': [[[.95,1],[.15,.3],[.2,.08],[.4,0],[.6,.08],[.65,.3],[.1,.7],[.05,.88],[.25,1],[.5,.98],[.75,.8],[.9,.55]]],
  '@': [A(.5,.5,.5,.5,30,330,20), A(.5,.5,.2,.2,0,360,12), [[.7,.35],[.7,.65],[.9,.65]]],
  '#': [[[.35,0],[.25,1]], [[.75,0],[.65,1]], [[.05,.35],[.95,.35]], [[.05,.7],[.95,.7]]],
  '$': [[...A(.5,.3,.45,.2,330,90),...A(.5,.7,.45,.2,270,510)], [[.5,0],[.5,1]]],
  '%': [[[.9,0],[.1,1]], A(.22,.2,.17,.17,0,360,10), A(.78,.8,.17,.17,0,360,10)],
  '*': [[[.5,.15],[.5,.65]], [[.25,.28],[.75,.52]], [[.75,.28],[.25,.52]]],
  '+': [[[.5,.25],[.5,.75]], [[.2,.5],[.8,.5]]],
  '=': [[[.15,.35],[.85,.35]], [[.15,.65],[.85,.65]]],
  '_': [[[0,1.05],[1,1.05]]],
  '<': [[[.85,.2],[.15,.5],[.85,.8]]],
  '>': [[[.15,.2],[.85,.5],[.15,.8]]],
  '^': [[[.15,.35],[.5,0],[.85,.35]]],
  '~': [[[.05,.55],[.2,.4],[.35,.35],[.5,.45],[.65,.6],[.8,.65],[.95,.5]]],
  '`': [[[.35,0],[.55,.2]]],
  '|': [[[.5,-.05],[.5,1.1]]],
};
const clone = o => JSON.parse(JSON.stringify(o));
const GL = clone(BASE);

const $ = id => document.getElementById(id);
const H = 64, PAD = 22, LETTERS = Object.keys(BASE).filter(k => /[A-Z0-9]/.test(k));
const rng32 = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const show = (src, dst) => { dst.width = src.width; dst.height = src.height; dst.getContext('2d').drawImage(src, 0, 0); };
const st = m => $('st').textContent = m;
const ALLOWED = new Set([...Object.keys(BASE), ' ']);
const clean = s => [...s.toUpperCase()].filter(c => ALLOWED.has(c)).join('').replace(/\s+/g, ' ').trim();
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] !== b[j-1]));
  return d[a.length][b.length];
}
const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);

const O = { thick: 7, width: .7, space: .3, res: 16, blur: .6, noise: 25, tilt: 4 };
const SL = [['thick','Stroke thickness',2,16,1],['width','Letter width',.4,1.1,.05],['space','Letter spacing',0,.8,.05],
  ['res','Camera detail (px tall per letter)',8,40,1],['blur','Blur',0,3,.1],['noise','Noise',0,60,1],['tilt','Max tilt (deg)',0,10,.5]];
SL.forEach(([k, name, min, max, step]) => {
  const l = document.createElement('label');
  l.innerHTML = `${name}: <b id="v_${k}">${O[k]}</b><input type="range" min="${min}" max="${max}" step="${step}" value="${O[k]}">`;
  l.querySelector('input').oninput = e => { O[k] = +e.target.value; $('v_' + k).textContent = O[k]; refresh(); };
  $('sliders').append(l);
});

function renderText(t, o = O, T = GL) {
  const wd = H * o.width, adv = wd + H * o.space;
  const total = [...t].reduce((s, ch) => s + (ch === ' ' ? adv * .7 : adv), 0);
  const c = mk(Math.max(40, Math.ceil(total + 2 * PAD - H * o.space)), H + 2 * PAD), g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = '#000'; g.lineWidth = o.thick; g.lineCap = g.lineJoin = 'round';
  let x = PAD;
  for (const ch of t) {
    if (ch === ' ') { x += adv * .7; continue; }
    (T[ch] || []).forEach(s => { g.beginPath(); s.forEach(([px, py], i) => g[i ? 'lineTo' : 'moveTo'](x + px * wd, PAD + py * H)); g.stroke(); });
    x += adv;
  }
  return c;
}
function renderSystem(t) {
  const g0 = mk(1, 1).getContext('2d'), f = `${H / .716}px Arial, Helvetica, sans-serif`;
  g0.font = f;
  const c = mk(Math.ceil(g0.measureText(t).width + 2 * PAD), H + 2 * PAD), g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = '#000'; g.font = f; g.fillText(t, PAD, PAD + H);
  return c;
}
function degrade(src, o, rnd) {
  const s = o.res / H, w = Math.max(8, Math.round(src.width * s)), h = Math.max(8, Math.round(src.height * s));
  const lo = mk(w, h), x = lo.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
  x.translate(w / 2, h / 2); x.rotate((rnd() * 2 - 1) * o.tilt * Math.PI / 180); x.scale(s, s);
  x.drawImage(src, -src.width / 2, -src.height / 2); x.setTransform(1, 0, 0, 1, 0, 0);
  const d = x.getImageData(0, 0, w, h);
  for (let i = 0; i < d.data.length; i += 4) { const n = (rnd() - .5) * 2 * o.noise; for (let k = 0; k < 3; k++) d.data[i + k] += n; }
  x.putImageData(d, 0, 0);
  const out = mk(src.width, src.height), g = out.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, out.width, out.height);
  g.imageSmoothingEnabled = true; g.filter = `blur(${o.blur / s}px)`;
  g.drawImage(lo, 0, 0, out.width, out.height);
  return out;
}
const text = () => clean($('text').value);
function refresh() { const c = renderText(text()); show(c, $('clean')); show(degrade(c, O, rng32(seed)), $('deg')); show(c, $('evtext')); } /*show(c, $('evtext')); drawChart(); }*/
let seed = 1;
// function drawChart() {
//   const keys = Object.keys(BASE), rows = [];
//   for (let i = 0; i < keys.length; i += 13) rows.push(renderText(keys.slice(i, i + 13).join(''), O));
//   const c = $('chart'), g = c.getContext('2d'), rh = rows[0].height;
//   c.width = Math.max(...rows.map(r => r.width)); c.height = rows.length * rh;
//   g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); rows.forEach((r, i) => g.drawImage(r, 0, i * rh));
// }

let worker, curPsm;
async function read(canvas, psm) {
  if (!worker) { st('Loading OCR engine (first run downloads ~10 MB)...'); worker = await Tesseract.createWorker('eng'); }
  if (curPsm !== psm) { await worker.setParameters({ tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789' + (psm === '10' ? '' : ".,!?'-:;()"), tessedit_pageseg_mode: psm }); curPsm = psm; }
  const r = await worker.recognize(canvas);
  st(''); return clean(r.data.text);
}

const FAM = { Original: clone(BASE) };
function famMenu(sel) { $('fam').innerHTML = ''; Object.keys(FAM).forEach(k => $('fam').add(new Option(k, k))); if (sel) $('fam').value = sel; }
const evoLetter = () => $('letter').value === 'ALL' ? 'A' : $('letter').value;
$('fam').onchange = () => { const f = clone(FAM[$('fam').value]); LETTERS.forEach(l => GL[l] = f[l]); refresh(); drawEvo(evoLetter()); };
$('save').onclick = () => {
  const n = $('famname').value.trim() || 'family-' + Object.keys(FAM).length;
  FAM[n] = clone(GL); famMenu(n); $('eout').textContent += `\nSaved "${n}". Pick it in section 1, or compare it in section 2.`;
};

$('machine').onclick = async () => {
  const t = text(); if (!t) return;
  const cands = [['Arial (control)', () => renderSystem(t)], ...Object.entries(FAM).map(([k, v]) => [k, () => renderText(t, O, v)])];
  if (JSON.stringify(GL) !== JSON.stringify(FAM[$('fam').value])) cands.push(['Current (unsaved)', () => renderText(t, O, GL)]);
  const out = [];
  for (const [name, mkc] of cands) {
    const s = [], seen = [];
    for (let i = 0; i < 5; i++) {
      $('mout').textContent = out.join('\n\n') + `\n\nTesting ${name} (${i + 1}/5)...`;
      const r = await read(degrade(mkc(), O, rng32(i + 1)), '7'); s.push(sim(r, t)); seen.push(r || '-');
    }
    out.push(`${name}: ${(100 * s.reduce((x, y) => x + y, 0) / 5).toFixed(0)}% character accuracy\nread as: ${seen.join(' | ')}`);
  }
  $('mout').textContent = out.join('\n\n');
};

$('letter').add(new Option('All letters and digits', 'ALL')); LETTERS.forEach(l => $('letter').add(new Option(l, l)));
const dev = (s, b) => { let t = 0, n = 0; s.forEach((k, i) => k.forEach((p, j) => { t += Math.hypot(p[0] - b[i][j][0], p[1] - b[i][j][1]); n++; })); return t / n; };
const mutate = s => s.map(k => k.map(([x, y]) => [Math.min(1, Math.max(0, x + (Math.random() < .3 ? (Math.random() - .5) * .14 : 0))), Math.min(1, Math.max(0, y + (Math.random() < .3 ? (Math.random() - .5) * .14 : 0)))]));
async function score(s, ch, n = 6) {
  let h = 0; const guesses = [];
  for (let i = 0; i < n; i++) { const r = await read(degrade(renderText(ch, O, { [ch]: s }), O, rng32(50 + i)), '10'); h += r === ch; guesses.push(r || '?'); }
  return { acc: h / n, guesses };
}
function drawEvo(ch) {
  const a = renderText(ch, O, { [ch]: BASE[ch] }), b = renderText(ch, O, { [ch]: GL[ch] }), c = $('evo');
  c.width = a.width * 2; c.height = a.height; const g = c.getContext('2d'); g.drawImage(a, 0, 0); g.drawImage(b, a.width, 0);
}
let stop = false;
$('lam').oninput = () => $('lamv').textContent = $('lam').value;
$('letter').onchange = () => drawEvo(evoLetter());
$('reset').onclick = () => {
  (($('letter').value === 'ALL') ? LETTERS : [$('letter').value]).forEach(l => GL[l] = clone(BASE[l]));
  drawEvo(evoLetter()); refresh();
};
$('stop').onclick = () => stop = true;
$('evolve').onclick = async () => {
  const lam = +$('lam').value, gens = +$('gens').value, list = $('letter').value === 'ALL' ? LETTERS : [$('letter').value];
  stop = false; $('prog').max = list.length * gens; $('prog').value = 0; let step = 0;
  for (const ch of list) {
    if (stop) break;
    let best = clone(GL[ch]), r = await score(best, ch), acc = r.acc, guesses = r.guesses, fit = acc - lam * dev(best, BASE[ch]), kept = 0;
    const start = acc;
    for (let g = 1; g <= gens && !stop; g++) {
      for (let k = 0; k < 3 && !stop; k++) {
        const cand = mutate(best), s = await score(cand, ch), f = s.acc - lam * dev(cand, BASE[ch]);
        if (f > fit) { best = cand; acc = s.acc; guesses = s.guesses; fit = f; kept++; GL[ch] = clone(best); }
      }
      $('prog').value = ++step;
      $('eout').textContent = `Letter ${ch}, generation ${g}/${gens}\nOCR right ${Math.round(start * 6)}/6 at the start, ${Math.round(acc * 6)}/6 now\n` +
        `Changes kept: ${kept}   Drift from normal shape: ${dev(best, BASE[ch]).toFixed(2)}\nOCR's latest guesses: ${guesses.join(' ')}`;
      drawEvo(ch); refresh();
    }
    step = Math.max(step, list.indexOf(ch) * gens + gens); $('prog').value = step;
  }
  $('eout').textContent += '\n\nDone. Check your phrase below, then save this alphabet as a family.';
};

const WORDS = ['CAT','SUN','INK','ZIP','FOX','JAM','MOON','TYPE','SIGN','FONT','LINE','WAVE','SCAN','CODE','BLUR','RAIN','SHOP','BOLD','KERN','QUIZ','JAZZ',
  'GLYPH','PIXEL','LIGHT','SERIF','STONE','CURVE','BRUSH','FRAME','LETTER','SCRIPT','SHADOW','CAMERA','BITMAP','WEIGHT','PRINTER','VECTOR','MACHINE','CAPTION','BRIGHT',
  'ALPHABET','TYPEFACE','SCANNING','GRAPHICS','MONOSPACE','RECOGNIZE','ASCENDERS','SCREENSHOT','TYPOGRAPHY','LETTERFORM','GOOD MORNING','EXIT ONLY','MACHINE EYES','QUICK FOX','2026','ROOM 101','HELLO!','WHY?','NO. 7','ROUTE 66','CALL 911','SAY: HI'];
let deck = [], items = [], idx = 0, ans = [];
const draw = n => { const o = []; while (o.length < n) { if (!deck.length) deck = [...WORDS].sort(() => Math.random() - .5); o.push(deck.pop()); } return o; };
$('hstart').onclick = () => {
  items = draw(+$('hn').value).map((w, i) => ({ w, img: degrade(renderText(w), O, rng32(100 + i)) }));
  idx = 0; ans = []; $('harea').hidden = false; $('hout').textContent = ''; nextItem();
};
function nextItem() { show(items[idx].img, $('hcan')); $('hcount').textContent = `${idx + 1}/${items.length}`; $('hin').value = ''; $('hin').focus(); }
$('hin').onkeydown = async e => {
  if (e.key !== 'Enter') return;
  ans.push(clean($('hin').value)); idx++;
  if (idx < items.length) return nextItem();
  $('harea').hidden = true; $('hout').textContent = 'Scoring (the machine is reading the same images)...';
  const rows = [], res = [];
  for (let i = 0; i < items.length; i++) {
    const w = items[i].w, m = await read(items[i].img, '7');
    res.push({ n: w.replace(/ /g, '').length, h: sim(ans[i], w), m: sim(m, w) });
    rows.push(`${w.padEnd(13)} you: ${(ans[i] || '-').padEnd(13)} machine: ${m || '-'}`);
  }
  const avg = (a, k) => a.length ? (100 * a.reduce((s, x) => s + x[k], 0) / a.length).toFixed(0) + '%' : 'n/a';
  const grp = [['3-4 letters', r => r.n <= 4], ['5-7 letters', r => r.n >= 5 && r.n <= 7], ['8+ letters', r => r.n >= 8]]
    .map(([l, f]) => { const g = res.filter(f); return `${l.padEnd(12)} you ${avg(g, 'h')}   machine ${avg(g, 'm')}   (${g.length} words)`; });
  $('hout').textContent = `Overall: you ${avg(res, 'h')}, machine ${avg(res, 'm')}\n\nBy word length\n` + grp.join('\n') + '\n\n' + rows.join('\n');
};

const dl = (href, name) => { const a = document.createElement('a'); a.href = href; a.download = name; a.click(); };
$('png').onclick = () => dl($('clean').toDataURL(), 'machine-eyes.png');
$('json').onclick = () => dl(URL.createObjectURL(new Blob([JSON.stringify(GL)], { type: 'application/json' })), 'glyphs.json');
$('newdeg').onclick = () => { seed = Math.floor(Math.random() * 1e6); refresh(); };
$('text').oninput = refresh;
famMenu('Original'); refresh(); drawEvo('A');
$('otf').onclick = async () => {
  try {
    const nm = 'Machine Eyes ' + ($('famname').value.trim() || $('fam').value), buf = buildFont(GL, O, nm).toArrayBuffer();
    dl(URL.createObjectURL(new Blob([buf], { type: 'font/otf' })), nm.replace(/ /g, '-') + '.otf');
    const id = 'MEPreview' + Date.now(), ff = new FontFace(id, buf); await ff.load(); document.fonts.add(ff);
    $('fprev').style.fontFamily = `"${id}"`;
  } catch (err) { st('Font export failed: ' + err.message); }
};