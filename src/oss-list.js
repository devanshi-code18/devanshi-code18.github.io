// The Open source section: every repository, one after another, each a numbered list where each
// contribution is its own item: its result in bold (with the number, where there is one),
// then the context, then its pull requests. Numbers are quoted from the pull request
// descriptions. Merged items are listed first. A pull request not listed here still shows,
// by its title, at the end of its repository.
const V = 'vllm-project/vllm', FA = 'Dao-AILab/flash-attention', VFA = 'vllm-project/flash-attention';
const HUM = 'vllm-project/humming', AO = 'pytorch/ao', PE = 'vllm-project/perf-eval', FI = 'flashinfer-ai/flashinfer';

export const OSS_REPOS = [
  {
    repo: V, also: [PE], about: 'LLM inference and serving engine.',
    rfcs: [
      { n: 70917, title: 'Per-request reproducible inference' },
      { n: 70410, title: 'Cross-model KV translation (speculative encoding)' },
      { n: 70424, title: 'The served model writes its own KV cache from per-layer inputs' },
    ],
    items: [
      { title: 'GSM8K 0.000 → 0.858', prs: [[V, 69002]], text: 'for torchao AWQ checkpoints like Qwen3-8B, which also load at TP=2 now.' },
      { title: 'First-request TTFT measured right', prs: [[V, 66701]], text: 'in vllm bench serve: warmups had made it a prefix-cache hit (67–81 ms instead of ~340 ms).' },
      { title: 'Correct cached-token counts for n>1', prs: [[V, 66720]], text: ': a cold n=4 request had reported 1,216 of 1,230 tokens as cached.' },
      { title: '99% prefix-cache hits instead of 9%', prs: [[V, 66683]], text: 'for agents that trim their context (docs).' },
      { title: 'torchao backend deprecated', prs: [[V, 69066]], text: 'ahead of its removal in v0.37.' },
      { title: 'Bit-exact RL log-probs', prs: [[V, 70920]], text: ': the trainer and vLLM’s sampler match on every token of 100 GRPO steps; on main, 4.5% of tokens are off.' },
      { title: 'Batch-invariant Inkling 2 on A100, H100 and B200', prs: [[V, 70529]], text: ': every log-prob bit holds alone, on a warm cache and in batches of 7 and 32.' },
      { title: '4.6× faster batch-invariant decode', prs: [[V, 69886]], text: ': Qwen3-8B at 32k context, 70.2 → 15.1 ms per token on A100.' },
      { title: '26/50 → 50/50 run-to-run agreement', prs: [[V, 70473]], text: 'for copies of a prompt in one Inkling 2 batch (a prefix-cache race).' },
      { title: '40% → at most 3% wrong bf16 outputs', prs: [[V, 70530]], text: 'in Inkling 2’s loop controllers on A100.' },
      { title: '1.11–1.15× faster sliding-window attention kernels', prs: [[V, 69538]], text: 'at head size 256 in Triton, on A100, H100 and B200 (geomean).' },
      { title: '18–20% more int4 prefill throughput on A100', prs: [[V, 69318]], text: ': Humming instead of Marlin for Qwen3-8B.' },
      { title: 'No translated KV in native cache hits', prs: [[V, 70476]], text: ': KV a connector translated from another model is never served as a native prefix-cache hit.' },
      { title: 'Repeated benchmark runs measured right', prs: [[PE, 103]], text: 'in perf-eval: runs 2–3 had read the cache and reported 204 ms TTFT instead of ~1.8 s.' },
    ],
  },
  {
    repo: FA, also: [VFA], about: 'Fast exact attention.',
    items: [
      { title: 'Up to 2.2× faster FlashAttention 4 sliding-window decode kernels', prs: [[FA, 3241]], text: 'on B200; gemma-3-12b decodes 8% faster in vLLM.' },
      { title: 'Gemma-2 decode on B200: 63.7 → 13.1 ms', prs: [[FA, 3244]], text: ': logit softcap had made FlashAttention 4 up to 22× slower; one multiply fixes it.' },
      { title: '1.2–8× faster FlashAttention 2 windowed decode kernels', prs: [[FA, 3212]], text: 'on A100, by keeping the GQA head swap.' },
      { title: '1.12–3.68× faster windowed decode kernels', prs: [[VFA, 226]], text: 'in vLLM’s FlashAttention 2 on A100, by packing GQA heads.' },
      { title: '1.27× faster FlashAttention 3 windowed decode', prs: [[VFA, 229]], text: 'on H100 at head dim 64 (median of 492 kernel shapes).' },
      { title: '1.06–1.26× faster Qwen3-8B decode', prs: [[VFA, 225]], text: 'at batch 28–36, by splitting when the last wave is mostly empty.' },
      { title: 'FlashAttention 3 decode bits match prefill at head dim 64', prs: [[VFA, 231]], text: ': on H100 at gpt-oss’s shape, 3,113 of 4,928 decode rows had differed.' },
    ],
  },
  {
    repo: 'NVIDIA/TensorRT-LLM', about: 'NVIDIA’s LLM inference library.',
    items: [
      { title: '115/192 → 181/192 resumed seeded requests draw the same next token', prs: [['NVIDIA/TensorRT-LLM', 23191]], text: 'as the uninterrupted request (Qwen3-8B, H100), as in Dynamo request migration and RL partial rollouts: the Philox offset now starts at the sequence position.' },
    ],
  },
  {
    repo: 'b10-tv/speculative-encoding', about: 'Cross-model KV cache translation, served in vLLM.',
    items: [
      { title: 'vllm serve loads published translated caches', prs: [['b10-tv/speculative-encoding', 10]], text: ': time to first token at 31k tokens 2.00 s → 0.44 s on H100, bitwise equal to a prefix-cache hit at TP 1 and 2.' },
      { title: 'Runs on vLLM main', prs: [['b10-tv/speculative-encoding', 4]], text: ': answers match vLLM 0.24 word for word; an injected 32k-token prefix takes 0.033 s instead of 2.09 s of prefill (Qwen3-14B, H100).' },
      { title: 'Translated prefixes reach fp8 KV caches', prs: [['b10-tv/speculative-encoding', 1]], text: ': injected K/V goes through the attention backend, with vLLM’s own quantization and scales; every fp8 run had stopped with an error.' },
      { title: 'Preempted requests resume with their translated prefix', prs: [['b10-tv/speculative-encoding', 2]], text: ': on vLLM 0.24 a preempted request had stopped the engine; its answer is now token-identical to an unpreempted run.' },
      { title: 'Faster prefix offload to the CPU', prs: [['b10-tv/speculative-encoding', 7]], text: ': two pinned staging buffers cut a 137k-token Qwen3-14B prefix’s copy from 12.39 s to 1.44 s on B200.' },
      { title: 'Gemma 3 on vLLM main’s composite attention backends', prs: [['b10-tv/speculative-encoding', 9]], text: ': the engine had refused to start; injected tokens now give outputs bitwise equal to a prefix-cache hit (H100).' },
    ],
  },
  {
    repo: FI, about: 'Kernel library for LLM serving.',
    items: [
      { title: 'No NaN output from batch-invariant sliding-window attention', prs: [[FI, 10228]], text: ': a NaN in a cache page before the window no longer leaks in (non-finite outputs 113 → 0 of 134 KV lengths in prefill, 114 → 0 in decode).' },
      { title: 'No NaN output under key ranges and custom masks', prs: [[FI, 10273]], text: ': a NaN page before the first visible key had made 105 of 309 tokens non-finite on B200.' },
      { title: 'No NaN output under custom masks in CUDA graphs', prs: [[FI, 10334]], text: ': 2,727 of 2,757 query tokens had come out non-finite on B200; the bound is now filled on the device, with no host sync.' },
      { title: 'Batch-invariant kernels compile again under CuTe DSL 4.9', prs: [[FI, 10279]], text: ', which broke fresh installs the day it reached PyPI.' },
      { title: 'Pre-quantized FP8 and FP4 experts load as stored', prs: [[FI, 10266]], text: 'into the batch-invariant MoE backends, with one copy of the experts.' },
      { title: 'Misaligned MXFP8 × MXFP4 weights refused instead of faulting', prs: [[FI, 10280]], text: 'on B200, where they had left a sticky CUDA error.' },
      { title: 'NaN-page tests at pages of 1–4 keys', prs: [[FI, 10264]], text: 'and on the gather decode path: all 11 fail when the bound is dropped.' },
    ],
  },
  {
    repo: HUM, about: 'Quantized GEMM kernels for vLLM.',
    items: [
      { title: 'Up to 1.46× faster A100 int4 decode GEMMs', prs: [[HUM, 218]], text: '; Qwen3-8B decodes 8% faster.' },
      { title: '1.15–1.16× faster B200 int4 decode', prs: [[HUM, 231]], text: 'step for Qwen3-8B.' },
      { title: '1.14–1.19× faster B200 FP8 and NVFP4 decode', prs: [[HUM, 236]], text: 'step for Qwen3-8B.' },
    ],
  },
  {
    repo: AO, about: 'PyTorch-native quantization.',
    items: [
      { title: 'All 21 official torchao checkpoints load, up from 6', prs: [[AO, 5092]], text: ', in vLLM and Transformers.' },
      { title: 'vLLM’s GPU workers stop crashing', prs: [[AO, 5087], [AO, 5088]], text: ': import torchao no longer initializes CUDA.' },
      { title: 'Tied-weight models load in Transformers 5', prs: [[AO, 5152]], text: ', like Phi-4-mini AWQ.' },
      { title: 'torchao’s vLLM test passes again', prs: [[AO, 5089]], text: 'on vLLM 0.29–0.33.' },
      { title: 'Fork-safe moe_training import', prs: [[AO, 5127]], text: 'with nvidia-cutlass-dsl 4.6.' },
    ],
  },
];
