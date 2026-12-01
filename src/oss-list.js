// The Open source section: one block per repository, then a numbered list where each
// contribution is its own item: a short name in bold that starts one impact sentence, then its pull requests.
// Numbers are quoted from the pull request descriptions. Merged items are listed first.
// A pull request not listed here still shows, by its title, at the end of its block.
const V = 'vllm-project/vllm', FA = 'Dao-AILab/flash-attention', VFA = 'vllm-project/flash-attention';
const HUM = 'vllm-project/humming', AO = 'pytorch/ao', PE = 'vllm-project/perf-eval';

export const OSS_REPOS = [
  {
    repo: V, also: [PE], about: 'LLM inference and serving engine.',
    fig: { name: 'same-bits', svg: true, alt: 'One row alone equals its row in a batch.' },
    items: [
      { title: 'torchao AWQ checkpoints', prs: [[V, 69002]], text: 'give the right answers: Qwen3-8B GSM8K 0.000 → 0.858, and they load at TP=2.' },
      { title: 'Benchmark warmups', prs: [[V, 66701]], text: 'no longer make vllm bench serve’s first measured request a prefix-cache hit (TTFT read 67–81 ms instead of ~340 ms).' },
      { title: 'Cached tokens for n>1', prs: [[V, 66720]], text: 'are reported like n=1: a cold n=4 request had reported 1,216 of 1,230 as cached.' },
      { title: 'Agent prefix caching', prs: [[V, 66683]], text: 'docs show how trimming context keeps hits at 99% instead of 9%.' },
      { title: 'The torchao backend', prs: [[V, 69066]], text: 'is deprecated ahead of its removal in v0.37.' },
      { title: 'RL log-probs', prs: [[V, 70920]], text: 'from the trainer and vLLM’s sampler match bit for bit on every token of 100 GRPO steps; on main, 4.5% of tokens are off.' },
      { title: 'Inkling 2', prs: [[V, 70529]], text: 'is batch invariant on A100, H100 and B200: every log-prob bit holds alone, on a warm cache and in batches of 7 and 32.' },
      { title: 'Batch-invariant decode', prs: [[V, 69886]], text: 'is 4.6× faster with split-KV: Qwen3-8B at 32k context, 70.2 → 15.1 ms per token on A100.' },
      { title: 'Inkling 2 prefix caching', prs: [[V, 70473]], text: 'no longer races: copies of a prompt in one batch agree run to run, 26/50 → 50/50.' },
      { title: 'Inkling 2 loop controllers', prs: [[V, 70530]], text: 'round right: wrong bf16 outputs 40% → at most 3% on A100.' },
      { title: 'Sliding-window attention', prs: [[V, 69538]], text: 'at head size 256 in Triton is 1.11× faster on A100 and 1.15× on H100 and B200.' },
      { title: 'int4 on A100', prs: [[V, 69318]], text: 'runs on Humming instead of Marlin: 18–20% more prefill throughput on Qwen3-8B.' },
      { title: 'Connector KV', prs: [[V, 70476]], text: 'translated from another model is never served as a native prefix-cache hit.' },
      { title: 'perf-eval benchmarks', prs: [[PE, 103]], text: 'stop reading each other’s prefix cache across runs (runs 2–3 had reported 204 ms TTFT instead of ~1.8 s).' },
    ],
  },
  {
    repo: FA, also: [VFA], about: 'Fast exact attention.',
    fig: { name: 'window-splits', svg: true, alt: 'Split cuts move inside a sliding window.' },
    items: [
      { title: 'FlashAttention 4 decode splits', prs: [[FA, 3241]], text: 'follow the sliding window: kernels up to 2.2× faster on B200, gemma-3-12b decode 8% faster in vLLM.' },
      { title: 'Logit softcap', prs: [[FA, 3244]], text: 'had made FlashAttention 4 up to 22× slower; one multiply fixes it: Gemma-2 decode on B200 63.7 → 13.1 ms.' },
      { title: 'FlashAttention 2 windowed decode', prs: [[FA, 3212]], text: 'keeps the GQA head swap: kernels 1.2–8× faster on A100.' },
      { title: 'vLLM’s FlashAttention 2', prs: [[VFA, 226]], text: 'packs GQA heads for windowed decode: 1.12–3.68× faster on A100.' },
      { title: 'FlashAttention 3 windowed decode', prs: [[VFA, 229]], text: 'on H100 is 1.27× faster at head dim 64.' },
      { title: 'Decode splits', prs: [[VFA, 225]], text: 'kick in when the last wave is mostly empty: Qwen3-8B decode 1.06–1.26× faster at batch 28–36.' },
    ],
  },
  {
    repo: HUM, about: 'Quantized GEMM kernels for vLLM.',
    fig: { name: 'decode-tiles', svg: false, alt: 'Decode tiles spread across a GPU.' },
    items: [
      { title: 'A100 int4 decode GEMMs', prs: [[HUM, 218]], text: 'are up to 1.46× faster; Qwen3-8B decodes 8% faster.' },
      { title: 'B200 int4 decode tiles', prs: [[HUM, 231]], text: 'make the Qwen3-8B decode step 1.15–1.16× faster.' },
      { title: 'B200 FP8 and NVFP4 decode tiles', prs: [[HUM, 236]], text: 'make the Qwen3-8B decode step 1.14–1.19× faster.' },
    ],
  },
  {
    repo: AO, about: 'PyTorch-native quantization.',
    fig: { name: 'checkpoints', svg: false, alt: 'Checkpoint files loading again.' },
    items: [
      { title: 'Official torchao checkpoints', prs: [[AO, 5092]], text: 'load again in vLLM and Transformers: all 21, up from 6.' },
      { title: 'import torchao', prs: [[AO, 5087], [AO, 5088]], text: 'no longer initializes CUDA, so vLLM’s forked GPU workers stop crashing.' },
      { title: 'Tied-weight models', prs: [[AO, 5152]], text: 'like Phi-4-mini AWQ load in Transformers 5.' },
      { title: 'torchao’s vLLM test', prs: [[AO, 5089]], text: 'passes again on vLLM 0.29–0.33.' },
      { title: 'moe_training', prs: [[AO, 5127]], text: 'gets the same fork-safe import with nvidia-cutlass-dsl 4.6.' },
    ],
  },
];
