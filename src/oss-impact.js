// Every contribution, grouped by repository and theme, each told by its impact.
// Numbers are quoted from the pull request descriptions. A merged or open pull request that is
// not listed here still shows, under "More", with its title (src/components/sections/OpenSource.astro).
export const OSS_GROUPS = [
  {
    repo: 'vllm-project/vllm',
    about: 'LLM inference and serving engine.',
    themes: [
      { label: 'Reproducible inference', items: [
        { prs: [70920], text: 'RL trainer and vLLM sampler log-probs match bit for bit on every token of 100 GRPO steps; on main, 4.5% of tokens are off.' },
        { prs: [70529], text: 'Inkling 2 keeps every log-prob bit alone, on a warm cache and in batches of 7 and 32, on A100, H100 and B200.' },
        { prs: [69886], text: 'Batch-invariant decode 4.6× faster: Qwen3-8B at 32k context, 70.2 → 15.1 ms per token on A100.' },
        { prs: [70473], text: 'Copies of a prompt in one Inkling 2 batch agree run to run: 26/50 → 50/50.' },
        { prs: [70530], text: 'Inkling 2 loop controllers round right: wrong bf16 outputs 40% → at most 3% on A100, and 2.9% faster decode at concurrency 1.' },
      ] },
      { label: 'Correctness', items: [
        { prs: [69002], text: 'torchao AWQ checkpoints give the right answers: Qwen3-8B GSM8K 0.000 → 0.858, and they load at TP=2.' },
        { prs: [70476], text: 'KV a connector translated from another model is never served as a native prefix-cache hit.' },
        { prs: [66720], text: 'n>1 requests report cached tokens like n=1 requests: a cold n=4 request had reported 1,216 of 1,230 tokens as cached.' },
      ] },
      { label: 'Speed', items: [
        { prs: [69318], text: 'A100 int4 layers run on Humming instead of Marlin: 18–20% more prefill throughput on Qwen3-8B.' },
        { prs: [69538], text: 'Sliding-window attention at head size 256: Triton kernel 1.11× faster on A100 and 1.15× on H100 and B200 (geomean).' },
      ] },
      { label: 'Benchmarks and docs', items: [
        { prs: [66701], text: 'vllm bench serve’s first measured request is no longer a prefix-cache hit (TTFT read 67–81 ms instead of ~340 ms).' },
        { prs: [66683], text: 'How agent apps keep the prefix cache hitting when they trim context: 9% vs 99% hits.' },
        { prs: [69066], text: 'The torchao backend is deprecated ahead of its removal in v0.37.' },
      ] },
    ],
  },
  {
    repo: 'Dao-AILab/flash-attention',
    about: 'Fast exact attention.',
    themes: [
      { label: 'Blackwell (FlashAttention 4)', items: [
        { prs: [3244], text: 'Logit softcap had made FA4 up to 22× slower; one multiply fixes it: Gemma-2 decode on B200 63.7 → 13.1 ms per step at batch 32.' },
        { prs: [3241], text: 'Decode split counts follow the sliding window: changed kernel cases 1.18–2.22× faster on B200, gemma-3-12b decode 8% faster in vLLM.' },
      ] },
      { label: 'Ampere (FlashAttention 2)', items: [
        { prs: [3212], text: 'Sliding-window decode keeps the GQA head swap: windowed decode kernels 1.2–8× faster on A100.' },
      ] },
    ],
  },
  {
    repo: 'vllm-project/flash-attention',
    about: 'vLLM’s build of FlashAttention.',
    themes: [
      { label: 'Decode speed', items: [
        { prs: [226], text: 'FA2 packs GQA heads for sliding-window decode: 1.12–3.68× faster on A100, unchanged without a window.' },
        { prs: [225], text: 'FA2 splits decode when the last wave is mostly empty: Qwen3-8B decode 1.06–1.26× faster at batch 28–36.' },
        { prs: [229], text: 'FA3 sliding-window decode on H100 1.27× faster at head dim 64 (median of 492 shapes).' },
      ] },
    ],
  },
  {
    repo: 'vllm-project/humming',
    about: 'Quantized GEMM kernels for vLLM.',
    themes: [
      { label: 'Decode tiles', items: [
        { prs: [218], text: 'A100 int4 decode GEMMs up to 1.46× faster; Qwen3-8B decodes 8% faster.' },
        { prs: [231], text: 'B200 int4 decode: Qwen3-8B decode step 1.15–1.16× faster.' },
        { prs: [236], text: 'B200 FP8 and NVFP4 decode: Qwen3-8B decode step 1.14–1.19× faster.' },
      ] },
    ],
  },
  {
    repo: 'pytorch/ao',
    about: 'PyTorch-native quantization.',
    themes: [
      { label: 'Loading checkpoints', items: [
        { prs: [5092], text: 'All 21 official pytorch/* torchao checkpoints load again in vLLM and Transformers, up from 6.' },
        { prs: [5152], text: 'Tied-weight models like Phi-4-mini AWQ load in Transformers 5.' },
      ] },
      { label: 'Safe imports', items: [
        { prs: [5087, 5088], text: 'import torchao no longer initializes CUDA, so vLLM’s forked GPU workers stop crashing.' },
        { prs: [5127], text: 'The same for torchao.prototype.moe_training with nvidia-cutlass-dsl 4.6.' },
      ] },
      { label: 'Tests', items: [
        { prs: [5089], text: 'torchao’s vLLM test passes again on vLLM 0.29–0.33.' },
      ] },
    ],
  },
  {
    repo: 'vllm-project/perf-eval',
    about: 'vLLM’s benchmark and eval suite.',
    themes: [
      { label: 'Benchmarks', items: [
        { prs: [103], text: 'Repeated benchmark runs stop reading each other’s prefix cache: runs 2–3 had reported 204 ms TTFT instead of ~1.8 s.' },
      ] },
    ],
  },
];
