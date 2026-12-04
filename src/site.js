// Everything the site shows about you. Edit here; the pages read it.
export const SITE = {
  name: 'Devanshi Jain',
  shortName: 'Devanshi',
  url: 'https://devanshi-code18.github.io',
  // Used for search results and link previews.
  description: 'Devanshi Jain, systems engineer at Meta working on inference performance for video recommendation models, and open-source contributor to PyTorch and vLLM.',
  // The line under the name on the home page. Plain HTML is fine.
  oneLiner: 'I’m a systems engineer at Meta, working on inference performance of video recommendation models; that work has saved 1.2&nbsp;MW of GPU capacity. I also post&#8209;trained <a href="https://research.meta.ai/blog/introducing-muse-code-and-muse-spark-1-2">Muse&nbsp;Spark&nbsp;1.2</a> on training research tasks.</p><p class="one-liner">In open source, I fix and speed up inference in <a href="https://github.com/search?q=is%3Apr+author%3Adevanshi-code18+org%3Avllm-project+-repo%3Avllm-project%2Fflash-attention&amp;type=pullrequests&amp;s=created&amp;o=desc">vLLM</a>, <a href="https://github.com/search?q=is%3Apr+author%3Adevanshi-code18+org%3Apytorch&amp;type=pullrequests&amp;s=created&amp;o=desc">PyTorch</a>&nbsp;and&nbsp;<a href="https://github.com/search?q=is%3Apr+author%3Adevanshi-code18+repo%3ADao-AILab%2Fflash-attention+repo%3Avllm-project%2Fflash-attention&amp;type=pullrequests&amp;s=created&amp;o=desc">FlashAttention</a>. Most of it is batch invariance: making a model give the same bits no matter what else is in its batch.</p><p class="one-liner">I review for <a href="https://iclr.cc/Conferences/2027">ICLR</a>, <a href="https://aaai.org/conference/aaai/aaai-27/">AAAI</a>, <a href="https://www.wsdm-conference.org/2027/">ACM&nbsp;WSDM</a>, <a href="https://www2027.thewebconf.org/">The&nbsp;Web&nbsp;Conference</a> and <a href="https://cpal.cc/">CPAL</a>, and studied mathematics and computer science at UC&nbsp;San&nbsp;Diego.',
  contact: 'You can reach me at devanshijain018 [at] gmail [dot] com.',
  heroAlt: 'A small, smiling GPU card with legs sprints ahead carrying a compact neural network, leaving behind a line of GPU cards hauling a giant network on a cart.',
  links: [
    { label: 'GitHub', href: 'https://github.com/devanshi-code18' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/djain18' },
    { label: 'X', href: 'https://x.com/_devanshijain' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=uH_rvw4AAAAJ' },
  ],
  x: '@_devanshijain',
  github: 'devanshi-code18',
  // Merged and open pull requests in these GitHub orgs are listed on the open-source page (fetched at build time).
  // her merged pull requests across every org she contributes to (the link she uses on applications)
  mergedPRs: 'https://github.com/search?q=is%3Apr+is%3Amerged+author%3Adevanshi-code18+org%3Avllm-project+org%3Apytorch+org%3ADao-AILab+org%3Aflashinfer-ai+org%3Ab10-tv&type=pullrequests',
  ossOrgs: ['vllm-project', 'pytorch', 'Dao-AILab', 'flashinfer-ai'],
  // Set to your Substack address (e.g. 'https://devanshi.substack.com') to list its posts under Writing too.
  substack: '',

  // Open-source highlights, most impact first: one plain line each, no pronouns,
  // with a hand-inked figure that keeps moving (src/components/InkFig.astro).
  // Highlights: merged first, then in review; six cards.
  oss: [
    {
      fig: 'awq',
      alt: 'Three weight blocks, each with its own dial.',
      title: 'torchao AWQ checkpoints like Qwen3-8B now give the right answers in vLLM (0% → 86% on GSM8K).',
      repo: 'vLLM',
      prs: [['#69002', 'https://github.com/vllm-project/vllm/pull/69002']],
    },
    {
      fig: 'window-splits', svg: true,
      alt: 'Split cuts move inside a sliding window.',
      title: 'FlashAttention 4 sliding-window decode kernels up to 2.2× faster on B200; gemma-3-12b decode 8% faster in vLLM.',
      repo: 'FlashAttention',
      prs: [['#3241', 'https://github.com/Dao-AILab/flash-attention/pull/3241']],
    },
    {
      fig: 'decode-tiles',
      alt: 'A GPU streaming tiles out, with speed lines.',
      title: 'Up to 1.46× faster int4 decode kernels and 8% faster Qwen3-8B decoding on A100.',
      repo: 'Humming',
      prs: [['#218', 'https://github.com/vllm-project/humming/pull/218']],
    },
    {
      fig: 'split-kv', svg: true,
      alt: 'One long row cut into parallel lanes.',
      title: '4.6× faster batch-invariant decode: Qwen3-8B at 32k context, 70.2 → 15.1 ms per token on A100.',
      repo: 'vLLM',
      prs: [['#69886', 'https://github.com/vllm-project/vllm/pull/69886']],
    },
    {
      fig: 'same-bits', svg: true,
      alt: 'One row alone equals its row in a batch.',
      title: 'Inkling-2-Mini keeps every log-prob bit alone, on a warm cache and in batches of 7 and 32, on A100, H100 and B200.',
      repo: 'vLLM',
      prs: [['#70529', 'https://github.com/vllm-project/vllm/pull/70529']],
    },
    {
      fig: 'softcap', svg: true,
      alt: 'A capped curve; divide turns into multiply.',
      title: '4.9× faster Gemma-2 decode on B200 with FlashAttention 4’s logit softcap: 63.7 → 13.1 ms per step at batch 32.',
      repo: 'FlashAttention',
      prs: [['#3244', 'https://github.com/Dao-AILab/flash-attention/pull/3244']],
    },
  ],

  // The Work page, newest first: one line per role. `start` (fractional year) places each role on the
  // hand-inked career line at the top of the page.
  career: [
    { org: 'Meta', role: 'Systems Engineer II', dates: 'Aug 2026 – now', start: 2026.58,
      line: '$15.34M/yr (1.2 MW) GPU inference savings on video ranking.' },
    { org: 'Meta', role: 'Software Engineer', dates: 'Apr 2025 – Jul 2026', start: 2025.25,
      line: 'Muse Spark 1.2 post-training data; 58% fewer unstructured account access reports.' },
    { org: 'Amazon', role: 'SDE Intern', dates: 'Fall 2024', start: 2024.67,
      line: 'Feature-flag service for 50+ engineers.' },
    { org: 'Meta', role: 'Software Engineer Intern', dates: 'Summer 2024', start: 2024.42,
      line: 'Login migration for 64M+ users.' },
    { earlier: true, org: 'Center for Energy Research', href: 'https://cer.ucsd.edu/', role: 'Software Engineer Intern', dates: '2022–2024', start: 2022.67 },
    { earlier: true, org: 'Flow Physics Lab', href: 'https://flowphysics.ucsd.edu/', role: 'Student Researcher', dates: 'Summer 2023', start: 2023.42, note: '<a href="https://escholarship.org/uc/item/8rs4v3pq">Paper</a>' },
    { earlier: true, org: 'RoboSub', role: 'Embedded Systems Engineer', dates: '2021–2023', start: 2021.83 },
    { earlier: true, org: 'COSMOS', href: 'https://jacobsschool.ucsd.edu/cosmos', role: 'Teaching Assistant', dates: 'Summer 2022', start: 2022.42 },
  ],

  // Peer review and judging. Only roles that are confirmed. Only the acronym in a name is the link
  // (the part in parentheses), or `link` / the workshop's 3rd field when a name has no acronym.
  // Peer review, by venue. The acronym is the link; the full name follows it, muted.
  reviewer: [
    { short: 'ICLR 2027', full: 'International Conference on Learning Representations', href: 'https://iclr.cc/Conferences/2027' },
    { short: 'AAAI 2027', full: 'Conference of the Association for the Advancement of Artificial Intelligence', href: 'https://aaai.org/conference/aaai/aaai-27/', workshops: [
      { short: 'DAI', full: 'Deployable AI Workshop', href: 'https://dai-workshop.github.io/' },
      { short: 'Trust4RSI-Agent', full: 'Trustworthy Evolution of AI Agents Workshop', href: 'https://trust4rsi-agent.github.io/AAAI2027/' },
      { short: 'CALE-AI', full: 'Evaluating AI Interventions: Causal and Longitudinal Human Effects Workshop', href: 'https://caleai.github.io/' },
    ] },
    { short: 'WWW 2027', full: 'World Wide Web Conference', href: 'https://www2027.thewebconf.org/', workshops: [
      { short: 'LARS', full: 'LLM and Agents for Recommendation Systems Workshop', href: 'https://www2027.thewebconf.org/workshops/#workshop-lars' },
    ] },
    { short: 'WSDM 2027', full: 'ACM International Conference on Web Search and Data Mining', href: 'https://www.wsdm-conference.org/2027/', workshops: [
      { short: 'AutoResearch', full: 'for Information Retrieval and Recommender Systems Workshop', href: 'https://www.wsdm-conference.org/2027/accepted-workshops.html', joined: true },
    ] },
    { short: 'CPAL 2027', full: 'Conference on Parsimony and Learning', what: 'Proceedings Track (PMLR)', href: 'https://cpal.cc/' },
  ],
  // sponsors: the two biggest (SVIC: its Leadership Council tier; Cal Hacks: first two "presented by";
  // LA AI: largest sponsor prize pools). teams: how many teams she judged (fill in when known).
  judge: [
    { venue: 'Silicon Valley Innovation Challenge', what: 'San José State University, Dec 2026', href: 'https://www.sjsu.edu/svic/', sponsors: ['Cisco', 'AT&T'], teams: null },
    { venue: 'Cal Hacks 13.0', what: 'UC Berkeley, Oct 2026', href: 'https://www.calhacks.io/', sponsors: ['Anthropic', 'Amazon’s Annapurna Labs'], teams: null },
    { venue: 'LA AI Hackathon', what: 'UCLA, Oct 2026', href: 'https://la-ai-hackathon-2026.devpost.com/', sponsors: ['Cognition', 'Creao AI'], teams: null },
  ],
  wins: [
    { name: 'Meta Global Hackathon', what: 'Judges’ Choice, 2026' },
    { name: 'Base × Ohara Buildathon', what: 'Prize winner, 2025', summary: 'An RSVP and voting app on Base, built in under 2 hours with Ohara’s AI agents: stake USDC to commit, get it back on showing up.' },
    { name: 'TreeHacks', what: '2nd prize, Liquid AI Edge AI track, 2025 · solo', href: 'https://devpost.com/software/optimized-convolution-kernels-for-edge-ai',
      summary: 'ExecuTorch convolution operators for phones that pick a direct or FFT kernel by filter size, for faster on‑device inference.' },
  ],
};
