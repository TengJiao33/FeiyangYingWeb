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
      "meta.home":
        "The personal research archive of Feiyang Ying, an undergraduate researcher working on language-model representations, evaluation, and reliable AI systems.",
      "meta.research":
        "Selected research by Feiyang Ying on semantic modeling, representation debiasing, and reliable language-model systems.",
      "meta.projects":
        "Engineering and research systems by Feiyang Ying, including AetherWeave, ArXiv Daily Digest, and local agent tooling.",
      "meta.notes":
        "Notes by Feiyang Ying on research, building, and ideas worth keeping.",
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
      "home.heartHint": "Leave a little heart!",
      "home.heartHintLiked": "Thank you! 💗",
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
      "meta.home":
        "应飞扬的个人研究档案，记录语言模型表征、评估与可靠人工智能系统相关研究。",
      "meta.research": "应飞扬在语义建模、表征去偏和可靠语言模型系统方向的代表性研究。",
      "meta.projects": "应飞扬的工程与研究系统，包括 AetherWeave、ArXiv Daily Digest 和本地智能体工具。",
      "meta.notes": "应飞扬关于研究、项目和一些值得留下的想法的随记。",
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
      "home.heartHint": "给我留一颗小心心吧！",
      "home.heartHintLiked": "谢谢你！💗",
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

  const titleNode = document.querySelector("title");
  const descriptionNode = document.querySelector('meta[name="description"]');
  const languageButtons = [...document.querySelectorAll("[data-language]")];
  const languageLinks = [...document.querySelectorAll("[data-language-link]")];
  let syncProfileHeartCopy = () => {};
  let syncContactQrCopy = () => {};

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
    syncProfileHeartCopy();
    syncContactQrCopy();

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

  const heartButton = document.querySelector("[data-heart-button]");
  const heartCount = heartButton?.querySelector("[data-heart-count]");
  const heartIcon = heartButton?.querySelector(".profile-heart-icon");
  const heartHint = document.querySelector("[data-heart-hint]");
  const heartStorageKey = "fy-profile-heart-v1";
  let heartState = { count: 0, liked: false };

  // Front-end adapter for the current static site. Replace read/add with API calls
  // when a shared counter and server-side IP or account deduplication are available.
  const profileHeartStore = {
    async read() {
      try {
        const saved = JSON.parse(localStorage.getItem(heartStorageKey) || "null");
        if (!saved || typeof saved !== "object") return { count: 0, liked: false };
        return {
          count: Number.isFinite(saved.count) && saved.count >= 0 ? Math.floor(saved.count) : 0,
          liked: saved.liked === true,
        };
      } catch {
        return { count: 0, liked: false };
      }
    },
    async add(current) {
      if (current.liked) return current;
      const next = { count: current.count + 1, liked: true };
      try {
        localStorage.setItem(heartStorageKey, JSON.stringify(next));
      } catch {
        // The session still updates when storage is unavailable.
      }
      return next;
    },
  };

  const renderProfileHeart = () => {
    if (!heartButton || !heartCount || !heartIcon) return;
    const dictionary = copy[root.dataset.lang] || copy.en;
    const label = heartState.liked ? dictionary["home.heartLiked"] : dictionary["home.heartPrompt"];
    const hint = heartState.liked ? dictionary["home.heartHintLiked"] : dictionary["home.heartHint"];
    heartCount.textContent = String(heartState.count);
    heartIcon.textContent = heartState.liked ? "♥" : "♡";
    if (heartHint) heartHint.textContent = hint;
    heartButton.classList.toggle("is-liked", heartState.liked);
    heartButton.setAttribute("aria-pressed", String(heartState.liked));
    heartButton.setAttribute("aria-label", label);
    heartButton.title = label;
  };

  syncProfileHeartCopy = renderProfileHeart;
  if (heartButton) {
    profileHeartStore.read().then((state) => {
      heartState = state;
      renderProfileHeart();
    });

    heartButton.addEventListener("click", async () => {
      if (heartState.liked || heartButton.disabled) return;
      heartButton.disabled = true;
      heartState = await profileHeartStore.add(heartState);
      renderProfileHeart();
      heartButton.classList.add("is-popping");
      window.setTimeout(() => heartButton.classList.remove("is-popping"), 420);
      heartButton.disabled = false;
    });
  }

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
    const demoPointer = terminal.querySelector(".terminal-demo-pointer");
    const shortcuts = [...terminal.querySelectorAll("[data-terminal-shortcut]")];
    if (!form || !input || !output || !commandEcho) return;

    const responses = {
      help: `
        <p class="terminal-message"><strong>whoami</strong> — profile &nbsp; <strong>route</strong> — study path<br />
        <strong>runtime</strong> — local system &nbsp; <strong>clear</strong> — reset</p>
      `,
      whoami: `
        <p><span>Name</span><i>:</i><b class="terminal-value"><strong>Feiyang Ying</strong></b></p>
        <p><span>Role</span><i>:</i><b class="terminal-value">Undergraduate Researcher</b></p>
        <p><span>Study</span><i>:</i><b class="terminal-value">Chongqing University</b></p>
        <p><span>Code</span><i>:</i><b class="terminal-value">Python / C++ / TypeScript</b></p>
        <p><span>Focus</span><i>:</i><b class="terminal-value"><strong>NLP × Reliable Systems</strong></b></p>
        <p><span>Work</span><i>:</i><b class="terminal-value">02 papers / 01 project</b></p>
      `,
      route: `
        <p><span>2024</span><i>:</i><b class="terminal-value" aria-label="July 2024 — Economics and Business Administration">Jul · Econ. &amp; Business Admin.</b></p>
        <p><span>2025</span><i>:</i><b class="terminal-value" aria-label="July 2025 — Information Management and Information Systems">Jul · Information Mgmt. &amp; IS</b></p>
        <p><span>2026</span><i>:</i><b class="terminal-value" aria-label="February 2026 — Data Science and Big Data Technology">Feb · <strong>Data Science &amp; Big Data</strong></b></p>
        <p><span>Path</span><i>:</i><b class="terminal-value">business → systems → data</b></p>
      `,
      runtime: `
        <p><span>OS</span><i>:</i><b class="terminal-value">Windows · PowerShell</b></p>
        <p><span>GPU</span><i>:</i><b class="terminal-value"><strong>RTX 5090</strong> · gaming</b></p>
        <p><span>Code</span><i>:</i><b class="terminal-value">Python · PyTorch · Codex</b></p>
        <p><span>Music</span><i>:</i><b class="terminal-value" aria-label="Kanye West, Frank Ocean, Lana Del Rey">Kanye · Frank · Lana</b></p>
        <p><span>Games</span><i>:</i><b class="terminal-value" aria-label="PRAGMATA, Terraria, NARAKA, Palworld">PRAGMATA · Terraria · +2</b></p>
        <p><span>CUDA</span><i>:</i><b class="terminal-value">OOM · as tradition demands</b></p>
      `,
    };

    let demoRunning = false;
    let demoRunId = 0;
    let demoCommand = "whoami";
    let demoPointerAnimation = null;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pause = (duration) =>
      new Promise((resolve) => {
        window.setTimeout(resolve, duration);
      });

    const setActiveShortcut = (command) => {
      shortcuts.forEach((shortcut) => {
        const isActive = shortcut.dataset.terminalShortcut === command;
        shortcut.classList.toggle("is-active", isActive);
        shortcut.setAttribute("aria-pressed", String(isActive));
      });
    };

    const renderCommand = (command) => {
      commandEcho.textContent = command;
      setActiveShortcut(command);
      output.removeAttribute("aria-hidden");
      if (command === "clear") {
        output.replaceChildren();
      } else if (responses[command]) {
        output.innerHTML = responses[command];
      } else {
        output.innerHTML = `<p class="terminal-message">command not found. Type <strong>help</strong>.</p>`;
      }
    };

    const clearDemoState = () => {
      demoRunning = false;
      demoPointerAnimation?.cancel();
      demoPointer.getAnimations().forEach((animation) => animation.cancel());
      terminal.classList.remove(
        "is-demo-running",
        "is-demo-clicking",
        "is-demo-typing",
        "is-demo-entering",
        "is-demo-preparing",
        "is-demo-output",
      );
    };

    const stopDemo = (command = null) => {
      demoRunId += 1;
      clearDemoState();
      if (command) renderCommand(command);
    };

    const runCommand = (rawCommand) => {
      const command = rawCommand.trim().toLowerCase() || "help";
      stopDemo();
      renderCommand(command);
      input.value = "";
      input.focus({ preventScroll: true });
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      runCommand(input.value);
    });

    const playDemo = async (command) => {
      if (!terminal.hasAttribute("data-terminal-demo") || !demoPointer || reduceMotion) {
        runCommand(command);
        return;
      }

      stopDemo();
      const runId = demoRunId;
      demoCommand = command;
      demoRunning = true;
      terminal.classList.add("is-demo-running", "is-demo-preparing");
      commandEcho.textContent = "";
      output.innerHTML = responses[command];
      output.setAttribute("aria-hidden", "true");
      setActiveShortcut(command);

      await pause(150);
      if (runId !== demoRunId) return;

      demoPointerAnimation = demoPointer.animate(
        [
          {
            opacity: 0,
            transform: "translate(148px, -86px) rotate(-17deg) scale(0.96)",
          },
          {
            opacity: 1,
            offset: 0.16,
            transform: "translate(128px, -73px) rotate(-16deg) scale(1)",
          },
          {
            opacity: 1,
            offset: 0.72,
            transform: "translate(22px, -8px) rotate(-13deg) scale(1)",
          },
          {
            opacity: 1,
            transform: "translate(6px, -1px) rotate(-12deg) scale(1)",
          },
        ],
        {
          duration: 760,
          easing: "cubic-bezier(0.22, 0.78, 0.24, 1)",
          fill: "forwards",
        },
      );

      try {
        await demoPointerAnimation.finished;
      } catch {
        return;
      }
      if (runId !== demoRunId) return;

      terminal.classList.add("is-demo-clicking");
      await pause(150);
      if (runId !== demoRunId) return;

      terminal.classList.remove("is-demo-clicking");
      terminal.classList.add("is-demo-typing");
      demoPointer.animate(
        [
          { opacity: 1, transform: "translate(6px, -1px) rotate(-12deg) scale(1)" },
          { opacity: 0, transform: "translate(12px, 4px) rotate(-9deg) scale(0.92)" },
        ],
        { duration: 170, easing: "ease-out", fill: "forwards" },
      );

      const typingDelays = [72, 54, 68, 49, 82, 58, 64];
      for (let index = 0; index < command.length; index += 1) {
        if (runId !== demoRunId) return;
        commandEcho.textContent += command[index];
        await pause(typingDelays[index % typingDelays.length]);
      }

      if (runId !== demoRunId) return;
      terminal.classList.remove("is-demo-typing");
      terminal.classList.add("is-demo-entering");
      await pause(160);
      if (runId !== demoRunId) return;

      terminal.classList.remove("is-demo-entering");
      terminal.classList.remove("is-demo-preparing");
      output.removeAttribute("aria-hidden");
      terminal.classList.add("is-demo-output");
      await pause(600);

      if (runId !== demoRunId) return;
      clearDemoState();
    };

    shortcuts.forEach((shortcut) => {
      shortcut.addEventListener("click", () => {
        playDemo(shortcut.dataset.terminalShortcut || "whoami");
      });
    });

    terminal.addEventListener(
      "pointerdown",
      (event) => {
        if (demoRunning && !event.target.closest("[data-terminal-shortcut]")) {
          stopDemo(demoCommand);
        }
      },
      { capture: true },
    );

    window.addEventListener(
      "keydown",
      () => {
        if (demoRunning) stopDemo(demoCommand);
      },
      { capture: true },
    );

    setActiveShortcut(commandEcho.textContent.trim().toLowerCase());
    if (terminal.hasAttribute("data-terminal-demo")) {
      playDemo("whoami");
    }
  });

  const contactLabelCanvas = document.querySelector(".contact-labels");
  const contactLabels = contactLabelCanvas ? [...contactLabelCanvas.querySelectorAll(".paper-label")] : [];

  const hashContactLabel = (value) => {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  };

  const seededContactValue = (seed) => {
    let value = seed + 0x6d2b79f5;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };

  const contactRectsOverlap = (first, second, gap) =>
    first.left < second.right + gap &&
    first.right + gap > second.left &&
    first.top < second.bottom + gap &&
    first.bottom + gap > second.top;

  const layoutContactLabels = () => {
    if (!contactLabelCanvas || !contactLabels.length) return;
    const width = contactLabelCanvas.clientWidth;
    if (!width) return;

    const sizes = contactLabels.map((label) => ({
      label,
      width: label.offsetWidth,
      height: label.offsetHeight,
    }));
    const widest = Math.max(...sizes.map((item) => item.width));
    const horizontalGap = width < 420 ? 8 : 16;
    const columns = width >= widest * 3 + horizontalGap * 2 + 12 ? 3 : 2;
    const rows = Math.ceil(sizes.length / columns);
    const minimumHeight = width < 420 ? 224 : 238;
    const canvasHeight = Math.max(minimumHeight, rows * (width < 420 ? 96 : 108) + 24);
    const paddingX = width < 420 ? 2 : 10;
    const paddingY = 12;
    const cellWidth = (width - paddingX * 2) / columns;
    const cellHeight = (canvasHeight - paddingY * 2) / rows;
    const orderlyShuffle =
      columns === 3 && sizes.length === 6 ? [0, 1, 3, 2, 4, 5] : sizes.map((_, index) => index);
    const rotations = [-4.8, 3.2, 2.4, 4.1, -3.1, 3.7];
    const placed = [];

    contactLabelCanvas.style.height = `${canvasHeight}px`;
    contactLabelCanvas.style.minHeight = `${canvasHeight}px`;

    sizes.forEach((item, index) => {
      const slot = orderlyShuffle[index] ?? index;
      const column = slot % columns;
      const row = Math.floor(slot / columns);
      const seed = hashContactLabel(`${item.label.className}:${Math.round(width)}`);
      const freeX = Math.max(0, cellWidth - item.width - 10);
      const jitterX = (seededContactValue(seed) - 0.5) * Math.min(16, freeX);
      const jitterY = (seededContactValue(seed + 11) - 0.5) * 12;
      const anchorX =
        paddingX + column * cellWidth + (cellWidth - item.width) / 2 + jitterX;
      const anchorY =
        paddingY + row * cellHeight + (cellHeight - item.height) / 2 + jitterY;
      const searchOffsets = [0, -6, 6, -12, 12, -18, 18];
      let position = null;

      for (const offsetY of searchOffsets) {
        for (const offsetX of searchOffsets) {
          const left = Math.min(
            width - paddingX - item.width,
            Math.max(paddingX, anchorX + offsetX),
          );
          const top = Math.min(
            canvasHeight - paddingY - item.height,
            Math.max(paddingY, anchorY + offsetY),
          );
          const candidate = {
            left,
            top,
            right: left + item.width,
            bottom: top + item.height,
          };
          if (!placed.some((rect) => contactRectsOverlap(candidate, rect, horizontalGap))) {
            position = candidate;
            break;
          }
        }
        if (position) break;
      }

      const finalPosition = position || {
        left: Math.max(paddingX, anchorX),
        top: Math.max(paddingY, anchorY),
        right: Math.max(paddingX, anchorX) + item.width,
        bottom: Math.max(paddingY, anchorY) + item.height,
      };
      placed.push(finalPosition);
      const rotation = rotations[index % rotations.length];
      item.label.style.left = `${finalPosition.left.toFixed(1)}px`;
      item.label.style.top = `${finalPosition.top.toFixed(1)}px`;
      item.label.style.right = "auto";
      item.label.style.setProperty("--label-rotation", `${rotation}deg`);
      item.label.style.setProperty("--label-hover-rotation", `${(rotation * 0.24).toFixed(2)}deg`);
    });
  };

  if (contactLabelCanvas) {
    window.requestAnimationFrame(layoutContactLabels);
    if ("ResizeObserver" in window) {
      const contactLayoutObserver = new ResizeObserver(() => {
        window.requestAnimationFrame(layoutContactLabels);
      });
      contactLayoutObserver.observe(contactLabelCanvas);
    } else {
      window.addEventListener("resize", layoutContactLabels, { passive: true });
    }
  }

  const contactQrTriggers = [...document.querySelectorAll("[data-contact-qr]")];
  const contactQrModal = document.querySelector("[data-contact-qr-modal]");
  const contactQrDialog = contactQrModal?.querySelector(".contact-qr-dialog");
  const contactQrCloseButton = contactQrModal?.querySelector(".contact-qr-close");
  const contactQrImage = contactQrModal?.querySelector("[data-contact-qr-image]");
  let activeContactQrTrigger = null;
  let contactQrCloseTimer = 0;

  const renderContactQr = () => {
    const dictionary = copy[root.dataset.lang] || copy.en;
    contactQrTriggers.forEach((trigger) => {
      const platform = dictionary[trigger.dataset.contactKey] || trigger.dataset.contactKey;
      trigger.setAttribute(
        "aria-label",
        `${platform}: ${trigger.dataset.contactAccount}. ${dictionary["contact.qrOpen"]}`,
      );
      trigger.dataset.tooltip = `${platform} · ${dictionary["contact.qrTooltip"]}`;
    });

    contactQrModal
      ?.querySelectorAll("[data-contact-qr-close]")
      .forEach((button) => button.setAttribute("aria-label", dictionary["contact.qrClose"]));

    if (!activeContactQrTrigger) return;
    const platform =
      dictionary[activeContactQrTrigger.dataset.contactKey] || activeContactQrTrigger.dataset.contactKey;
    const image = activeContactQrTrigger.dataset.contactImage;
    const cardLabel = `${platform} ${dictionary["contact.qrCard"]}`;

    contactQrDialog?.setAttribute("aria-label", cardLabel);
    if (contactQrImage && image) {
      contactQrImage.src = image;
      contactQrImage.alt = cardLabel;
    }
  };

  const openContactQr = (trigger) => {
    if (!contactQrModal || !contactQrDialog) return;
    window.clearTimeout(contactQrCloseTimer);
    activeContactQrTrigger = trigger;
    renderContactQr();
    contactQrModal.hidden = false;
    contactQrModal.setAttribute("aria-hidden", "false");
    body.classList.add("contact-qr-open");
    window.requestAnimationFrame(() => {
      contactQrModal.classList.add("is-open");
      contactQrCloseButton?.focus({ preventScroll: true });
    });
  };

  const closeContactQr = () => {
    if (!contactQrModal || contactQrModal.hidden) return;
    contactQrModal.classList.remove("is-open");
    contactQrModal.setAttribute("aria-hidden", "true");
    body.classList.remove("contact-qr-open");
    const triggerToRestore = activeContactQrTrigger;
    contactQrCloseTimer = window.setTimeout(() => {
      contactQrModal.hidden = true;
      activeContactQrTrigger = null;
      triggerToRestore?.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 220);
  };

  syncContactQrCopy = renderContactQr;
  renderContactQr();
  contactQrTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openContactQr(trigger));
  });
  contactQrModal?.querySelectorAll("[data-contact-qr-close]").forEach((button) => {
    button.addEventListener("click", closeContactQr);
  });
  contactQrModal?.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      contactQrCloseButton?.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !contactQrModal || contactQrModal.hidden) return;
    event.preventDefault();
    closeContactQr();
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
