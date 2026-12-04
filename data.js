// All site content lives here. Edit this file; index.html renders it.
// type: "conference" | "journal" | "preprint" | "workshop" | "thesis"
// featured: true -> shown in "Selected work" with a thumbnail.

window.SITE = {
  publications: [
    {
      id: "genima", featured: true, type: "conference", year: 2024,
      title: "Generative Image as Action Models",
      authors: "Mohit Shridhar*, Yat Long Lo*, Stephen James",
      venue: "CoRL 2024",
      blurb: "Fine-tunes Stable Diffusion to draw joint-actions as targets on RGB images, then maps those images to robot actions.",
      thumb: "assets/thumbs/genima.jpg", video: "assets/thumbs/genima.mp4",
      links: {
        website: "https://genima-robot.github.io/",
        arXiv: "https://arxiv.org/abs/2407.07875",
        pdf: "https://genima-robot.github.io/paper/genima.pdf",
        video: "https://youtu.be/V0xJ833dCcU",
        code: "https://github.com/MohitShridhar/genima",
        blog: "https://mshridhar.substack.com/p/diffusion-agents",
      },
    },
    {
      id: "twin", type: "conference", year: 2025,
      title: "TWIN: Two-handed Intelligent Benchmark for Bimanual Manipulation",
      authors: "Markus Grotz, Mohit Shridhar, Yu-Wei Chao, Tamim Asfour, Dieter Fox",
      venue: "ICRA 2025", links: { arXiv: "https://arxiv.org/abs/2407.00278", pdf: "https://arxiv.org/pdf/2407.00278" },
    },
    {
      id: "gensim", type: "conference", year: 2024,
      title: "GenSim: Generating Robotic Simulation Tasks via Large Language Models",
      authors: "Lirui Wang, Yiyang Ling, Zhecheng Yuan, Mohit Shridhar, Chen Bao, Yuzhe Qin, Bailin Wang, Huazhe Xu, Xiaolong Wang",
      venue: "ICLR 2024", links: { arXiv: "https://arxiv.org/abs/2310.01361", pdf: "https://arxiv.org/pdf/2310.01361" },
    },
    {
      id: "ar2d2", type: "conference", year: 2023,
      title: "AR2-D2: Training a Robot without a Robot",
      authors: "Jiafei Duan, Yi Ru Wang, Mohit Shridhar, Dieter Fox, Ranjay Krishna",
      venue: "CoRL 2023", links: { arXiv: "https://arxiv.org/abs/2306.13818", pdf: "https://arxiv.org/pdf/2306.13818" },
    },
    {
      id: "peract", featured: true, type: "conference", year: 2022,
      title: "Perceiver-Actor: A Multi-Task Transformer for Robotic Manipulation",
      authors: "Mohit Shridhar, Lucas Manuelli, Dieter Fox",
      venue: "CoRL 2022",
      blurb: "Language-conditioned behavior cloning that detects the next best voxel action, learning 18 tasks from just a few demos each.",
      thumb: "assets/thumbs/peract.jpg", video: "assets/thumbs/peract.mp4",
      links: {
        website: "https://peract.github.io/",
        pdf: "https://peract.github.io/paper/peract_corl2022.pdf",
        video: "https://youtu.be/TB0g52N-3_Y",
        colab: "https://colab.research.google.com/drive/1wpaosDS94S0rmtGmdnP0J1TjS7mEM14V?usp=sharing",
        code: "https://github.com/peract/peract",
        talk: "https://www.youtube.com/watch?v=QcuXwmQgurE",
      },
    },
    {
      id: "cliport", featured: true, type: "conference", year: 2021,
      title: "CLIPort: What and Where Pathways for Robotic Manipulation",
      authors: "Mohit Shridhar, Lucas Manuelli, Dieter Fox",
      venue: "CoRL 2021",
      blurb: "A two-stream architecture combining CLIP's semantic understanding with Transporter's spatial precision for language-guided manipulation.",
      thumb: "assets/thumbs/cliport.jpg", video: "assets/thumbs/cliport.mp4",
      links: {
        website: "https://cliport.github.io/",
        pdf: "https://arxiv.org/pdf/2109.12098.pdf",
        video: "https://youtu.be/UdzoagBgWTA",
        code: "https://github.com/cliport/cliport",
      },
    },
    {
      id: "lg3d", type: "conference", year: 2021,
      title: "Language Grounding with 3D Objects",
      authors: "Jesse Thomason*, Mohit Shridhar*, Yonatan Bisk, Chris Paxton, Luke Zettlemoyer",
      venue: "CoRL 2021", links: { arXiv: "https://arxiv.org/abs/2107.12514", pdf: "https://arxiv.org/pdf/2107.12514" },
    },
    {
      id: "alfworld", featured: true, type: "conference", year: 2021,
      title: "ALFWorld: Aligning Text and Embodied Environments for Interactive Learning",
      authors: "Mohit Shridhar, Xingdi Yuan, Marc-Alexandre Côté, Yonatan Bisk, Adam Trischler, Matthew Hausknecht",
      venue: "ICLR 2021",
      blurb: "Learn abstract policies in a text-based world, then execute them in a visually grounded embodied environment.",
      textworld: true,
      links: {
        website: "https://alfworld.github.io/",
        arXiv: "https://arxiv.org/abs/2010.03768",
        pdf: "https://openreview.net/pdf?id=0IOX0YcCdTn",
        video: "https://youtu.be/eHdn7bryKyI",
        code: "https://github.com/alfworld/alfworld",
      },
    },
    {
      id: "alfred", featured: true, type: "conference", year: 2020,
      title: "ALFRED: A Benchmark for Interpreting Grounded Instructions for Everyday Tasks",
      authors: "Mohit Shridhar, Jesse Thomason, Daniel Gordon, Yonatan Bisk, Winson Han, Roozbeh Mottaghi, Luke Zettlemoyer, Dieter Fox",
      venue: "CVPR 2020",
      blurb: "A benchmark for mapping natural-language instructions and egocentric vision to long-horizon household action sequences.",
      thumb: "assets/thumbs/alfred.jpg", video: "assets/thumbs/alfred.mp4",
      links: {
        website: "https://askforalfred.com/",
        arXiv: "https://arxiv.org/abs/1912.01734",
        pdf: "https://arxiv.org/pdf/1912.01734.pdf",
        video: "https://www.youtube.com/watch?v=1XoRLNmXffo",
        code: "https://github.com/askforalfred/alfred",
      },
    },
    {
      id: "ingress-rss", type: "conference", year: 2018,
      title: "Interactive Visual Grounding of Referring Expressions for Human-Robot Interaction",
      authors: "Mohit Shridhar, David Hsu",
      venue: "RSS 2018",
      links: {
        abstract: "http://www.roboticsproceedings.org/rss14/p28.html",
        pdf: "http://www.roboticsproceedings.org/rss14/p28.pdf",
        video: "http://bit.ly/INGRESSvid",
        code: "https://github.com/MohitShridhar/ingress",
      },
    },
    {
      id: "xpose", type: "conference", year: 2017,
      title: "XPose: Reinventing User Interaction with Flying Cameras",
      authors: "Ziquan Lan, Mohit Shridhar, David Hsu, Shengdong Zhao",
      venue: "RSS 2017", award: "Best Systems Paper Award",
      links: {
        abstract: "http://www.roboticsproceedings.org/rss13/p06.html",
        pdf: "http://www.roboticsproceedings.org/rss13/p06.pdf",
        video: "https://www.youtube.com/watch?v=Vse7azIKZUE",
      },
    },

    // Journals
    {
      id: "survey-ijrr", type: "journal", year: 2026,
      title: "Bridging Language and Action: A Survey of Language-Conditioned Robot Manipulation",
      authors: "Xiangtong Yao, Hongkuan Zhou, Oier Mees, Yuan Meng, Ted Xiao, Yonatan Bisk, Jean Oh, Edward Johns, Mohit Shridhar, Dhruv Shah, Jesse Thomason, Kai Huang, Joyce Chai, Zhenshan Bing, Alois Knoll",
      venue: "IJRR 2026", links: { arXiv: "https://arxiv.org/abs/2312.10807", pdf: "https://arxiv.org/pdf/2312.10807" },
    },
    {
      id: "ingress-ijrr", type: "journal", year: 2020,
      title: "INGRESS: Interactive Visual Grounding of Referring Expressions",
      authors: "Mohit Shridhar, Dixant Mittal, David Hsu",
      venue: "IJRR 2020", links: {},
    },

    // Preprints
    {
      id: "eximo", type: "preprint", year: 2026,
      title: "Eximo: VLM Guided Exploration of VLA Policies",
      authors: "Bhavya Sukhija, Oliver Groth, Mohit Shridhar, Tim Hertweck, Michael Bloesch, Markus Wulfmeier, Abbas Abdolmaleki, Martin Riedmiller",
      venue: "arXiv 2026", links: { arXiv: "https://arxiv.org/abs/2608.19891", pdf: "https://arxiv.org/pdf/2608.19891" },
    },
    {
      id: "hvla", type: "preprint", year: 2026,
      title: "What Matters in Orchestrating Robot Policies: A Systematic Study of Hierarchical VLA Agents",
      authors: "Jiaheng Hu, Mohit Shridhar, Caden Lu, Dhruv Shah, Hao-Tien Lewis Chiang, Jie Tan, Annie Xie",
      venue: "arXiv 2026", links: { arXiv: "https://arxiv.org/abs/2606.10267", pdf: "https://arxiv.org/pdf/2606.10267" },
    },
    {
      id: "gemini-robotics-15", type: "preprint", year: 2025,
      title: "Gemini Robotics 1.5: Pushing the Frontier of Generalist Robots with Advanced Embodied Reasoning, Thinking, and Motion Transfer",
      authors: "Gemini Robotics Team",
      venue: "arXiv 2025", links: { arXiv: "https://arxiv.org/abs/2510.03342", pdf: "https://arxiv.org/pdf/2510.03342" },
    },
    {
      id: "exostart", type: "preprint", year: 2025,
      title: "ExoStart: Efficient Learning for Dexterous Manipulation with Sensorized Exoskeleton Demonstrations",
      authors: "Zilin Si, Jose Enrique Chen, M. Emre Karagozler, Antonia Bronars, Jonathan Hutchinson, Thomas Lampe, Nimrod Gileadi, Taylor Howell, Stefano Saliceti, Lukasz Barczyk, Ilan Olivarez Correa, Tom Erez, Mohit Shridhar, Murilo Fernandes Martins, Konstantinos Bousmalis, Nicolas Heess, Francesco Nori, Maria Bauza",
      venue: "arXiv 2025", links: { arXiv: "https://arxiv.org/abs/2506.11775", pdf: "https://arxiv.org/pdf/2506.11775" },
    },
    {
      id: "eai-retro", type: "preprint", year: 2022,
      title: "Retrospectives on the Embodied AI Workshop",
      authors: "Matt Deitke et al.",
      venue: "arXiv 2022", links: { arXiv: "https://arxiv.org/abs/2210.06849", pdf: "https://arxiv.org/pdf/2210.06849" },
    },

    // Workshops
    {
      id: "ssl3d", type: "workshop", year: 2023,
      title: "Self-Supervised 3D Representation Learning for Robotics",
      authors: "Ishika Singh, Anthony Liang, Mohit Shridhar, Jesse Thomason",
      venue: "ICRA PT4R Workshop 2023", links: {},
    },
    {
      id: "ssre", type: "workshop", year: 2017,
      title: "Grounding Spatio-Semantic Referring Expressions for Human-Robot Interaction",
      authors: "Mohit Shridhar, David Hsu",
      venue: "RSS Workshop on Spatial-Semantic Representations 2017", links: { arXiv: "https://arxiv.org/abs/1707.05720", pdf: "https://arxiv.org/pdf/1707.05720" },
    },

    // Thesis
    {
      id: "thesis", type: "thesis", year: 2023,
      title: "Acting with Language",
      authors: "Mohit Shridhar",
      venue: "PhD Thesis, University of Washington 2023", links: {},
    },
  ],

  experience: [
    { org: "Google DeepMind", role: "Research Scientist", place: "London", dates: "2024 — now", url: "https://deepmind.google/" },
    { org: "Dyson Robot Learning Lab", role: "Research Scientist", place: "London", dates: "2023 — 24", url: "https://stepjam.github.io/group/" },
    { org: "NVIDIA", role: "Research Intern, Seattle Robotics Lab", place: "Seattle", dates: "2022", url: "https://www.nvidia.com/en-us/research/robotics/" },
    { org: "Microsoft Research", role: "Research Intern, Reinforcement Learning", place: "Redmond", dates: "2020", url: "https://www.microsoft.com/en-us/research/group/reinforcement-learning-redmond/" },
    { org: "NVIDIA", role: "Research Intern, Seattle Robotics Lab", place: "Seattle", dates: "2020", url: "https://www.nvidia.com/en-us/research/robotics/" },
    { org: "M²AP Lab, NUS", role: "Research Assistant", place: "Singapore", dates: "2016 — 18" },
    { org: "Meta Co", role: "Computer Vision & Graphics Intern", place: "Redwood City", dates: "2015" },
    { org: "Hope Technik", role: "Robotics Intern", place: "Singapore", dates: "2014", url: "https://hopetechnik.com/" },
  ],

  education: [
    { org: "University of Washington", role: "PhD, Computer Science · advised by Dieter Fox", dates: "2018 — 23" },
    { org: "National University of Singapore", role: "B.Eng. Computer Engineering · Honors with Distinction", dates: "2012 — 16" },
    { org: "Stanford University", role: "NUS Overseas College, one-year program", dates: "2015" },
  ],
};
