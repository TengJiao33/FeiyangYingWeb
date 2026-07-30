(() => {
  const root = document.documentElement;
  const body = document.body;
  const page = body.dataset.page || "home";

  const copy = {
    en: {
      "title.home": "Feiyang Ying — Research Archive",
      "title.research": "Research — Feiyang Ying",
      "title.projects": "Projects — Feiyang Ying",
      "meta.home":
        "The personal research archive of Feiyang Ying, an undergraduate researcher working on language-model representations, evaluation, and reliable AI systems.",
      "meta.research":
        "Selected research by Feiyang Ying on semantic modeling, representation debiasing, and reliable language-model systems.",
      "meta.projects":
        "Open-source and engineering projects by Feiyang Ying, including EasyEdit, AetherWeave, and research workflow tools.",
      "nav.home": "Index",
      "nav.research": "Research",
      "nav.projects": "Projects",
      "header.note": "Personal research archive",
      "rail.issue": "Archive No. 01 / 2026",
      "common.read": "Read the work",
      "common.view": "View projects",
      "common.repository": "Repository",
      "common.github": "GitHub",
      "common.firstAuthor": "First author",
      "common.projectLead": "Project lead",
      "common.publicLinks": "Public links",
      "home.greeting": "Hi,",
      "home.introTitle": "I'm Feiyang.",
      "home.bioOne": "I am from Danyang, Jiangsu, China, and I study computing and AI.",
      "home.bioFields":
        'My interests currently sit around <span class="research-term term-blue">Natural Language Processing</span>, <span class="research-term term-teal">Large Language Models</span>, <span class="research-term term-plum">Model Behavior &amp; Evaluation</span>, and <span class="research-term term-blue">Reliable AI Systems</span>.',
      "home.bioResearch":
        "Across these areas, I keep returning to a few questions: how models use context, knowledge, and feedback; where their capabilities come from; and how those capabilities change across tasks and settings.",
      "home.bioTwo":
        "I hope to grow into a researcher and developer with both judgment and the ability to build—someone who can recognize questions worth pursuing and work through them carefully in research and code. Outside research, my interests are many and varied. I am always happy to connect.",
      "home.ledgerTitle": "Index of evidence",
      "home.ledgerNote": "A public summary of the current record.",
      "home.ledgerOne": "Manuscripts",
      "home.ledgerOneValue": "02 / first author",
      "home.ledgerTwo": "Open source",
      "home.ledgerTwoValue": "EasyEdit contributor",
      "home.ledgerThree": "Study",
      "home.ledgerThreeValue": "Data Science",
      "home.ledgerFour": "Rank",
      "home.ledgerFourValue": "03 / 67",
      "home.researchKicker": "01 / Publications & research",
      "home.researchTitle": "Recent publications and ongoing research.",
      "home.researchIntro":
        "Both manuscripts grew from a national undergraduate project on decision support from cross-platform online reviews. The first models fine-grained consumer trade-offs; the second intervenes at the representation level before ranking.",
      "home.researchFactOne": "02 first-author manuscripts",
      "home.researchFactTwo": "64,041 reviews in total",
      "home.researchFactThree": "National project",
      "home.openSourceKicker": "02 / Open-source experience",
      "home.openSourceTitle": "EasyEdit upstream contributions.",
      "home.openSourceIntro":
        "Since May 2026, I have worked remotely with ZJUNLP on EasyEdit. The work began with compatibility testing and expanded to code fixes, multi-GPU support, method integration, regression tests, and pull-request review.",
      "home.openSourceFactOne": "Remote RA · ZJUNLP",
      "home.openSourceFactTwo": "06 merged pull requests",
      "home.openSourceFactThree": "Since May 2026",
      "home.osOneTitle": "Six merged pull requests",
      "home.osOneBody":
        "PRs #671, #674, #677, #679, #681, and #703 cover Qwen / Transformers compatibility, documentation, parameter normalization, multi-device editing, and multi-GPU fixes.",
      "home.osTwoTitle": "Multi-GPU editing",
      "home.osTwoBody":
        "PR #681 added multi-device hook editing and passed a 26/26 dual-GPU test matrix plus 3/3 PMET boundary tests.",
      "home.osThreeTitle": "Method-level verification",
      "home.osThreeBody":
        "PR #703 fixed GRACE, WISE, and ULTRAEDIT multi-GPU paths; 6/6 targeted tests and 12/12 full tests passed.",
      "home.projectsKicker": "03 / Engineering projects",
      "home.projectsTitle": "Selected engineering projects.",
      "home.projectsIntro":
        "These projects cover interactive visualization, literature tracking, agent tooling, and data collection. Each entry links to a public repository.",
      "home.projectsFactOne": "04 selected repositories",
      "home.projectsFactTwo": "Web · AI · Data",
      "home.projectsFactThree": "Public source code",
      "home.easyeditType": "Open-source contribution",
      "home.easyeditBody":
        "Upstream work on model compatibility, multi-GPU execution, editing methods, and regression tests for an LLM knowledge-editing framework.",
      "home.aetherType": "Interactive system",
      "home.aetherBody":
        "A real-time 3D digital-twin engine for coordinating more than 500 simulated drones.",
      "home.digestType": "Research workflow",
      "home.digestBody":
        "An automated system for tracking, enriching, and summarizing papers around focused research directions.",
      "home.skillopsType": "Agent tooling",
      "home.skillopsBody":
        "A local-first workbench for authoring, evaluating, versioning, and hardening agent skills.",
      "home.backgroundKicker": "04 / Education & awards",
      "home.backgroundTitle": "Education, awards, and language scores.",
      "home.education": "Education",
      "home.degree": "Data Science & Big Data Technology",
      "home.school": "School of Big Data & Software Engineering",
      "home.gpa": "GPA 3.7897 / 4.0",
      "home.rank": "Recalculated rank 3 / 67",
      "home.honors": "Selected honors",
      "home.honorOne": "National Scholarship",
      "home.honorFour": "Chongqing University First-Class Scholarship",
      "home.honorTwo": "National English Competition · First Prize",
      "home.honorThree": "Chinese Collegiate Computing Competition · First Prize",
      "home.languageScore": "CET-4 645 · CET-6 527",
      "home.manifestoKicker": "Currently / Jul 2026",
      "home.manifesto":
        "Revising the IPM manuscript, continuing EasyEdit upstream work, and extending representation-level methods toward language-model evaluation.",
      "home.manifestoNote":
        "Research interests: representation analysis, model editing, LLM evaluation, and reliable agent communication.",
      "research.kicker": "Research archive / 01",
      "research.title": "Selected research.",
      "research.intro":
        "I study how text becomes representation, how unwanted signals enter that representation, and how an intervention changes the decisions built on top.",
      "research.thread": "Semantic modeling · Representation analysis · LLM reliability",
      "research.oneStatus": "Minor revision",
      "research.oneMeta": "First author · IPM · 2026",
      "research.oneBody":
        "Online reviews rarely express one clean preference. This work extracts aspect–opinion–sentiment structures with a QLoRA-adapted Qwen model, maps sentiment into a continuous space, and models compensatory consumer trade-offs for decision support.",
      "research.twoStatus": "Under review",
      "research.twoMeta": "First author · AEI · 2026",
      "research.twoBody":
        "Platform bias is often handled after text has already been compressed into scalar scores. This work probes representation-level platform signals, removes their linear directions with LEACE, and aligns cross-platform semantics before ranking.",
      "research.threeStatus": "Ongoing",
      "research.threeMeta": "National undergraduate innovation project",
      "research.threeTitle": "Data-driven decision support from cross-platform online reviews",
      "research.threeBody":
        "I lead a project connecting the two research lines above: extracting decision-relevant meaning from real reviews, then making representations more comparable across platforms.",
      "research.questionsKicker": "Current research interests",
      "research.questionsTitle": "Directions I am actively developing.",
      "research.questionsNote":
        "These topics extend my existing work in semantic modeling, representation intervention, and open-source LLM tooling.",
      "research.qOne": "Representation analysis",
      "research.qOneBody":
        "Probe representations for platform, sentiment, and task signals; then measure what remains after a controlled intervention.",
      "research.qTwo": "Model editing & evaluation",
      "research.qTwoBody":
        "Evaluate knowledge edits for efficacy, locality, robustness, and consistency across devices and model implementations.",
      "research.qThree": "Reliable agent systems",
      "research.qThreeBody":
        "Test whether exchanged information improves receiver-conditioned reasoning under matched budgets and explicit controls.",
      "research.publicTitle": "Manuscript links will appear when public versions are ready.",
      "research.publicBody":
        "Status labels describe the current process; they do not imply acceptance. Code and preprints will be linked only when they are ready for public use.",
      "projects.kicker": "Systems archive / 02",
      "projects.title": "Selected systems.",
      "projects.intro":
        "Open-source contributions, research tools, and interactive systems. I care about explicit assumptions, repeatable tests, and engineering that makes failure visible.",
      "projects.thread": "Open source · Research tooling · Interactive systems",
      "projects.easyeditType": "Open-source contribution · Active",
      "projects.easyeditBody":
        "Upstream development for a knowledge-editing framework, including model compatibility, multi-GPU execution, device placement, documentation, and regression tests.",
      "projects.aetherType": "Digital twin",
      "projects.aetherBody":
        "A low-altitude economy AI digital-twin engine with real-time 3D visualization and scheduling for more than 500 simulated drones.",
      "projects.digestType": "Literature workflow",
      "projects.digestBody":
        "An automated research digest and dashboard for tracking, enriching, and summarizing recent arXiv papers around focused directions.",
      "projects.skillopsType": "Agent tooling",
      "projects.skillopsBody":
        "A local-first workbench for authoring, evaluating, versioning, and hardening agent skills before they enter real workflows.",
      "projects.trendType": "Model intelligence",
      "projects.trendBody":
        "An automated tracker for model rankings and ecosystem changes across Hugging Face, OpenRouter, LMSYS, and Artificial Analysis.",
      "projects.carsType": "Data pipeline",
      "projects.carsBody":
        "A Python collection pipeline for automotive user-generated content across major Chinese vertical platforms, built for downstream review research.",
      "projects.principleKicker": "Implementation standard",
      "projects.principle":
        "Tests, reproducible setup, and documented failure cases are part of the project — not afterthoughts.",
      "projects.principleBody":
        "My recent EasyEdit work includes targeted regression matrices, multi-GPU boundary tests, and method-level verification on real execution paths.",
      "projects.all": "All repositories",
      "footer.note": "Research · Open source · Projects",
    },
    cn: {
      "title.home": "应飞扬 — 个人研究档案",
      "title.research": "研究 — 应飞扬",
      "title.projects": "项目 — 应飞扬",
      "meta.home":
        "应飞扬的个人研究档案，记录语言模型表征、评估与可靠人工智能系统相关研究。",
      "meta.research": "应飞扬在语义建模、表征去偏和可靠语言模型系统方向的代表性研究。",
      "meta.projects": "应飞扬参与的开源与工程项目，包括 EasyEdit、AetherWeave 和研究工作流工具。",
      "nav.home": "索引",
      "nav.research": "研究",
      "nav.projects": "项目",
      "header.note": "个人研究档案",
      "rail.issue": "档案第一号 / 2026",
      "common.read": "阅读研究",
      "common.view": "查看项目",
      "common.repository": "项目仓库",
      "common.github": "GitHub",
      "common.firstAuthor": "第一作者",
      "common.projectLead": "项目负责人",
      "common.publicLinks": "公开链接",
      "home.greeting": "你好，",
      "home.introTitle": "我是飞扬。",
      "home.bioOne": "我来自中国江苏丹阳，正在学习计算机与人工智能。",
      "home.bioFields":
        '我目前关注<span class="research-term term-blue">自然语言处理</span>、<span class="research-term term-teal">语言模型</span>、<span class="research-term term-plum">模型行为与评估</span>，以及<span class="research-term term-blue">可靠智能系统</span>。',
      "home.bioResearch":
        "在这些方向里，我经常回到几个问题：模型如何使用上下文、知识与反馈，能力从哪里产生，以及这些能力会怎样随着任务与环境发生变化。",
      "home.bioTwo":
        "我希望成为一名既有判断力、也有实现能力的研究者和开发者：能够找到真正值得研究的问题，也能用研究和代码把它们做扎实。研究之外，我的兴趣很多且杂。期待交流。",
      "home.ledgerTitle": "证据索引",
      "home.ledgerNote": "当前情况的公开摘要。",
      "home.ledgerOne": "论文",
      "home.ledgerOneValue": "02 / 第一作者",
      "home.ledgerTwo": "开源",
      "home.ledgerTwoValue": "EasyEdit 贡献者",
      "home.ledgerThree": "专业",
      "home.ledgerThreeValue": "数据科学",
      "home.ledgerFour": "排名",
      "home.ledgerFourValue": "03 / 67",
      "home.researchKicker": "01 / 论文与研究",
      "home.researchTitle": "近期论文与在研项目。",
      "home.researchIntro":
        "两篇论文都来自跨平台在线评论决策支持的国家级大创项目。第一篇建模细粒度消费者权衡；第二篇在排序前直接干预表征中的平台信号。",
      "home.researchFactOne": "02 篇第一作者论文",
      "home.researchFactTwo": "共 64,041 条评论",
      "home.researchFactThree": "国家级大创项目",
      "home.openSourceKicker": "02 / 开源经历",
      "home.openSourceTitle": "EasyEdit 上游贡献。",
      "home.openSourceIntro":
        "自 2026 年 5 月起，我在 ZJUNLP 远程参与 EasyEdit。工作从兼容性测试扩展到代码修复、多 GPU 支持、方法接入、回归测试和 PR 评审。",
      "home.openSourceFactOne": "远程 RA · ZJUNLP",
      "home.openSourceFactTwo": "06 项 PR 已合并",
      "home.openSourceFactThree": "始于 2026 年 5 月",
      "home.osOneTitle": "六项 PR 已合并",
      "home.osOneBody":
        "PR #671、#674、#677、#679、#681 和 #703 覆盖 Qwen / Transformers 兼容、文档、参数规范化、多卡编辑与多 GPU 修复。",
      "home.osTwoTitle": "多 GPU 编辑",
      "home.osTwoBody":
        "PR #681 增加多卡 hook 编辑支持；双 GPU 测试矩阵 26/26 通过，PMET 边界测试 3/3 通过。",
      "home.osThreeTitle": "方法级验证",
      "home.osThreeBody":
        "PR #703 修复 GRACE、WISE 和 ULTRAEDIT 的多 GPU 路径；定向测试 6/6、完整测试 12/12 通过。",
      "home.projectsKicker": "03 / 工程项目",
      "home.projectsTitle": "代表性工程项目。",
      "home.projectsIntro":
        "这些项目覆盖交互可视化、文献追踪、智能体工具和数据采集。每个条目都链接到公开仓库。",
      "home.projectsFactOne": "04 个代表性仓库",
      "home.projectsFactTwo": "Web · AI · 数据",
      "home.projectsFactThree": "公开源代码",
      "home.easyeditType": "开源贡献",
      "home.easyeditBody":
        "围绕模型兼容、多 GPU 执行、编辑方法与回归测试，为大语言模型知识编辑框架贡献上游代码。",
      "home.aetherType": "交互系统",
      "home.aetherBody": "面向五百余架模拟无人机实时协同的三维数字孪生引擎。",
      "home.digestType": "研究工作流",
      "home.digestBody": "围绕特定研究方向，自动追踪、补充与总结最新论文。",
      "home.skillopsType": "智能体工具",
      "home.skillopsBody": "用于编写、评估、版本管理与加固智能体技能的本地优先工作台。",
      "home.backgroundKicker": "04 / 教育与奖项",
      "home.backgroundTitle": "教育经历、奖项与英语成绩。",
      "home.education": "教育经历",
      "home.degree": "数据科学与大数据技术",
      "home.school": "大数据与软件学院",
      "home.gpa": "绩点 3.7897 / 4.0",
      "home.rank": "重算专业排名 3 / 67",
      "home.honors": "代表性荣誉",
      "home.honorOne": "国家奖学金",
      "home.honorFour": "重庆大学甲等奖学金",
      "home.honorTwo": "全国大学生英语竞赛一等奖",
      "home.honorThree": "中国大学生计算机设计大赛一等奖",
      "home.languageScore": "CET-4 645 · CET-6 527",
      "home.manifestoKicker": "当前工作 / 2026 年 7 月",
      "home.manifesto": "完成 IPM 论文小修，继续参与 EasyEdit 上游开发，并把表征层方法延伸到语言模型评估。",
      "home.manifestoNote": "研究兴趣：表征分析、模型编辑、语言模型评估与可靠的智能体通信。",
      "research.kicker": "研究档案 / 01",
      "research.title": "代表性研究。",
      "research.intro":
        "我关注文本如何成为表征、不必要的信号如何进入表征，以及一次干预会怎样改变建立在表征之上的决策。",
      "research.thread": "语义建模 · 表征分析 · 语言模型可靠性",
      "research.oneStatus": "小修",
      "research.oneMeta": "第一作者 · IPM · 2026",
      "research.oneBody":
        "在线评论很少表达单一而清晰的偏好。这项工作使用经 QLoRA 适配的 Qwen 模型提取方面—观点—情感结构，将情感映射到连续空间，并为决策支持建模消费者的补偿性权衡。",
      "research.twoStatus": "审稿中",
      "research.twoMeta": "第一作者 · AEI · 2026",
      "research.twoBody":
        "平台偏差常在文本已被压缩为标量之后才受到处理。这项工作在表征层探测平台信号，使用 LEACE 移除其线性方向，并在排序前对齐跨平台语义。",
      "research.threeStatus": "进行中",
      "research.threeMeta": "国家级大学生创新训练项目",
      "research.threeTitle": "基于跨平台在线评论的数据驱动决策支持",
      "research.threeBody":
        "我负责的项目连接上述两条研究线：先从真实评论中提取与决策有关的意义，再使不同平台的表征具有更好的可比性。",
      "research.questionsKicker": "当前研究兴趣",
      "research.questionsTitle": "正在继续推进的方向。",
      "research.questionsNote":
        "这些方向延续我在语义建模、表征干预和大语言模型开源工具方面的已有工作。",
      "research.qOne": "表征分析",
      "research.qOneBody": "探测表征中的平台、情感与任务信号，并测量受控干预之后仍保留的信息。",
      "research.qTwo": "模型编辑与评估",
      "research.qTwoBody": "从有效性、局部性、鲁棒性以及跨设备和模型实现的一致性评估知识编辑。",
      "research.qThree": "可靠智能体系统",
      "research.qThreeBody": "在相同预算和显式对照下，检验信息交换能否改善接收方条件化推理。",
      "research.publicTitle": "公开版本准备完成后，论文链接会出现在这里。",
      "research.publicBody":
        "状态标签只描述当前流程，并不意味着论文已被接收。代码和预印本只会在真正适合公开使用时提供。",
      "projects.kicker": "系统档案 / 02",
      "projects.title": "代表性系统。",
      "projects.intro":
        "这里记录开源贡献、研究工具和交互系统。我关心显式假设、可重复测试，以及能够让失败保持可见的工程。",
      "projects.thread": "开源 · 研究工具 · 交互系统",
      "projects.easyeditType": "开源贡献 · 持续进行",
      "projects.easyeditBody":
        "为知识编辑框架贡献上游开发，包括模型兼容、多 GPU 执行、设备放置、文档与回归测试。",
      "projects.aetherType": "数字孪生",
      "projects.aetherBody": "低空经济人工智能数字孪生引擎，支持五百余架模拟无人机的实时三维可视化与调度。",
      "projects.digestType": "文献工作流",
      "projects.digestBody": "围绕特定方向，自动追踪、补充和总结最新 arXiv 论文的研究摘要系统与仪表板。",
      "projects.skillopsType": "智能体工具",
      "projects.skillopsBody": "智能体技能进入真实工作流之前，用于编写、评估、版本管理和加固的本地优先工作台。",
      "projects.trendType": "模型情报",
      "projects.trendBody":
        "自动追踪 Hugging Face、OpenRouter、LMSYS 与 Artificial Analysis 模型排名和生态变化。",
      "projects.carsType": "数据流水线",
      "projects.carsBody": "面向中国主要汽车垂直平台用户生成内容的 Python 采集流水线，为评论研究提供数据。",
      "projects.principleKicker": "实现标准",
      "projects.principle": "测试、可复现设置和已记录的失败案例，本来就是项目的一部分。",
      "projects.principleBody":
        "我近期的 EasyEdit 工作包括定向回归矩阵、多 GPU 边界测试，以及真实执行路径上的方法级验证。",
      "projects.all": "全部仓库",
      "footer.note": "研究 · 开源 · 项目",
    },
  };

  const titleNode = document.querySelector("title");
  const descriptionNode = document.querySelector('meta[name="description"]');
  const languageButtons = [...document.querySelectorAll("[data-language]")];
  const languageLinks = [...document.querySelectorAll("[data-language-link]")];

  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  const savedLanguage = localStorage.getItem("fy-language");
  const initialLanguage = ["en", "cn"].includes(requestedLanguage)
    ? requestedLanguage
    : ["en", "cn"].includes(savedLanguage)
      ? savedLanguage
      : "en";

  const updateInternalLinks = (language) => {
    languageLinks.forEach((link) => {
      const url = new URL(link.getAttribute("href"), window.location.href);
      if (language === "cn") {
        url.searchParams.set("lang", "cn");
      } else {
        url.searchParams.delete("lang");
      }
      link.href = url.href;
    });
  };

  const applyLanguage = (language, persist = true) => {
    const dictionary = copy[language];
    root.lang = language === "cn" ? "zh-CN" : "en";
    root.dataset.lang = language;

    document.querySelectorAll("[data-copy]").forEach((node) => {
      const value = dictionary[node.dataset.copy];
      if (value !== undefined) node.textContent = value;
    });

    document.querySelectorAll("[data-copy-rich]").forEach((node) => {
      const value = dictionary[node.dataset.copyRich];
      if (value !== undefined) node.innerHTML = value;
    });

    languageButtons.forEach((button) => {
      const isActive = button.dataset.language === language;
      button.setAttribute("aria-pressed", String(isActive));
    });

    if (titleNode) titleNode.textContent = dictionary[`title.${page}`];
    if (descriptionNode) descriptionNode.content = dictionary[`meta.${page}`];
    updateInternalLinks(language);

    const currentUrl = new URL(window.location.href);
    if (language === "cn") {
      currentUrl.searchParams.set("lang", "cn");
    } else {
      currentUrl.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", currentUrl);

    if (persist) localStorage.setItem("fy-language", language);
  };

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language));
  });
  applyLanguage(initialLanguage, false);

  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === page) link.setAttribute("aria-current", "page");
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 },
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  const scrollProgress = document.querySelector("[data-scroll-progress]");
  const updateScrollProgress = () => {
    if (!scrollProgress) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? window.scrollY / total : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  };
  updateScrollProgress();
  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (!finePointer || reduceMotion) return;

  const cursor = document.querySelector("[data-cursor]");
  const cursorLabel = cursor?.querySelector("[data-cursor-label]");
  let currentX = window.innerWidth / 2;
  let currentY = window.innerHeight / 2;
  let targetX = currentX;
  let targetY = currentY;

  if (cursor) {
    body.classList.add("cursor-ready");

    const renderCursor = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      requestAnimationFrame(renderCursor);
    };
    renderCursor();

    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        cursor.classList.add("is-visible");
      },
      { passive: true },
    );

    document.querySelectorAll("[data-cursor-text]").forEach((node) => {
      node.addEventListener("pointerenter", () => {
        cursor.classList.add("is-active");
        if (cursorLabel) cursorLabel.textContent = node.dataset.cursorText;
      });
      node.addEventListener("pointerleave", () => {
        cursor.classList.remove("is-active");
        if (cursorLabel) cursorLabel.textContent = "";
      });
    });

    document.documentElement.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
  }

  document.querySelectorAll(".terminal-window").forEach((terminal) => {
    const form = terminal.querySelector("[data-terminal-form]");
    const input = terminal.querySelector("[data-terminal-input]");
    const output = terminal.querySelector("[data-terminal-output]");
    const commandEcho = terminal.querySelector("[data-terminal-command]");
    if (!form || !input || !output || !commandEcho) return;

    const responses = {
      help: `
        <p class="terminal-message"><strong>whoami</strong> — profile &nbsp; <strong>stack</strong> — tools<br />
        <strong>research</strong> — current work &nbsp; <strong>clear</strong> — reset</p>
      `,
      whoami: `
        <p><span>Name</span><i>:</i><strong>Feiyang Ying</strong></p>
        <p><span>Role</span><i>:</i>Data Science Researcher</p>
        <p><span>Code</span><i>:</i>Python / C++ / TypeScript</p>
        <p><span>Stack</span><i>:</i>PyTorch / Transformers / PEFT</p>
        <p><span>Focus</span><i>:</i><strong>NLP × Reliable Systems</strong></p>
        <p><span>Build</span><i>:</i>02 papers / 06 merged PRs</p>
      `,
      stack: `
        <p><span>Core</span><i>:</i><strong>Python / C++ / TypeScript</strong></p>
        <p><span>ML</span><i>:</i>PyTorch / Transformers / PEFT</p>
        <p><span>Ops</span><i>:</i>CUDA / Git / Docker</p>
        <p><span>Mode</span><i>:</i>research + build</p>
      `,
      research: `
        <p><span>Paper</span><i>:</i>02 first-author manuscripts</p>
        <p><span>IPM</span><i>:</i><strong>minor revision</strong></p>
        <p><span>AEI</span><i>:</i>under review</p>
        <p><span>OSS</span><i>:</i>06 merged EasyEdit PRs</p>
      `,
    };

    const runCommand = (rawCommand) => {
      const command = rawCommand.trim().toLowerCase() || "help";
      commandEcho.textContent = command;
      if (command === "clear") {
        output.replaceChildren();
      } else if (responses[command]) {
        output.innerHTML = responses[command];
      } else {
        output.innerHTML = `<p class="terminal-message">command not found. Type <strong>help</strong>.</p>`;
      }
      input.value = "";
      input.focus({ preventScroll: true });
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      runCommand(input.value);
    });

    terminal.querySelectorAll("[data-terminal-shortcut]").forEach((shortcut) => {
      shortcut.addEventListener("click", () => runCommand(shortcut.dataset.terminalShortcut || "help"));
    });
  });

  const copyContactValue = async (value) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }

    const fallback = document.createElement("textarea");
    fallback.value = value;
    fallback.setAttribute("readonly", "");
    fallback.style.position = "fixed";
    fallback.style.opacity = "0";
    document.body.append(fallback);
    fallback.select();
    document.execCommand("copy");
    fallback.remove();
  };

  document.querySelectorAll("[data-copy-contact]").forEach((label) => {
    const originalTooltip = label.dataset.tooltip;
    label.addEventListener("click", async () => {
      try {
        await copyContactValue(label.dataset.copyContact);
        label.dataset.tooltip =
          root.dataset.lang === "cn"
            ? `已复制 · ${label.dataset.copyContact}`
            : `Copied · ${label.dataset.copyContact}`;
        label.classList.add("is-copied");
        window.setTimeout(() => {
          label.classList.remove("is-copied");
          label.dataset.tooltip = originalTooltip;
        }, 1600);
      } catch {
        label.dataset.tooltip =
          root.dataset.lang === "cn"
            ? `请手动复制 · ${label.dataset.copyContact}`
            : `Copy manually · ${label.dataset.copyContact}`;
        label.classList.add("is-copied");
      }
    });
  });

  document.querySelectorAll("[data-magnetic]").forEach((node) => {
    node.addEventListener("pointermove", (event) => {
      const rect = node.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      node.style.transform = `translate(${x * 0.08}px, ${y * 0.1}px)`;
    });
    node.addEventListener("pointerleave", () => {
      node.style.transform = "";
    });
  });
})();
