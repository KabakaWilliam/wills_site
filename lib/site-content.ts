export const papers = [
  {
    title:
      "Known By Their Actions: Fingerprinting LLM Browser Agents via UI Traces",
    abstract:
      "Websites can silently fingerprint which LLM is powering a browser agent just by observing its actions with an embedded tracker.",
    meta: "NeurIPS 2026 · Computer-use agents · Security",
    venue: "NeurIPS ’26",
    preprint: false,
    authors: ["William Lugoloobi", "Samuelle Marro", "Jabez Magomere", "Joss Wright", "Chris Russell"],
    summary: "Websites can identify the model behind a browser agent by observing its actions.",
    date: "May 2026",
    href: "https://arxiv.org/abs/2605.14786",
  },
  {
    title:
      "LLMs Encode Their Failures: Predicting Success from Pre-Generation Activations",
    abstract:
      "Language models’ internal representations contain signal about whether they’ll succeed on a task before generation begins. We use it to route inference efficiently while maintaining performance.",
    meta: "COLM 2026 · Mechanistic interpretability · Inference routing",
    venue: "COLM ’26",
    preprint: false,
    authors: ["William Lugoloobi", "Thomas Foster", "William Bankes", "Chris Russell"],
    summary: "Predicting whether a model will succeed before it starts generating, and using that signal to route inference.",
    date: "Feb 2026",
    href: "https://arxiv.org/abs/2602.09924",
  },
  {
    title: "Probe Guided Curriculum Learning: Models Secretly Know Good Prompts from Bad",
    abstract: "We study whether a model’s internal signals can guide the choice of training prompts.",
    meta: "NeurIPS 2026 Workshop on Transitioning from Pre-Training to Post-Training",
    venue: "NeurIPS ’26 Workshop",
    preprint: false,
    authors: ["William Bankes", "Yi Yan Ng", "William Lugoloobi", "Thomas Foster", "Sangwoong Yoon", "Ilija Bogunovic"],
    summary: "Can a model tell which prompts will help it learn before it trains on them?",
    date: "2026",
    href: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=_lcpYZkAAAAJ&citation_for_view=_lcpYZkAAAAJ:UeHWp8X0CEIC",
    linkLabel: "View citation",
  },
  {
    title: "Running the Gauntlet: Re-evaluating the Capabilities of Agents Beyond Familiar Environments",
    abstract: "GauntletBench evaluates temporal perception, graphical understanding and 3D reasoning in five unfamiliar web applications.",
    meta: "ICLR 2027 · Web agents · Generalisation",
    venue: "ICLR ’27",
    preprint: false,
    authors: [
      "Mykola Vysotskyi", "Runqi Lin", "Grzegorz Biziel", "Michal Zakrzewski",
      "Sebastian Montagna", "Damian Rynczak", "Shreyansh Padarha", "Kumail Alhamoud",
      "Zihao Fu", "William Lugoloobi", "Kai Rawal", "Hanna Yershova", "Xander Davies",
      "Taras Rumezhak", "Guohao Li", "Fazl Barez", "Baoyuan Wu", "Arkadiusz Drohomirecki",
      "Yarin Gal", "Chris Russell", "Christopher Summerfield", "Adam Mahdi",
      "Volodymyr Karpiv", "Philip Torr", "Adel Bibi",
    ],
    summary: "We tested agents on 100 tasks in five unfamiliar web apps, from editing video to designing circuits.",
    date: "Jun 2026",
    href: "https://arxiv.org/abs/2606.14397",
  },
  {
    title: "LLMs Encode How Difficult Problems Are",
    abstract:
      "LLMs linearly represent the difficulty of math and coding problems in their activation space, with implications for adaptive inference, curriculum learning, and model confidence.",
    meta: "arXiv:2510.18147 · Representation learning · Probing",
    venue: "Preprint ’25",
    preprint: true,
    authors: ["William Lugoloobi", "Chris Russell"],
    summary: "Language models represent the difficulty of maths and coding problems in their activations.",
    date: "Oct 2025",
    href: "https://arxiv.org/abs/2510.18147",
  },
] as const;

export const news = [
  {
    date: "Oct 2026",
    title: "Known By Their Actions accepted to NeurIPS",
    body: "Our work shows that websites can identify the model behind an LLM browser agent by observing its actions.",
    href: "https://arxiv.org/abs/2605.14786",
    linkLabel: "Read the paper",
  },
  {
    date: "Aug 2026",
    title: "LLMs Encode Their Failures accepted to COLM",
    body: "Our work shows that models encode whether they will succeed before generation begins, enabling more efficient inference routing.",
    href: "https://arxiv.org/abs/2602.09924",
    linkLabel: "Read the paper",
  },
  {
    date: "3 Aug 2026",
    title: "Joined Thomson Reuters as a Research Scientist Intern",
    body: "Working on post-training and harness optimisation for agents.",
    href: "https://www.thomsonreuters.com/",
    linkLabel: "Thomson Reuters",
  },
  {
    date: "Jul 2026",
    title: "Launched Pidge",
    body: "Search Oxford college roles in one place and follow the opportunities, perks, and deadlines you care about.",
    href: "https://pidge.watch",
    linkLabel: "Visit pidge.watch",
  },
  {
    date: "May 2026",
    title: "New paper on browser-agent fingerprinting",
    body: "We show that websites can identify the model behind an LLM browser agent from its UI traces.",
    href: "https://arxiv.org/abs/2605.14786",
    linkLabel: "Read the paper",
  },
] as const;
