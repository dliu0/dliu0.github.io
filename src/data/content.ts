// All site copy lives here, so edits don't require touching layout code.

export const profile = {
  name: 'Darren Liu',
  tagline: 'CS at Caltech. I work on LLM reasoning and applied AI/ML.',
  about: [
    "Hey, I'm Darren. I study computer science at Caltech, and most days you'll find me either in the lab or in the pool.",
    "My research focuses on reasoning in language models: making them reason better, and seeing whether they can come up with new mathematical ideas on their own. I'm also really into applied AI/ML, and like building things that hold up outside the lab.",
    "Outside of research, I swim for Caltech, serve as a director for Hacktech, play more video games than I should, and am always hunting for the next great place to eat.",
  ],
  // Set to an image path in /public (e.g. 'me.jpg') once photos are added.
  photo: 'me.jpg' as string | null,
  interests: [
    { zh: '游泳', title: 'Swimming', text: 'Varsity swimmer on the Caltech NCAA DIII team.' },
    { zh: '游戏', title: 'Video games', text: 'Always down for a game night.' },
    { zh: '美食', title: 'Food', text: 'Always down to try somewhere new.' },
  ],
  email: 'dliu7@caltech.edu',
  links: [
    { label: 'GitHub', href: 'https://github.com/dliu0' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/darrenliu06' },
    { label: 'Resume', href: 'resume.pdf' },
  ],
};

export const experience = [
  {
    org: 'Caltech, Yue Lab',
    mark: 'CIT',
    logo: 'logos/caltech.jpg',
    color: '#ff6c0c',
    role: 'Undergraduate Research Assistant',
    when: 'Jan 2026 – Present',
    points: [
      'Designing architectural variants of the GEPA prompt optimizer to improve LLM reasoning and reduce semantic drift.',
      'Benchmarking optimization strategies with self-hosted 20B and 120B models served through vLLM and LiteLLM.',
    ],
  },
  {
    org: 'traceVision',
    mark: 'tV',
    logo: 'logos/tracevision.jpg',
    color: '#3ee8ff',
    role: 'AI/ML Intern',
    when: 'May – Sep 2026',
    points: [
      'Built a 756K-parameter digit detector for scoreboard OCR with 98.1% exact-match accuracy on unseen venues.',
      'Rewrote a ball-detection filtering stage as an incremental tracklet algorithm: 146x faster, byte-identical output.',
      'Restructured the tracking pipeline into streaming work units, cutting peak memory by up to 3.9 GiB.',
    ],
  },
  {
    org: 'CodeEvolver',
    mark: 'CE',
    logo: 'logos/codeevolver.png',
    color: '#b78cff',
    role: 'Researcher',
    when: 'May – Sep 2026',
    points: [
      'Compared agent-directed search with an evolutionary search controller across 7 agentic reasoning benchmarks.',
      'Found that evolutionary search helps older coding models but loses its edge, in both performance and exploration, with frontier models.',
    ],
  },
];

export const publications = [
  {
    title: 'Revisiting Evolutionary Search for AI Harness Optimization',
    authors: 'Julian Ghadially, Atharva Sehgal, Rithvik Kasarla, Darren Liu',
    venue: 'Under review, AISTATS 2027',
  },
  {
    title: 'Can Language Models Invent NP-Hardness Reductions? A Cheat-Resistant Benchmark in Lean',
    authors: 'Darren Liu, Brent Kong',
    venue: 'Under review, NeusymBridge Workshop, AAAI 2027',
  },
];

export const projects = [
  {
    name: 'GadgetBench',
    tags: ['Lean', 'LLMs'],
    blurb:
      'A Lean benchmark of NP-hardness reductions. Closes a brute-force loophole models exploit, using first-order interpretations that are polynomial-time by construction.',
    links: [] as { label: string; href: string }[],
  },
  {
    name: 'Binary Expansion Testing (BET)',
    tags: ['Python', 'LLMs'],
    blurb:
      'A parallelized package that detects non-linear dependencies between variables on large datasets, plus an LLM agent that interprets them and suggests features.',
    links: [
      { label: 'Package', href: 'https://github.com/dliu0/BETpy' },
      { label: 'Agent', href: 'https://github.com/dliu0/BETAgent' },
    ],
  },
];
