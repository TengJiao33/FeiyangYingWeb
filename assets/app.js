import { initCore } from "./js/core.js";
import { initPageMotion } from "./js/reveal.js";
import { initPointerEffects } from "./js/pointer.js";
import { createSafeStorage, safeInit } from "./js/utils.js";

(() => {
  const root = document.documentElement;
  const body = document.body;
  const page = body.dataset.page || "home";

  const copy = {
    en: {
      "title.home": "Feiyang Ying — Research Archive",
      "title.research": "Research — Feiyang Ying",
      "title.projects": "Projects — Feiyang Ying",
      "title.notes": "Notes — Feiyang Ying",
      "title.note": "A note before the notes — Feiyang Ying",
      "meta.home":
        "The personal research archive of Feiyang Ying, an undergraduate researcher working on language-model representations, evaluation, and reliable AI systems.",
      "meta.research":
        "Selected research by Feiyang Ying on semantic modeling, representation debiasing, and reliable language-model systems.",
      "meta.projects":
        "Engineering and research systems by Feiyang Ying, including AetherWeave, ArXiv Daily Digest, and local agent tooling.",
      "meta.notes":
        "Notes by Feiyang Ying on research, building, and ideas worth keeping.",
      "meta.note":
        "Why Feiyang Ying keeps a notes archive for research fragments, project retrospectives, and unfinished ideas worth remembering.",
      "nav.home": "Index",
      "nav.research": "Research",
      "nav.projects": "Projects",
      "nav.notes": "Notes",
      "header.note": "Personal research archive",
      "rail.issue": "Archive No. 01 / 2026",
      "common.read": "Read the work",
      "common.view": "View projects",
      "common.repository": "Repository",
      "common.github": "GitHub",
      "common.firstAuthor": "First author",
      "common.projectLead": "Project lead",
      "common.publicLinks": "Public links",
      "contact.qq": "QQ",
      "contact.wechat": "WeChat",
      "contact.xiaohongshu": "Xiaohongshu",
      "contact.qrOpen": "Open QR code.",
      "contact.qrTooltip": "Scan QR",
      "contact.qrClose": "Close QR code",
      "contact.qrCard": "QR contact card",
      "home.greeting": "Hi,",
      "home.introTitle": "I'm Feiyang.",
      "home.bioOne":
        "I am an undergraduate in Data Science and Big Data Technology at Chongqing University, originally from Danyang, Jiangsu.",
      "home.bioFields":
        'My interests currently sit around <span class="research-term term-blue">Natural Language Processing</span>, <span class="research-term term-teal">Large Language Models</span>, <span class="research-term term-plum">Model Behavior &amp; Evaluation</span>, and <span class="research-term term-blue">Reliable AI Systems</span>.',
      "home.bioTwo":
        "I want to pair research judgment with the ability to build: choosing worthwhile questions, then testing them carefully in research and code. I am always happy to connect.",
      "home.heartPrompt": "Send a heart",
      "home.heartLiked": "Heart sent — thank you!",
      "home.heartLoading": "Loading shared heart count",
      "home.heartUnavailable": "Heart counter temporarily unavailable",
      "home.heartHint": "Leave a little heart!",
      "home.heartHintLiked": "Thank you! 💗",
      "home.heartHintLoading": "Counting hearts…",
      "home.heartHintUnavailable": "The heart counter will be back soon.",
      "home.newsTitle": "News! ✨",
      "home.newsOneDate": "2026.07",
      "home.newsOne":
        '📝 Revising our PTOC paper after a minor-revision decision from <strong class="news-focus">IPM</strong>.',
      "home.newsTwoDate": "2026.05",
      "home.newsTwo":
        '💻 Won <strong class="news-focus">Provincial First Prize</strong> in the Chinese Collegiate Computing Competition (4C)!',
      "home.newsThreeDate": "2026",
      "home.newsThree":
        '🔍 Our cross-platform ranking paper is under review at <strong class="news-focus">AEI</strong>.',
      "home.newsFourDate": "2025.10",
      "home.newsFour": '🏅 Received the <strong class="news-focus">National Scholarship</strong>!',
      "home.newsFiveDate": "2025.03",
      "home.newsFive":
        '🏆 Won <strong class="news-focus">First Prize</strong> in the National English Competition for College Students!',
      "home.researchHeading": "Publications & research",
      "home.researchIndexMeta": "02 first-author manuscripts · 64,041 reviews · National project",
      "home.paperOneSummary":
        "Extracts aspect–opinion–sentiment structures with a QLoRA-adapted Qwen model, then models compensatory consumer trade-offs for decision support.",
      "home.paperTwoSummary":
        "Probes platform signals in review representations, removes their linear directions with LEACE, and aligns cross-platform semantics before ranking.",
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
        "Research tools, data systems, and interactive projects. I care about explicit assumptions, repeatable tests, and engineering that makes failure visible.",
      "projects.thread": "Research tooling · Data systems · Interactive systems",
      "projects.chemvellumType": "Scientific writing system",
      "projects.chemvellumBody":
        "An agent-facing chemistry-review system that connects literature discovery, full-text evidence, citations, figures, and deterministic DOCX/PDF export in one inspected workflow.",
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
        "Each listed system links to a public repository where its implementation and project history can be inspected.",
      "projects.all": "All repositories",
      "notes.kicker": "Notes archive / 03",
      "notes.title": "Notes.",
      "notes.intro":
        "Research fragments, project retrospectives, and thoughts that do not need to become conclusions yet.",
      "notes.thread": "Fragments · Essays · Work in progress",
      "notes.count": "01 published note",
      "notes.formats": "Fragment / Essay",
      "notes.pinned": "Pinned",
      "notes.essay": "Essay",
      "notes.firstDate": "July 30, 2026",
      "notes.firstTitle": "A note before the notes",
      "notes.firstExcerpt":
        "Why this page exists, what belongs here, and what does not need to become a formal result.",
      "notes.read": "Read note",
      "notes.future": "More entries will appear when there is something real to keep.",
      "notes.articleKicker": "Pinned note / 2026.07.30",
      "notes.articleLead":
        "A place for research fragments, project retrospectives, and thoughts that are unfinished but worth keeping.",
      "notes.articleOne":
        "Not every thought needs to become a paper, a project README, or a public result. Some ideas are unfinished, but still worth keeping.",
      "notes.articleTwo":
        "This space is for those ideas. If a few lines are enough, I will leave a fragment. If a question needs to be worked through, I will write an essay.",
      "notes.articleThree":
        "The subjects may move between research, building, and ordinary life. The standard is simple: write only when there is something I want to remember.",
      "notes.back": "Back to notes",
      "footer.note": "Research · Projects · Notes",
    },
    cn: {
      "title.home": "应飞扬 — 个人研究档案",
      "title.research": "研究 — 应飞扬",
      "title.projects": "项目 — 应飞扬",
      "title.notes": "随记 — 应飞扬",
      "title.note": "写在前面 — 应飞扬",
      "meta.home":
        "应飞扬的个人研究档案，记录语言模型表征、评估与可靠人工智能系统相关研究。",
      "meta.research": "应飞扬在语义建模、表征去偏和可靠语言模型系统方向的代表性研究。",
      "meta.projects": "应飞扬的工程与研究系统，包括 AetherWeave、ArXiv Daily Digest 和本地智能体工具。",
      "meta.notes": "应飞扬关于研究、项目和一些值得留下的想法的随记。",
      "meta.note": "应飞扬为什么保留一个空间，记录研究片段、项目复盘和尚未完成但值得记住的想法。",
      "nav.home": "索引",
      "nav.research": "研究",
      "nav.projects": "项目",
      "nav.notes": "随记",
      "header.note": "个人研究档案",
      "rail.issue": "档案第一号 / 2026",
      "common.read": "阅读研究",
      "common.view": "查看项目",
      "common.repository": "项目仓库",
      "common.github": "GitHub",
      "common.firstAuthor": "第一作者",
      "common.projectLead": "项目负责人",
      "common.publicLinks": "公开链接",
      "contact.qq": "QQ",
      "contact.wechat": "微信",
      "contact.xiaohongshu": "小红书",
      "contact.qrOpen": "打开二维码。",
      "contact.qrTooltip": "扫码添加",
      "contact.qrClose": "关闭二维码",
      "contact.qrCard": "二维码名片",
      "home.greeting": "你好，",
      "home.introTitle": "我是飞扬。",
      "home.bioOne": "我是重庆大学数据科学与大数据技术专业本科生，来自江苏丹阳。",
      "home.bioFields":
        '我目前关注<span class="research-term term-blue">自然语言处理</span>、<span class="research-term term-teal">语言模型</span>、<span class="research-term term-plum">模型行为与评估</span>，以及<span class="research-term term-blue">可靠智能系统</span>。',
      "home.bioTwo":
        "我希望兼具研究判断与实现能力：找到值得追问的问题，再用研究和代码认真检验。期待交流。",
      "home.heartPrompt": "送上一颗小心心",
      "home.heartLiked": "已收到你的小心心，谢谢！",
      "home.heartLoading": "正在加载全站点赞数",
      "home.heartUnavailable": "点赞暂时不可用",
      "home.heartHint": "给我留一颗小心心吧！",
      "home.heartHintLiked": "谢谢你！💗",
      "home.heartHintLoading": "正在数小心心…",
      "home.heartHintUnavailable": "点赞计数稍后恢复。",
      "home.newsTitle": "动态！✨",
      "home.newsOneDate": "2026.07",
      "home.newsOne":
        '📝 根据 <strong class="news-focus">IPM</strong> 的小修意见修改 PTOC 论文。',
      "home.newsTwoDate": "2026.05",
      "home.newsTwo":
        '💻 获中国大学生计算机设计大赛（4C）<strong class="news-focus">省级一等奖</strong>！',
      "home.newsThreeDate": "2026",
      "home.newsThree":
        '🔍 跨平台排序论文正在 <strong class="news-focus">AEI</strong> 审稿中。',
      "home.newsFourDate": "2025.10",
      "home.newsFour": '🏅 获得 <strong class="news-focus">国家奖学金</strong>！',
      "home.newsFiveDate": "2025.03",
      "home.newsFive": '🏆 获全国大学生英语竞赛<strong class="news-focus">一等奖</strong>！',
      "home.researchHeading": "论文与研究",
      "home.researchIndexMeta": "02 篇第一作者论文 · 64,041 条评论 · 国家级大创",
      "home.paperOneSummary":
        "使用经 QLoRA 适配的 Qwen 模型抽取方面—观点—情感结构，并进一步建模消费者的补偿性权衡。",
      "home.paperTwoSummary":
        "探测评论表征中的平台信号，用 LEACE 移除其线性方向，并在排序前对齐跨平台语义。",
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
        "这里记录研究工具、数据系统和交互项目。我关心显式假设、可重复测试，以及能够让失败保持可见的工程。",
      "projects.thread": "研究工具 · 数据系统 · 交互系统",
      "projects.chemvellumType": "科研写作系统",
      "projects.chemvellumBody":
        "面向智能体的化学综述系统，将文献发现、全文证据、引文、图表与确定性的 DOCX/PDF 导出连接为一套可检查工作流。",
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
        "每个系统都链接到公开仓库，可以直接查看实现与项目历史。",
      "projects.all": "全部仓库",
      "notes.kicker": "随记档案 / 03",
      "notes.title": "随记。",
      "notes.intro": "记录研究片段、项目复盘，以及暂时不需要成为结论的想法。",
      "notes.thread": "短记 · 长文 · 未完成的想法",
      "notes.count": "01 篇已发布",
      "notes.formats": "短记 / 长文",
      "notes.pinned": "置顶",
      "notes.essay": "长文",
      "notes.firstDate": "2026 年 7 月 30 日",
      "notes.firstTitle": "写在前面",
      "notes.firstExcerpt": "这个页面为什么存在、什么会写在这里，以及什么不必成为正式成果。",
      "notes.read": "阅读随记",
      "notes.future": "真正有值得留下的东西时，新的记录会出现在这里。",
      "notes.articleKicker": "置顶随记 / 2026.07.30",
      "notes.articleLead": "这里记录研究片段、项目复盘，以及尚未完成但值得留下的想法。",
      "notes.articleOne":
        "不是所有想法都需要成为论文、项目说明或公开成果。有些想法尚未完成，但仍然值得留下。",
      "notes.articleTwo":
        "这里用来记录这些内容。几句话说得清，就写成短记；需要完整展开，就写成长文。",
      "notes.articleThree":
        "主题可以在研究、项目和日常生活之间变化。标准只有一个：确实有想留下的东西时再写。",
      "notes.back": "返回随记",
      "footer.note": "研究 · 项目 · 随记",
    },
  };


  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const storage = createSafeStorage();

  safeInit("page motion", () => initPageMotion({ root, reduceMotion }));

  const i18n = safeInit("core", () => initCore({ copy, storage, root, body, page }));
  const getDictionary = () => i18n?.getDictionary() || copy[root.dataset.lang] || copy.en;
  const subscribeLanguage = (listener) => i18n?.subscribe(listener);

  safeInit("pointer effects", () =>
    initPointerEffects({ body, finePointer, reduceMotion }),
  );

  const loadFeature = (name, loader) => {
    loader().catch((error) => {
      console.error(`[Feiyang archive] ${name} failed to load.`, error);
    });
  };

  if (page === "home") {
    loadFeature("heart", () =>
      import("./js/heart.js").then(({ initHeart }) =>
        safeInit("heart", () => initHeart({ getDictionary, subscribeLanguage })),
      ),
    );
    loadFeature("terminal", () =>
      import("./js/terminal.js").then(({ initTerminal }) =>
        safeInit("terminal", () => initTerminal({ reduceMotion })),
      ),
    );
    loadFeature("contact", () =>
      import("./js/contact.js").then(({ initContact }) =>
        safeInit("contact", () =>
          initContact({ body, getDictionary, subscribeLanguage, reduceMotion }),
        ),
      ),
    );
  }
})();
