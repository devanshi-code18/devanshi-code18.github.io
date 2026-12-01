// Two hand-inked extras, drawn in code so the lines stay clean:
//   src/figures/review-pen.svg            Reviewing: a stack of papers; a pen marks up the top sheet.
//   public/images/logos/flashattention.svg FlashAttention logo mark (a lightning bolt).
// The review figure runs on one SMIL clock: each mark draws in exactly as the nib passes, the pen
// lifts between marks, then the marks fade and the loop restarts. data-hold = a time with every
// mark drawn (Figure.astro pauses there under reduced motion).
//
// Run: node scripts/ink-extra.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const INK = '#111';
const f = (n) => Math.round(n * 10) / 10;
let K = 0;
const r = () => { K += 1; const n = Math.sin(41 * 127.1 + K * 311.7) * 43758.5453; return n - Math.floor(n) - 0.5; };
const TAU = Math.PI * 2;

// one pen stroke a -> b: barely bowed, small overshoot (clean, not scribbly)
function line(ax, ay, bx, by, { over = 0.7, bow = 0.5 } = {}) {
  const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  const s0 = over * (0.3 + (r() + 0.5) * 0.4), s1 = over * (0.4 + (r() + 0.5) * 0.6);
  const sx = ax - ux * s0, sy = ay - uy * s0, ex = bx + ux * s1, ey = by + uy * s1;
  const b = r() * 2 * bow, cx = (sx + ex) / 2 - uy * b, cy = (sy + ey) / 2 + ux * b;
  return `M${f(sx)} ${f(sy)}Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`;
}
const polyD = (pts) => 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L');
const closedD = (pts) => polyD(pts) + 'Z';
const smoothD = (pts) => {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
    d += `Q${f(pts[i][0])} ${f(pts[i][1])} ${f(m[0])} ${f(m[1])}`;
  }
  const l = pts[pts.length - 1];
  return d + `L${f(l[0])} ${f(l[1])}`;
};
const rot = (p, c, a) => { const s = Math.sin(a), co = Math.cos(a), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * co - y * s, c[1] + x * s + y * co]; };
const plen = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

// ---- the stack ----------------------------------------------------------------------------
const X0 = 40, Y0 = 40, W = 200, H = 270, C = [X0 + W / 2, Y0 + H / 2];
const sheetPts = (dx, dy, a) => [[X0, Y0], [X0 + W, Y0], [X0 + W, Y0 + H], [X0, Y0 + H]].map((p) => rot([p[0] + dx, p[1] + dy], [C[0] + dx, C[1] + dy], a));
const sheets = [sheetPts(9, 7, 0.075), sheetPts(-5, 4, -0.04), sheetPts(0, 0, 0)];

const sheetFill = sheets.map(closedD);
const sheetEdges = sheets.map((s) => s.map((p, i) => line(...p, ...s[(i + 1) % 4], { over: 0.5, bow: 0.8 })));
const thin = [];    // text lines
const bold = [];    // titles, headings, chart curve
// top sheet: title, authors, abstract, two columns, one chart
const L = 58, R = 222, MID = 136, RC = 144;
const textLines = [];
bold.push(line(72, 64, 208, 64), line(96, 78, 184, 78));            // title, two lines
textLines.push([110, 94, 170]);                                       // authors
for (const [y, x1] of [[114, 214], [124, 214], [134, 214], [144, 168]]) textLines.push([66, y, x1]); // abstract
bold.push(line(L, 162, 92, 162));                                     // section heading
for (const [y, x1] of [[176, MID], [188, MID], [200, MID], [212, MID], [224, 104]]) textLines.push([L, y, x1]);
bold.push(line(L, 240, 84, 240));
for (const [y, x1] of [[254, MID], [266, MID], [278, MID], [290, 112]]) textLines.push([L, y, x1]);
for (const [y, x1] of [[220, R], [232, R], [244, R], [256, R], [268, R], [280, 180]]) textLines.push([RC, y, x1]);
for (const [x0, y, x1] of textLines) thin.push(line(x0, y, x1, y, { over: 0.5, bow: 0.35 }));
// chart: axes + a curve with one peak
thin.push(line(150, 158, 150, 206, { over: 0.6, bow: 0.3 }), line(150, 206, 220, 206, { over: 0.6, bow: 0.3 }));
const curve = [[154, 201], [166, 197], [177, 189], [187, 177], [194, 167], [198, 165], [203, 169], [210, 177], [218, 182]];
bold.push(smoothD(curve));

// ---- marks (dense polylines the nib follows) ----------------------------------------------
const dense = (pts, step = 1.4) => {
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let k = 1; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
  }
  return out;
};
const ovalPts = (cx, cy, rx, ry, a0, turn = TAU + 0.35) => {
  const n = 70, pts = [];
  for (let k = 0; k <= n; k++) { const a = a0 + turn * k / n, g = 1 + 0.04 * Math.sin(a * 2 + 1); pts.push([cx + Math.cos(a) * rx * g, cy + Math.sin(a) * ry * g]); }
  return pts;
};
const wave = (x0, x1, y, amp, waves) => { const pts = []; const n = 60; for (let k = 0; k <= n; k++) { const t = k / n; pts.push([x0 + (x1 - x0) * t, y + Math.sin(t * waves * TAU) * amp]); } return pts; };
const marks = [
  dense(wave(86, 178, 129.5, 0.5, 2)),                       // underline in the abstract
  ovalPts(113, 188, 22, 7.5, -2.7),                          // circle a phrase
  dense([[64, 217], [94, 207]]),                             // slash through a word
  dense([[93, 220], [97.5, 214.5], [102, 220]]),             // caret
  wave(92, 120, 206, 1.6, 3.5),                              // the inserted word, as a squiggle
  ovalPts(197, 166, 10, 8.5, -2.2),                          // circle the peak
  dense([[224, 228], [229, 228], [229, 272], [224, 272]]),   // margin bracket
  dense([[213, 66], [218.5, 72], [231, 55]]),                // tick by the title
];

// ---- timeline -----------------------------------------------------------------------------
const PW = 72, PH = PW * 166 / 164, LIFT = [3, -5], REST = [234, 302];
const segs = []; let cur = REST;
for (const m of marks) { segs.push({ kind: 't', pts: [cur, m[0]] }); segs.push({ kind: 'd', pts: m }); cur = m[m.length - 1]; }
segs.push({ kind: 't', pts: [cur, REST] });
const route = [REST]; for (const s of segs) route.push(...s.pts.slice(1));
const total = plen(route);

let t = 0.5, acc = 0;
const motion = [[0, 0], [t, 0]];      // [time, keyPoint]
const draws = [];                     // [start, end] per mark
for (const s of segs) {
  const len = plen(s.pts), dur = s.kind === 't' ? Math.max(0.26, len / 240) : Math.max(0.3, len / 115);
  const a = t; t += dur; acc += len; motion.push([t, acc / total]);
  if (s.kind === 'd') { draws.push([a, t]); t += 0.14; motion.push([t, acc / total]); }
}
const allDrawn = draws[draws.length - 1][1];
const hold = t + 0.3, fade0 = t + 1.4, fade1 = fade0 + 0.45, T = fade1 + 0.35;
motion.push([T, 1]);
const kt = (v) => (v / T).toFixed(4);
const lift = [[0, 1]];
for (const [a, b] of draws) lift.push([a - 0.06, 1], [a, 0], [b, 0], [b + 0.06, 1]);
lift.push([T, 1]);

// ---- assemble -----------------------------------------------------------------------------
const pts = [...sheets.flat()];
for (const p of route) pts.push([p[0], p[1] - PH + LIFT[1]], [p[0] + PW + LIFT[0], p[1]]);
const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), pad = 4;
const vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + 2 * pad, Math.max(...ys) - Math.min(...ys) + 2 * pad].map(f);

const dur = `${T.toFixed(2)}s`, rep = 'repeatCount="indefinite"';
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" aria-hidden="true" focusable="false" data-smil="1" data-hold="${(hold + 0.2).toFixed(2)}">`;
// sheets back to front: paper, then its outline
for (let i = 0; i < 3; i++) {
  svg += `<path d="${sheetFill[i]}" fill="#fff"/>`;
  svg += `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">${sheetEdges[i].map((d) => `<path d="${d}"/>`).join('')}</g>`;
}
svg += `<g fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">`;
svg += `<g stroke-width="1.5">${thin.map((d) => `<path d="${d}"/>`).join('')}</g>`;
svg += `<g stroke-width="3">${bold.map((d) => `<path d="${d}"/>`).join('')}</g></g>`;
svg += `<g fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">`;
svg += `<animate attributeName="opacity" dur="${dur}" ${rep} keyTimes="0;${kt(fade0)};${kt(fade1)};1" values="1;1;0;0"/>`;
marks.forEach((m, i) => {
  const [a, b] = draws[i];
  svg += `<path d="${polyD(m)}" pathLength="1" stroke-dasharray="1 1.1" stroke-dashoffset="1.02"><animate attributeName="stroke-dashoffset" dur="${dur}" ${rep} calcMode="linear" keyTimes="0;${kt(a)};${kt(b)};1" values="1.02;1.02;0;0"/></path>`;
});
svg += `</g>`;
svg += `<g><animateMotion dur="${dur}" ${rep} calcMode="linear" keyTimes="${motion.map((m) => kt(m[0])).join(';')}" keyPoints="${motion.map((m) => m[1].toFixed(4)).join(';')}" path="${polyD(route)}"/>`;
svg += `<g><animateTransform attributeName="transform" type="translate" dur="${dur}" ${rep} keyTimes="${lift.map((l) => kt(l[0])).join(';')}" values="${lift.map((l) => (l[1] ? LIFT.join(' ') : '0 0')).join(';')}"/>`;
svg += `<image href="/images/fig/review-pen.png" x="0" y="${f(-PH)}" width="${PW}" height="${f(PH)}"/></g></g></svg>\n`;
fs.writeFileSync(path.join(ROOT, 'src/figures/review-pen.svg'), svg);
console.log(`review-pen.svg loop ${T.toFixed(2)}s, all marks by ${allDrawn.toFixed(2)}s, viewBox ${vb.join(' ')}, ${svg.length} bytes`);

// ---- FlashAttention logo: a lightning bolt outline + two spark ticks (like the vLLM mark) ---
K = 900;
const bolt = [[58, 10], [80, 10], [61, 46], [82, 46], [40, 103], [52, 61], [31, 61]];
let logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 112" width="112" height="112"><rect width="112" height="112" fill="#fff"/><g fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">`;
for (let i = 0; i < bolt.length; i++) logo += `<path d="${line(...bolt[i], ...bolt[(i + 1) % bolt.length], { over: 1.4, bow: 0.9 })}"/>`;
logo += `<path d="${line(17, 24, 25, 31, { over: 0.4, bow: 0.3 })}"/><path d="${line(12, 36, 20, 41, { over: 0.4, bow: 0.3 })}"/>`;
logo += `</g></svg>\n`;
fs.writeFileSync(path.join(ROOT, 'public/images/logos/flashattention.svg'), logo);
console.log('flashattention.svg written');

// ---- Open source card: bit-exact on-policy RL ---------------------------------------------
// A die (the sampler) and a dumbbell (the trainer) on one loop of arrows; between them two
// log-prob curves, one dashed, slide together until they are one line, then a tick. Loops.
K = 1700;
{
  const T = 6, kt2 = (v) => (v / T).toFixed(4), rep2 = 'repeatCount="indefinite"';
  const g = [];
  // die: rounded square + five pips
  const DX = 128, DY = 236, DS = 108, rr = 16;
  const die = [];
  die.push(`<rect x="${DX - DS / 2}" y="${DY - DS / 2}" width="${DS}" height="${DS}" rx="${rr}" fill="#fff"/>`);
  for (const [a, b] of [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]]) die.push(`<circle cx="${DX + a * 28}" cy="${DY + b * 28}" r="8.5" fill="${INK}" stroke="none"/>`);
  g.push(`<g><animateTransform attributeName="transform" type="rotate" dur="3s" ${rep2} calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" keyTimes="0;0.5;1" values="-7 ${DX} ${DY};7 ${DX} ${DY};-7 ${DX} ${DY}"/>${die.join('')}</g>`);
  // dumbbell: bar + two plates a side, lifts and lowers
  const BX = 600, BY = 236, bb = [];
  bb.push(`<rect x="${BX - 62}" y="${BY - 5}" width="124" height="10" rx="4" fill="#fff"/>`);
  for (const s of [-1, 1]) {
    bb.push(`<rect x="${BX + s * 40 - 13}" y="${BY - 46}" width="26" height="92" rx="7" fill="#fff"/>`);
    bb.push(`<rect x="${BX + s * 62 - 9}" y="${BY - 32}" width="18" height="64" rx="5" fill="#fff"/>`);
  }
  g.push(`<g><animateTransform attributeName="transform" type="translate" dur="3s" ${rep2} calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" keyTimes="0;0.5;1" values="0 6;0 -10;0 6"/>${bb.join('')}</g>`);
  // the loop: sampler -> trainer over the top, trainer -> sampler underneath, a token riding each
  const top = 'M190 168 Q364 52 538 168', bot = 'M538 312 Q364 428 190 312';
  const head = (x, y, a) => { const L = 16, w = 0.5; return `M${f(x - L * Math.cos(a - w))} ${f(y - L * Math.sin(a - w))}L${x} ${y}L${f(x - L * Math.cos(a + w))} ${f(y - L * Math.sin(a + w))}`; };
  g.push(`<path d="${top}"/><path d="${head(538, 168, Math.atan2(168 - 110, 538 - 451))}"/>`);
  g.push(`<path d="${bot}"/><path d="${head(190, 312, Math.atan2(312 - 370, 190 - 277))}"/>`);
  for (const [p, d0] of [[top, 0], [bot, -1.5]]) g.push(`<rect x="-7" y="-7" width="14" height="14" rx="2" fill="${INK}" stroke="none"><animateMotion dur="3s" begin="${d0}s" ${rep2} path="${p}"/></rect>`);
  // two log-prob curves: A solid; B dashed, offset and different, then exactly A
  const N = 44, x0 = 262, x1 = 466, A = [], B = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, x = x0 + (x1 - x0) * t;
    const y = 246 - 22 * Math.sin(t * 5.1 + 0.4) * Math.exp(-t * 0.6) - 9 * Math.sin(t * 13.3) - 10 * t;
    A.push([x, y]); B.push([x, y + 20 + 7 * Math.sin(t * 9.7 + 1.1) + 4 * Math.sin(t * 23)]);
  }
  const dA = polyD(A), dB = polyD(B);
  g.push(`<path d="${dA}"/>`);
  g.push(`<path d="${dB}" stroke-dasharray="11 8"><animate attributeName="d" dur="${T}s" ${rep2} keyTimes="0;${kt2(1)};${kt2(2.2)};${kt2(5.6)};${kt2(5.601)};1" values="${dB};${dB};${dA};${dA};${dB};${dB}" calcMode="spline" keySplines="0 0 1 1;0.45 0 0.3 1;0 0 1 1;0 0 1 1;0 0 1 1"/><animate attributeName="opacity" dur="${T}s" ${rep2} keyTimes="0;${kt2(5.2)};${kt2(5.6)};${kt2(5.62)};1" values="1;1;0;0;1"/></path>`);
  // tick once they are one line
  const tick = polyD(dense([[436, 180], [446, 191], [466, 166]]));
  g.push(`<path d="${tick}" pathLength="1" stroke-dasharray="1 1.1" stroke-dashoffset="1.02" stroke-width="4"><animate attributeName="stroke-dashoffset" dur="${T}s" ${rep2} keyTimes="0;${kt2(2.4)};${kt2(2.8)};1" values="1.02;1.02;0;0"/><animate attributeName="opacity" dur="${T}s" ${rep2} keyTimes="0;${kt2(5.2)};${kt2(5.6)};1" values="1;1;0;0"/></path>`);
  const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480" aria-hidden="true" focusable="false" data-smil="1" data-hold="3.5"><g transform="translate(364 240) scale(1.12) translate(-364 -240)" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${g.join('')}</g></svg>\n`;
  fs.writeFileSync(path.join(ROOT, 'src/figures/rl-match.svg'), out);
  console.log('rl-match.svg written', out.length, 'bytes');
}
