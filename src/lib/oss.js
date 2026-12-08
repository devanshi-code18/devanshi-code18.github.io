// Merged pull requests for the "Open source" list, fetched from GitHub when the site builds
// (the deploy workflow also rebuilds every night, so new merges show up by themselves).
import { SITE } from '../site.js';

const NAMES = { 'vllm-project/vllm': 'vLLM', 'pytorch/ao': 'torchao', 'vllm-project/humming': 'Humming', 'vllm-project/flash-attention': 'FlashAttention (vLLM)', 'Dao-AILab/flash-attention': 'FlashAttention', 'flashinfer-ai/flashinfer': 'FlashInfer', 'vllm-project/perf-eval': 'perf-eval (vLLM)', 'NVIDIA/TensorRT-LLM': 'TensorRT-LLM', 'b10-tv/speculative-encoding': 'speculative-encoding' };

// Used if GitHub can't be reached during the build.
const FALLBACK = [
  ['NVIDIA/TensorRT-LLM', 23191, 'Start a seeded request’s Philox offset at its sequence position', '2026-12-08'],
  ['b10-tv/speculative-encoding', 10, 'vllm connector: serve published documents to vllm serve', '2026-12-06'],
  ['b10-tv/speculative-encoding', 9, 'vllm connector: accept vLLM main’s composite attention backends', '2026-12-06'],
  ['flashinfer-ai/flashinfer', 10334, 'Fill F_KEY_LO on the device for custom masks under use_cuda_graph=True', '2026-12-03'],
  ['flashinfer-ai/flashinfer', 10280, 'Refuse an mm_mxfp8_mxfp4 weight that is not 32-byte aligned on SM100 / SM103', '2026-12-03'],
  ['flashinfer-ai/flashinfer', 10273, 'Zero the V rows below a unit’s first visible key under key ranges and key sets', '2026-12-03'],
  ['flashinfer-ai/flashinfer', 10279, 'Unroll the inner_steps() loop at trace time under CuTe DSL 4.9', '2026-12-02'],
  ['flashinfer-ai/flashinfer', 10264, 'NaN pages before the window on the gather decode body and at pages of 1 to 4 keys', '2026-12-02'],
  ['b10-tv/speculative-encoding', 7, 'encode: copy served prefixes to the CPU through pinned staging buffers', '2026-12-02'],
  ['b10-tv/speculative-encoding', 4, 'Support vLLM main', '2026-12-02'],
  ['b10-tv/speculative-encoding', 2, 'vllm connector: inject again when a preempted request resumes', '2026-12-02'],
  ['b10-tv/speculative-encoding', 1, 'vllm connector: write injected K/V through the attention backend', '2026-12-02'],
  ['flashinfer-ai/flashinfer', 10228, 'Zero pre-window value rows in sliding-window attention', '2026-12-01'],
  ['Dao-AILab/flash-attention', 3241, 'Plan decode split counts for the sliding window, not the KV capacity', '2026-11-29'],
  ['vllm-project/vllm', 66683, 'Keep the prompt prefix cacheable in agent workloads', '2026-11-25'],
  ['vllm-project/vllm', 66720, 'Don’t report sibling cache hits in n>1 prefill stats', '2026-11-24'],
  ['vllm-project/humming', 218, 'Data-parallel decode tiles for dense W4A16 on SM80', '2026-11-24'],
  ['pytorch/ao', 5152, 'Implement torch.equal for TorchAOBaseTensor', '2026-11-24'],
  ['vllm-project/vllm', 66701, 'Keep bench serve warmups and ready check out of the prefix cache', '2026-11-23'],
  ['vllm-project/vllm', 69002, "torchao: apply each fused shard's AWQ act_pre_scale", '2026-11-23'],
  ['vllm-project/vllm', 69066, 'Deprecate the TorchAO backend', '2026-11-23'],
  ['pytorch/ao', 5092, 'Load configs that still carry removed layout fields', '2026-11-18'],
  ['pytorch/ao', 5087, 'Make mx_formats import not initialize CUDA', '2026-11-17'],
  ['pytorch/ao', 5089, 'Fix test_vllm on vLLM 0.29-0.33: set max_model_len', '2026-11-16'],
  ['pytorch/ao', 5088, 'Make import torchao fork-safe on CUDA builds', '2026-11-12'],
].map(([repo, number, title, merged]) => ({ repo, number, title, merged: new Date(merged), url: `https://github.com/${repo}/pull/${number}` }));

// "[Bugfix][Quantization] torchao: fix x" -> "torchao: fix x"; "perf(tune): add y" -> "Add y"
export function cleanTitle(t) {
  const s = t.replace(/^(\s*\[[^\]]*\]\s*)+/, '').replace(/^[a-z]+\([^)]*\):\s*/, '').trim();
  // Keep a leading lowercase name like "torchao:" as it is.
  const out = /^[a-z0-9_.-]+:/.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1);
  // House style: the project is "torchao", CUDA in capitals, curly apostrophes, and number ranges
  // (0.29-0.33) use an en dash, but not names like Qwen3-8B or Llama-3-8B.
  return out.replace(/\bTorchAO\b/g, 'torchao').replace(/\bcuda\b/g, 'CUDA').replace(/(\w)'(\w)/g, '$1’$2')
    .replace(/(?<![A-Za-z\d.])(\d+(?:\.\d+)*)-(\d+(?:\.\d+)*)(?![A-Za-z\d])/g, '$1–$2');
}

export const repoName = (repo) => NAMES[repo] || repo.split('/')[1];

// Hand-drawn logo marks in public/images/logos, by display name.
const LOGOS = { vLLM: '/images/logos/vllm.png?v=4', torchao: '/images/logos/pytorch.png?v=4', Humming: '/images/logos/humming.png?v=4', FlashAttention: '/images/logos/flashattention.svg?v=4', FlashInfer: '/images/logos/flashinfer.svg?v=4', 'FlashAttention (vLLM)': '/images/logos/flashattention.svg?v=4', 'perf-eval (vLLM)': '/images/logos/vllm.png?v=4' };
export const repoLogo = (name) => LOGOS[name] || null;
// Full names shown next to the logos.
const FULL = { vLLM: 'vLLM', torchao: 'PyTorch (torchao)', Humming: 'Humming' };
export const projectName = (name) => FULL[name] || name;

let cache;
export async function getMergedPRs() {
  if (cache) return cache;
  const orgs = SITE.ossOrgs.map((o) => `org:${o}`).join(' ');
  const q = encodeURIComponent(`author:${SITE.github} is:pr is:merged ${orgs}`);
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': `${SITE.github}-site` };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/search/issues?q=${q}&per_page=100`, { headers, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const { items } = await res.json();
    const prs = items
      .filter((i) => i.pull_request?.merged_at)
      .map((i) => {
        const repo = i.repository_url.split('/repos/')[1];
        return { repo, number: i.number, title: cleanTitle(i.title), merged: new Date(i.pull_request.merged_at), url: i.html_url };
      })
      .sort((a, b) => b.merged - a.merged);
    cache = prs.length ? prs : FALLBACK;
  } catch (err) {
    console.warn(`[oss] using the saved list: ${err.message}`);
    cache = FALLBACK;
  }
  return cache;
}

// Open pull requests, newest first. Empty if GitHub can't be reached.
let openCache;
export async function getOpenPRs() {
  if (openCache) return openCache;
  const orgs = SITE.ossOrgs.map((o) => `org:${o}`).join(' ');
  const q = encodeURIComponent(`author:${SITE.github} is:pr is:open ${orgs}`);
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': `${SITE.github}-site` };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/search/issues?q=${q}&per_page=100&sort=created&order=desc`, { headers, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const { items } = await res.json();
    openCache = items.filter((i) => !i.draft).map((i) => ({ repo: i.repository_url.split('/repos/')[1], number: i.number, title: cleanTitle(i.title), created: new Date(i.created_at), url: i.html_url }));
  } catch (err) {
    console.warn(`[oss] no open pull requests listed: ${err.message}`);
    openCache = [];
  }
  return openCache;
}

// Merged and open pull requests together (merge date, or opening date while open).
export async function getAllPRs() {
  const [merged, open] = await Promise.all([getMergedPRs(), getOpenPRs()]);
  // merged first, newest first; then the ones still in review, newest first
  return [...merged.map((p) => ({ ...p, date: p.merged, isMerged: true })), ...open.map((p) => ({ ...p, date: p.created, isMerged: false }))]
    .sort((a, b) => (b.isMerged - a.isMerged) || (b.date - a.date));
}

export const allMergedUrl = () => {
  const orgs = SITE.ossOrgs.map((o) => `org:${o}`).join('+');
  return `https://github.com/search?q=author%3A${SITE.github}+is%3Apr+${orgs.replace(/:/g, '%3A')}&type=pullrequests&s=created&o=desc`;
};
