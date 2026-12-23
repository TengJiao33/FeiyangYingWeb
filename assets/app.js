import { initCore } from "./js/core.js?v=0b24d4bb9366";
import { initScrollProgress } from "./js/reveal.js?v=4cea76e5ab99";
import { createSafeStorage, safeInit } from "./js/utils.js?v=e6aa300426d8";

(() => {
  const root = document.documentElement;
  const body = document.body;
  const page = body.dataset.page || "home";

  const copy = {
    en: {
      "title.home": "Feiyang Ying",
      "title.research": "Research — Feiyang Ying",
      "title.projects": "Projects — Feiyang Ying",
      "meta.home":
        "Feiyang Ying is an undergraduate at Chongqing University interested in natural language processing, representation learning, multi-agent collaboration and communication, and AI agents for scientific research.",
      "meta.research":
        "Selected research by Feiyang Ying on representation learning, decision support, and ordinal classification.",
      "meta.projects":
        "Engineering and research systems by Feiyang Ying, including AetherWeave, ArXiv Daily Digest, and local agent tooling.",
      "nav.home": "Home",
      "nav.research": "Research",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.education": "Education",
      "nav.awards": "Awards",
      "research.firstAuthor": "First author",
      "research.corresponding": "Corresponding author",
      "contact.qq": "QQ",
      "contact.wechat": "WeChat",
      "contact.xiaohongshu": "Xiaohongshu",
      "contact.qrOpen": "Open QR code.",
      "contact.qrTooltip": "Scan QR",
      "contact.qrClose": "Close QR code",
      "contact.qrCard": "QR contact card",
      "home.school": "Chongqing University",
      "home.degree": "Undergraduate in Data Science and Big Data Technology",
      "home.ipmStatus": "Revision submitted to IPM",
      "projects.qarBody": "Recalibrates predicted probabilities while keeping the model’s chosen prediction unchanged.",
      "home.innovation": "Project Lead, National Undergraduate Innovation Training Program",
      "home.experience": "Research Experience",
      "home.researchRole": "Undergraduate researcher advised by Honggang Peng",
      "home.topic": "I combined NLP and multi-criteria decision making to study how consumers weigh product features in reviews across shopping platforms.",
      "home.education": "Education",
      "home.years": "2024–2028 (expected)",
      "home.beng": "B.Eng. in Data Science and Big Data Technology",
      "home.outstanding": "Excellent at final review, National Undergraduate Innovation Training Program",
      "home.computing": "First Prize, Chinese Collegiate Computing Competition (Chongqing)",
      "home.scholarship": "National Scholarship",
      "home.english": "First Prize, National English Competition for College Students",
      "home.heartPrompt": "Send a heart",
      "home.heartLiked": "Heart sent — thank you!",
      "home.heartLoading": "Loading shared heart count",
      "home.heartUnavailable": "Heart counter temporarily unavailable",
      "research.threeTitle": "Data-driven decision support from cross-platform online reviews",
      "projects.chemvellumBody": "Helps AI agents trace claims in chemistry reviews back to their sources.",
      "projects.aetherBody": "Simulates drone fleets and displays their routes and schedules in 3D.",
      "projects.digestBody": "Tracks new arXiv papers on selected topics and compiles a daily digest.",
      "projects.skillopsBody": "A local workspace for writing, testing and versioning agent skills.",
      "projects.trendBody":
        "Tracks changes in model rankings across Hugging Face, OpenRouter, LMSYS and Artificial Analysis.",
      "projects.carsBody": "Collects car owners’ reviews from Chinese automotive websites for research.",
      "home.greeting": "Hi,",
      "home.introTitle": "I'm Feiyang.",
      "home.bioOne":
        "Originally from Danyang, Jiangsu, I’m an undergraduate at Chongqing University majoring in Data Science and Big Data Technology. I was fortunate to have <a href=\"https://faculty.cqu.edu.cn/HonggangPeng/en/index.htm\" target=\"_blank\" rel=\"noreferrer\">Honggang&nbsp;Peng</a> as my first research mentor.",
      "home.bioFields":
        "My earlier work focused on <span class=\"research-term term-blue\">Natural Language Processing</span> and <span class=\"research-term term-teal\">Representation Learning</span>. More recently, I’ve become interested in <span class=\"research-term term-blue\">Multi-Agent Collaboration &amp; Communication</span> and <span class=\"research-term term-teal\">AI Agents for Scientific Research</span>.",
      "home.newsTitle": "News!",
      "research.crossBody":
        "We remove signals that identify the review platform from text representations before using the reviews to rank products.",
      "research.ptocBody":
        "We extract what buyers like and dislike about each product feature, then model how they weigh competing preferences.",
      "research.innovationBody":
        "I led a national undergraduate project on extracting consumer preferences from reviews and comparing them across platforms.",
      "figure.close": "Close figure",
      "figure.zoom": "Zoom into figure",
      "figure.original": "Original image",
      "figure.cross": "Cross-platform product ranking framework",
      "figure.ptoc": "PTOC consumer decision-support framework",
      "home.newsScholarship": "Received the <strong class=\"news-focus\">National Scholarship</strong>!",
      "home.newsEnglish":
        "Won <strong class=\"news-focus\">First Prize</strong> in the National English Competition for College Students!",
      "home.adveiStatus": "Revision submitted to ADVEI",
      "home.qarStatus": "Submitted to Pattern Recognition",
      "research.qarBody":
        "QAR adjusts the probabilities assigned to ordered grades without changing the prediction at a chosen quantile. We also train a model that gives rare grades as much weight as common ones.",
      "figure.qar": "How QAR preserves quantile decisions",
      "common.code": "Code",
      "home.newsInnovation":
        "Our national undergraduate research project was rated <strong class=\"news-focus\">Excellent</strong>!",
      "home.newsComputing":
        "I led our team to <strong class=\"news-focus\">First Prize</strong> in the Chongqing round of the Chinese Collegiate Computing Competition (4C)!",
    },
    cn: {
      "title.home": "应飞扬",
      "title.research": "研究 — 应飞扬",
      "title.projects": "项目 — 应飞扬",
      "meta.home": "应飞扬，重庆大学本科生，关注自然语言处理、表示学习、多智能体协作与通信以及科研智能体。",
      "meta.research": "应飞扬在表示学习、决策支持和有序分类方向的代表性研究。",
      "meta.projects": "应飞扬的工程与研究系统，包括 AetherWeave、ArXiv Daily Digest 和本地智能体工具。",
      "nav.home": "首页",
      "nav.research": "研究",
      "nav.projects": "项目",
      "nav.experience": "经历",
      "nav.education": "教育",
      "nav.awards": "荣誉",
      "research.firstAuthor": "第一作者",
      "research.corresponding": "通讯作者",
      "contact.qq": "QQ",
      "contact.wechat": "微信",
      "contact.xiaohongshu": "小红书",
      "contact.qrOpen": "打开二维码。",
      "contact.qrTooltip": "扫码添加",
      "contact.qrClose": "关闭二维码",
      "contact.qrCard": "二维码名片",
      "home.school": "重庆大学",
      "home.degree": "数据科学与大数据技术专业本科生",
      "home.ipmStatus": "已向 IPM 提交修改稿",
      "projects.qarBody": "校准模型输出的概率，同时保留指定的预测结果。",
      "home.innovation": "国家级大学生创新训练项目负责人",
      "home.experience": "科研经历",
      "home.researchRole": "本科期间在彭宏刚老师指导下开展研究",
      "home.topic": "我用自然语言处理和多准则决策方法分析不同平台的商品评论，研究消费者如何权衡产品的各项属性。",
      "home.education": "教育经历",
      "home.years": "2024–2028（预计）",
      "home.beng": "数据科学与大数据技术专业，工学学士在读",
      "home.outstanding": "国家级大学生创新训练项目结题获评优秀",
      "home.computing": "中国大学生计算机设计大赛重庆市赛一等奖",
      "home.scholarship": "国家奖学金",
      "home.english": "全国大学生英语竞赛一等奖",
      "home.heartPrompt": "送上一颗小心心",
      "home.heartLiked": "已收到你的小心心，谢谢！",
      "home.heartLoading": "正在加载全站点赞数",
      "home.heartUnavailable": "点赞暂时不可用",
      "research.threeTitle": "基于跨平台在线评论的数据驱动决策支持",
      "projects.chemvellumBody": "帮助智能体撰写化学综述，并让读者能从文中论断追溯到原始文献。",
      "projects.aetherBody": "在三维场景中模拟无人机集群的飞行与调度。",
      "projects.digestBody": "跟踪指定方向的 arXiv 新论文，生成每日摘要。",
      "projects.skillopsBody": "在本地编写、测试和管理智能体技能的不同版本。",
      "projects.trendBody": "跟踪 Hugging Face、OpenRouter、LMSYS 和 Artificial Analysis 上的模型排名变化。",
      "projects.carsBody": "从国内汽车网站采集车主评论，供研究使用。",
      "home.greeting": "你好，",
      "home.introTitle": "我是飞扬。",
      "home.bioOne":
        "我来自江苏丹阳，目前在重庆大学读本科，主修数据科学与大数据技术。很幸运能在<a href=\"https://faculty.cqu.edu.cn/HonggangPeng/zh_CN/index.htm\" target=\"_blank\" rel=\"noreferrer\">彭宏刚老师</a>的指导下迈出科研的第一步。",
      "home.bioFields":
        "我早期的研究主要围绕<span class=\"research-term term-blue\">自然语言处理</span>和<span class=\"research-term term-teal\">表示学习</span>展开。最近，我也开始关注<span class=\"research-term term-blue\">多智能体协作与通信</span>以及<span class=\"research-term term-teal\">科研智能体</span>。",
      "home.newsTitle": "动态！",
      "research.crossBody": "我们先从评论的文本表征中去除能识别平台来源的信号，再用不同平台的评论对商品进行排序。",
      "research.ptocBody": "我们从评论中提取消费者对不同产品属性的评价，分析他们如何在各项偏好之间做取舍。",
      "research.innovationBody": "我负责这项国家级大学生创新训练项目，研究如何从评论中提取消费者偏好，并在不同平台之间进行比较。",
      "figure.close": "关闭图片",
      "figure.zoom": "放大图片",
      "figure.original": "查看原图",
      "figure.cross": "跨平台商品排序研究框架",
      "figure.ptoc": "PTOC 消费决策支持框架",
      "home.newsScholarship": "获得 <strong class=\"news-focus\">国家奖学金</strong>！",
      "home.newsEnglish": "获全国大学生英语竞赛<strong class=\"news-focus\">一等奖</strong>！",
      "home.adveiStatus": "已向 ADVEI 提交修改稿",
      "home.qarStatus": "已投稿至 Pattern Recognition",
      "research.qarBody": "QAR 在调整各等级的概率时，保持指定分位数对应的预测等级不变。我们还训练了一个模型，让样本稀少的等级和常见等级在训练中拥有相同的权重。",
      "figure.qar": "QAR 保持分位数决策的原理",
      "common.code": "代码",
      "home.newsInnovation": "我主持的大创项目获评<strong class=\"news-focus\">国家级优秀</strong>！",
      "home.newsComputing": "我带队在中国大学生计算机设计大赛（4C）重庆市赛中获得<strong class=\"news-focus\">一等奖</strong>！",
    },
  };


  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const storage = createSafeStorage();

  safeInit("scroll progress", initScrollProgress);

  const i18n = safeInit("core", () => initCore({ copy, storage, root, page }));
  const getDictionary = () => i18n?.getDictionary() || copy[root.dataset.lang] || copy.en;
  const subscribeLanguage = (listener) => i18n?.subscribe(listener);

  const loadFeature = (name, loader) => {
    loader().catch((error) => {
      console.error(`[Feiyang archive] ${name} failed to load.`, error);
    });
  };

  if (page === "home" || page === "research") {
    loadFeature("figures", () =>
      import("./js/figures.js?v=8ecb6dc50912").then(({ initFigures }) => initFigures(subscribeLanguage)),
    );
  }

  if (page === "home") {
    loadFeature("heart", () =>
      import("./js/heart.js?v=f3d8134b18d4").then(({ initHeart }) =>
        safeInit("heart", () => initHeart({ getDictionary, subscribeLanguage })),
      ),
    );
    loadFeature("contact", () =>
      import("./js/contact.js?v=d933b50182f7").then(({ initContact }) =>
        safeInit("contact", () =>
          initContact({ body, getDictionary, subscribeLanguage, reduceMotion }),
        ),
      ),
    );
  }
})();
