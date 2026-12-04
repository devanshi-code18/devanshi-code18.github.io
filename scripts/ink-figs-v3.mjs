// The trophy cup for Hackathons > Wins (src/figures/wins-cup.svg): a hand-inked cup whose ink
// (the .liq path) Mischief.astro sloshes; sparkles twinkle around it. currentColor strokes and
// var(--bg) faces, so it works in dark and light ink. Run: node scripts/ink-figs-v3.mjs
import { writeFileSync } from 'node:fs';

const rnd = (k) => { const n = Math.sin(k * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) - 0.5; };
const f = (n) => n.toFixed(1);
let K = 41;
const j = (a) => rnd(K += 1) * a;
const seg = (x0, y0, x1, y1, bow = 1.4) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, b = j(bow * 2); return `M${f(x0 - ux)} ${f(y0 - uy)}Q${f((x0 + x1) / 2 - uy * b)} ${f((y0 + y1) / 2 + ux * b)} ${f(x1 + ux * 1.4)} ${f(y1 + uy * 1.4)}`; };
const wob = (d) => d; // paths below are already hand-placed

const bowl = 'M36 30C35.5 79 56 101.5 80.5 102.5C104 101 124.5 78.5 124 29.5';
const inner = 'M38.5 32C38.5 77 58 98.5 80.5 99.5C102.5 98.5 121.5 76 121.5 32Z';
const rimFront = 'M35.5 30.5Q80 39.5 124.5 29.5';
const rimBack = 'M36 29.8Q80 20.5 124 30.2';
const handles = 'M37 40C14 38 12 72 45.5 76.5M123 40C146 38 148 72 114.5 76.5M37.5 46C22 46 21.5 66 46 69.5M122.5 46C138 46 138.5 66 114 69.5';
const stem = 'M74.5 102L72.5 127.5M86 102L88 127.5M70 114.5Q80 119.5 90.5 114.5';
const base1 = [[57, 128], [103, 127.5], [107.5, 140], [52.5, 140.5]];
const base2 = [[44, 140.5], [116.5, 140], [121, 151.5], [39.5, 152]];
const poly = (P) => 'M' + P.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z';
const quad = (P) => P.map((p, i) => seg(...p, ...P[(i + 1) % P.length], 0.8)).join('');
const star = (cx, cy, r1, r2, k) => { let d = ''; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? r2 : r1; d += `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * r + rnd(k + i) * 0.9)} ${f(cy + Math.sin(a) * r + rnd(k + i + 20) * 0.9)}`; } return d + 'Z'; };
const twinkle = (cx, cy, r) => `M${cx} ${cy - r}Q${cx + r * 0.15} ${cy - r * 0.15} ${cx + r} ${cy}Q${cx + r * 0.15} ${cy + r * 0.15} ${cx} ${cy + r}Q${cx - r * 0.15} ${cy + r * 0.15} ${cx - r} ${cy}Q${cx - r * 0.15} ${cy - r * 0.15} ${cx} ${cy - r}Z`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="4 4 152 156" aria-hidden="true" focusable="false" class="ink2 cup">
<defs><clipPath id="cup-in"><path d="${inner}"/></clipPath></defs>
<path class="sh" d="${inner}"/>
<g clip-path="url(#cup-in)"><path class="liq ink" d="M30 56L130 56L130 110L30 110Z"/><g class="bub"></g></g>
<path d="${rimBack}"/><path d="${bowl}"/><path d="${rimFront}"/><path d="${handles}"/>
<path class="sh" d="${star(80, 66, 9.5, 4.2, 5)}"/><path class="thin" d="${star(80, 66, 9.5, 4.2, 5)}"/>
<path d="${stem}"/><path class="sh" d="${poly(base1)}"/><path d="${quad(base1)}"/><path class="sh" d="${poly(base2)}"/><path d="${quad(base2)}"/>
<path d="${seg(24, 157, 136, 157, 1.2)}"/>
<path class="spark ink" style="--k:0" d="${twinkle(20, 22, 6)}"/><path class="spark ink" style="--k:1" d="${twinkle(141, 18, 5)}"/><path class="spark ink" style="--k:2" d="${twinkle(146, 96, 4.5)}"/><path class="spark ink" style="--k:3" d="${twinkle(13, 104, 4)}"/>
</svg>
`;
writeFileSync(new URL('../src/figures/wins-cup.svg', import.meta.url), svg);

// ---- wins: a summit with a flag (Mischief.astro waves the .cloth path) ----------------------------
{
  K = 77;
  const ridge = [[6, 150], [30, 118], [42, 126], [62, 92], [74, 100], [94, 52], [108, 76], [120, 68], [138, 104], [150, 98], [166, 150]];
  let d = 'M' + ridge.map(([x, y]) => `${f(x + j(1.5))} ${f(y + j(1.5))}`).join('L');
  const fill = d + 'L166 151L6 151Z';
  const snow = `M84 70L94 52L104 68L99 66L95 72L90 66Z`;
  const hatch = [[40, 132, 52, 116], [52, 138, 66, 112], [70, 140, 84, 102], [112, 132, 124, 94], [128, 140, 136, 116]].map(([a, b, c, e]) => seg(a, b, c, e, 0.6)).join('');
  const peak = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 172 160" aria-hidden="true" focusable="false" class="ink2 peak">
<path class="sh" d="${fill}"/><path d="${d}"/><path class="sh" d="${snow}"/><path class="thin" d="${snow}"/><path class="thin" d="${hatch}"/>
<path d="${seg(94, 53, 95, 22, 0.3)}"/><circle class="ink" cx="95" cy="21" r="2.2"/>
<path class="cloth sh" d="M96 30L142 30L140 56L94 56Z"/><path class="cloth-line" d="M96 30L142 30L140 56L94 56Z"/>
<path d="${seg(2, 151, 170, 151, 1.2)}"/>
<path class="thin gust" style="--k:0" d="M10 40q14 -5 28 0t26 0"/><path class="thin gust" style="--k:1" d="M18 64q10 -4 20 0t18 0"/>
</svg>
`;
  writeFileSync(new URL('../src/figures/wins-peak.svg', import.meta.url), peak);
}

// ---- wins: podium blocks with an ink ball on top (Mischief.astro pops confetti, then topples them) --
{
  K = 151;
  const S = 22, G = 138, cols = [[30, 2], [54, 3], [78, 1]];
  const sq = (k) => { K = 600 + k * 13; const P = [[0 + j(1.2), 0 + j(1.2)], [S + j(1.2), 0 + j(1.2)], [S + j(1.2), S + j(1.2)], [0 + j(1.2), S + j(1.2)]]; return { fill: poly(P), line: quad(P) }; };
  let blocks = '', k = 0;
  cols.forEach(([x, n], c) => { for (let r = n - 1; r >= 0; r--) { const y = G - (r + 1) * (S + 1.5), q = sq(k); blocks += `<g class="blk" data-x="${x}" data-y="${f(y)}" data-c="${c}" data-r="${r}" transform="translate(${x} ${f(y)})"><path class="sh" d="${q.fill}"/><path d="${q.line}"/></g>`; k++; } });
  let blob = ''; for (let a = 0; a < 16; a++) { const t = (a / 16) * Math.PI * 2, r = 7.5 * (1 + rnd(a + 900) * 0.16); blob += `${a ? 'L' : 'M'}${f(Math.cos(t) * r)} ${f(Math.sin(t) * r)}`; }
  const bx = 54 + S / 2, by = G - 3 * (S + 1.5) - 7.5;
  const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 40 172 108" aria-hidden="true" focusable="false" class="ink2 blocks">
<path d="${seg(4, G + 0.5, 168, G + 0.5, 1)}"/>${blocks}<g class="blob" data-x="${f(bx)}" data-y="${f(by)}" transform="translate(${f(bx)} ${f(by)})"><path class="ink" d="${blob}Z"/></g>
</svg>
`;
  writeFileSync(new URL('../src/figures/wins-blocks.svg', import.meta.url), out);
}

// ---- judging: a balance scale (Mischief.astro drops blocks on its pans and tips the beam) ---------
{
  K = 333;
  const pan = (cx) => `M${cx - 22} 0Q${cx} 13 ${cx + 22} 0`;
  const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 6 172 140" aria-hidden="true" focusable="false" class="ink2 scale">
<path d="${seg(86, 132, 86, 44, 0.6)}"/><path class="sh" d="M64 133L108 133L102 125L70 125Z"/><path d="${quad([[70, 125], [102, 125], [108, 133], [64, 133]])}"/>
<path d="${seg(10, 134, 162, 134, 1)}"/>
<g class="beam"><path d="${seg(36, 44, 136, 44, 0.5)}"/><circle class="ink" cx="86" cy="44" r="3.2"/></g>
<g class="pan pl"><path class="thin" d="M36 44L16 78M36 44L56 78"/><path class="sh" d="M14 78Q36 92 58 78Z"/><path d="M13 78Q36 93 59 78"/><g class="load"></g></g>
<g class="pan pr"><path class="thin" d="M136 44L116 78M136 44L156 78"/><path class="sh" d="M114 78Q136 92 158 78Z"/><path d="M113 78Q136 93 159 78"/><g class="load"></g></g>
<path class="ink" d="M80 40L86 30L92 40Z"/>
</svg>
`;
  writeFileSync(new URL('../src/figures/judge-scale.svg', import.meta.url), out);
}

// ---- judging: a tri-fold project board (Mischief.astro swings the wings open and draws the content) --
{
  K = 444;
  const C = [[58, 34], [114, 33], [115, 112], [57, 113]];            // centre panel
  const Lw = [[22, 42], [58, 34], [57, 113], [24, 106]];             // left wing, hinged at x 58
  const Rw = [[114, 33], [150, 41], [148, 105], [115, 112]];         // right wing, hinged at x 114
  const line = (x0, y0, w, n, gap) => { let d = ''; for (let i = 0; i < n; i++) { const y = y0 + i * gap, len = w * (i === n - 1 ? 0.6 : 0.9); let s = `M${f(x0)} ${f(y)}`; for (let x = x0 + 4; x < x0 + len; x += 4) s += `L${f(x)} ${f(y + j(1.4))}`; d += s; } return d; };
  let chart = `M64 92`; [[72, 84], [80, 88], [88, 72], [96, 76], [104, 58], [110, 60]].forEach(([x, y]) => { chart += `L${f(x + j(1))} ${f(y + j(1))}`; });
  const bars = [[122, 18], [130, 30], [138, 24]].map(([x, h], i) => `M${x} 96L${x} ${96 - h}L${x + 5} ${96 - h}L${x + 5} 96`).join('');
  const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 18 156 120" aria-hidden="true" focusable="false" class="ink2 board">
<path d="${seg(10, 122, 162, 122, 1)}"/><path class="thin" d="M40 109L36 121M132 108L136 121"/>
<g class="wing wl"><path class="sh" d="${poly(Lw)}"/><path d="${quad(Lw)}"/><path class="draw thin" pathLength="1" d="${line(28, 54, 24, 6, 8)}"/></g>
<g class="wing wr"><path class="sh" d="${poly(Rw)}"/><path d="${quad(Rw)}"/><path class="draw thin" pathLength="1" d="${bars}"/><path class="draw thin" pathLength="1" d="${line(121, 52, 22, 2, 7)}"/></g>
<g class="mid"><path class="sh" d="${poly(C)}"/><path d="${quad(C)}"/><path class="draw" pathLength="1" d="${line(66, 44, 40, 1, 0)}"/><path class="draw thin" pathLength="1" d="M64 98L110 98M64 98L64 54"/><path class="draw chart" pathLength="1" d="${chart}"/></g>
</svg>
`;
  writeFileSync(new URL('../src/figures/judge-board.svg', import.meta.url), out);
}
console.log('ok');
