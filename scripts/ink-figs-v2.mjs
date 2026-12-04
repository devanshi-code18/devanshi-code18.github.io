// Draws two wordless ink figures (src/figures/review-stack.svg, src/figures/judge-lens.svg) and
// turns the raster repository logos into ink on a transparent ground (so dark ink shows no box).
// Strokes use currentColor and sheet faces var(--bg), so both figures work in light and dark ink.
// Run: node scripts/ink-figs-v2.mjs
import { writeFileSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const rnd = (k) => { const n = Math.sin(k * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) - 0.5; };
const f = (n) => n.toFixed(1);
let K = 11;
const j = (a) => rnd(K += 1) * a;
// one bowed, slightly overshooting pen stroke
const seg = (x0, y0, x1, y1, bow = 1.6) => {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, b = j(bow * 2);
  return `M${f(x0 - ux * 1.2)} ${f(y0 - uy * 1.2)}Q${f((x0 + x1) / 2 - uy * b)} ${f((y0 + y1) / 2 + ux * b)} ${f(x1 + ux * 1.6)} ${f(y1 + uy * 1.6)}`;
};
const quad = (P, bow = 1.4) => P.map((p, i) => seg(...p, ...P[(i + 1) % P.length], bow)).join('');
const poly = (P) => 'M' + P.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z';
// a few scribbled lines of "text" inside a sheet
const scribble = (x0, y0, w, n, gap = 7) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const y = y0 + i * gap, len = w * (i === n - 1 ? 0.55 : 0.8 + rnd(K += 1) * 0.3);
    let s = `M${f(x0)} ${f(y + j(0.8))}`;
    for (let x = x0 + 5; x < x0 + len; x += 5) s += `L${f(x)} ${f(y + j(1.8))}`;
    d += s;
  }
  return d;
};

// ---- reviewing: a thick, messy stack of papers; sheets peel off the top and fly away -------------
{
  K = 21;
  let out = '';
  const N = 17, base = 214;
  for (let k = 0; k < N; k++) {
    const y = base - k * 6.2 + j(1), lx = 34 + j(9), rx = 186 + j(9), t = 5.6;
    const P = [[lx, y - t], [rx, y - t + j(1.4)], [rx + j(1.5), y], [lx + j(1.5), y]];
    out += `<path class="sh" d="${poly(P)}"/><path d="${seg(lx, y, rx, y + j(1.2), 1)}"/>`;
    if (k % 3 === 0) out += `<path class="thin" d="${seg(lx + 2, y - t * 0.5, rx - 3, y - t * 0.5 + j(1), 0.6)}"/>`;
  }
  // the sides of the stack, a little ragged
  const topY = base - N * 6.2;
  out += `<path d="${seg(34, base, 30 + j(3), topY, 2)}"/><path d="${seg(186, base, 190 + j(3), topY, 2)}"/>`;
  out += `<path d="${seg(20, base + 6, 204, base + 6, 1.2)}"/>`;
  // the top sheet, seen a little from above
  const T = [[42, topY - 24], [184, topY - 27], [192, topY + 1], [32, topY + 2]];
  out += `<path class="sh" d="${poly(T)}"/><path d="${quad(T)}"/><path class="thin" d="${scribble(52, topY - 16, 120, 3, 6)}"/>`;
  // flying sheets: they start on the top sheet and blow off up and to the right
  const flyer = (cls, k) => {
    K = 300 + k * 37;
    const Q = [[50 + j(3), topY - 50], [150 + j(3), topY - 56], [156 + j(3), topY - 8], [44 + j(3), topY - 3]];
    return `<g class="fly ${cls}"><path class="sh" d="${poly(Q)}"/><path d="${quad(Q, 1.2)}"/><path class="thin" d="${scribble(58, topY - 42, 86, 4, 8)}"/><path class="thin" d="${seg(122, topY - 18, 140, topY - 30, 0.4)}M${f(128)} ${f(topY - 22)}l5 4"/></g>`;
  };
  out += flyer('f1', 1) + flyer('f2', 2) + flyer('f3', 3);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 ${f(topY - 64)} 210 ${f(base - topY + 76)}" aria-hidden="true" focusable="false" class="ink2">${out}</svg>\n`;
  writeFileSync(new URL('../src/figures/review-stack.svg', import.meta.url), svg);
}

// ---- judging: three project cards; a magnifying glass looks over each; one gets a star --------
{
  K = 501;
  let out = '';
  const cards = [[16, 92], [94, 88], [172, 92]], W = 60, H = 48;
  cards.forEach(([x, y], i) => {
    const P = [[x + j(2), y + j(2)], [x + W + j(2), y + j(2)], [x + W + j(2), y + H + j(2)], [x + j(2), y + H + j(2)]];
    let inner = '';
    if (i === 0) { let d = `M${x + 8} ${y + 36}`; [[18, 26], [26, 31], [35, 18], [44, 22], [52, 10]].forEach(([dx, dy]) => { d += `L${f(x + dx + j(1.5))} ${f(y + dy + j(1.5))}`; }); inner = `<path class="thin" d="${d}"/><path class="thin" d="${seg(x + 7, y + 41, x + 54, y + 41, 0.6)}"/>`; }
    if (i === 1) { inner = [14, 26, 38].map((dx, k) => { const h = [16, 28, 22][k]; return `<path class="thin" d="${quad([[x + dx, y + 41], [x + dx + 7, y + 41], [x + dx + 7, y + 41 - h], [x + dx, y + 41 - h]], 0.5)}"/>`; }).join(''); }
    if (i === 2) { inner = [[18, 16], [30, 26], [42, 14], [24, 34], [44, 32], [34, 12]].map(([dx, dy]) => `<circle class="dot" cx="${f(x + dx + j(2))}" cy="${f(y + dy + j(2))}" r="${f(2.2 + j(0.8))}"/>`).join(''); }
    out += `<g class="card c${i + 1}"><path class="sh" d="${poly(P)}"/><path d="${quad(P, 1.2)}"/>${inner}</g>`;
  });
  out += `<path d="${seg(6, 146, 240, 146, 1.4)}"/>`;
  // the star the chosen card gets
  K = 777;
  let st = '';
  for (let k = 0; k <= 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 5.5 : 13; st += `${k ? 'L' : 'M'}${f(150 + Math.cos(a) * r + j(1))} ${f(80 + Math.sin(a) * r + j(1))}`; }
  out += `<g class="star"><path class="ink" d="${st}Z"/><path d="${st}Z"/><path class="thin" d="M168 66l5-4M171 76l6 0M164 58l2-6"/></g>`;
  // the magnifying glass (moves across the cards)
  K = 901;
  let ring = ''; for (let a = 0; a <= 30; a++) { const t = 0.4 + (a / 30) * (Math.PI * 2 + 0.35), r = 21 * (1 + rnd(a + 40) * 0.05); ring += `${a ? 'L' : 'M'}${f(46 + Math.cos(t) * r)} ${f(78 + Math.sin(t) * r)}`; }
  out += `<g class="lens"><circle class="glass" cx="46" cy="78" r="20"/><path d="${ring}"/><path class="handle" d="${seg(61, 93, 80, 113, 0.6)}"/><path class="thin" d="M34 70Q37 63 44 61"/></g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 40 246 116" aria-hidden="true" focusable="false" class="ink2">${out}</svg>\n`;
  writeFileSync(new URL('../src/figures/judge-lens.svg', import.meta.url), svg);
}

// ---- logos: ink on a transparent ground ------------------------------------------------------
for (const name of ['vllm', 'humming', 'pytorch']) {
  const p = new URL(`../public/images/logos/${name}.png`, import.meta.url).pathname;
  const { data, info } = await sharp(readFileSync(p)).greyscale().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const a = 255 - data[i * info.channels];
    out[i * 4] = 17; out[i * 4 + 1] = 17; out[i * 4 + 2] = 17; out[i * 4 + 3] = a < 12 ? 0 : a;
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(p + '.tmp.png');
  writeFileSync(p, readFileSync(p + '.tmp.png'));
}
console.log('ok');
