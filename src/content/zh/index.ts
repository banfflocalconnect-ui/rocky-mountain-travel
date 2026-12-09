import type { SiteContent } from "@/content/types";

export const zhContent: SiteContent = {
  locale: "zh",
  brand: {
    parentBrand: "Banff Local Connect（班夫门户）",
    travelBrand: "Rocky Mountain Travel（畅游落基）",
    fullName: "班夫门户之畅游落基",
    chineseTagline: "畅游落基，自在探索。",
    englishTagline: "Explore More. Experience More. Travel Better.",
    corePhilosophy: "每一段旅程，都有自己的方式。",
    privatePhilosophy: "Your Journey. Your Way.",
    email: "banfflocalconnect@gmail.com",
    regionBadge: "Calgary · Banff · Lake Louise · 加拿大落基山",
  },
  nav: {
    items: [
      { label: "首页", href: "/zh" },
      { label: "关于我们", href: "/zh/about" },
      { label: "核心服务", href: "/zh/services" },
      { label: "私人定制", href: "/zh/private-travel" },
      { label: "服务流程", href: "/zh/how-it-works" },
      { label: "联系咨询", href: "/zh/contact" },
    ],
    languageSwitchLabel: "EN",
    contactCta: "预约咨询",
    openMenuLabel: "打开导航菜单",
    closeMenuLabel: "关闭导航菜单",
  },
  footer: {
    description:
      "班夫门户（Banff Local Connect）旗下旅行服务品牌——畅游落基（Rocky Mountain Travel）。专注加拿大落基山户外探索、装备租赁与私人定制旅行协助。",
    quickLinksTitle: "网站导航",
    serviceScopeTitle: "核心服务方向",
    serviceScopes: [
      "冬季滑雪体验、装备租赁与中文教练资源协调",
      "夏季徒步、露营与户外装备租赁",
      "卡尔加里、班夫、露易丝湖旅行便利协助",
      "个人、家庭与小团体私人定制服务",
    ],
    contactTitle: "联系我们",
    locationLabel: "服务区域：Calgary · Banff · Lake Louise · Canadian Rockies",
    copyright: `© ${new Date().getFullYear()} Banff Local Connect · Rocky Mountain Travel（班夫门户之畅游落基）`,
  },
  home: {
    metaTitle: "班夫门户之畅游落基 | Rocky Mountain Travel",
    metaDescription:
      "畅游落基，自在探索。提供加拿大落基山冬季滑雪与中文教练资源协调、夏季徒步露营装备租赁、旅行便利协助及个人/家庭/小团体私人定制服务。",
    eyebrow: "班夫门户之畅游落基 · Rocky Mountain Travel by Banff Local Connect",
    heroTitle: "畅游落基，自在探索。",
    heroSubtitle: "Explore More. Experience More. Travel Better.",
    heroDescription:
      "立足卡尔加里、班夫与露易丝湖，为您提供贴近本地实际的冬季滑雪体验与中文教练资源协调、夏季徒步露营装备租赁、旅行便利协助，以及按需规划的私人定制旅程。每一段旅程，都有自己的方式。",
    primaryCta: "探索核心服务",
    secondaryCta: "发起出行咨询",
    pillarsEyebrow: "核心业务",
    pillarsTitle: "围绕落基山四季与真实出行需求设计",
    pillarsSubtitle:
      "不套用千篇一律的跟团模板，而是根据季节特点、同行人员构成与实际停留天数，提供清晰可落地的本地支持。",
    pillars: [
      {
        id: "winter",
        tag: "WINTER · 冬季服务",
        title: "冬季滑雪与户外体验",
        summary: "围绕班夫及落基山雪季出行需求，协助对接雪季装备与本地教学资源。",
        points: [
          "冬季滑雪及雪地户外体验规划参考",
          "滑雪与防寒户外装备租赁支持",
          "中文滑雪教练资源咨询与协调",
        ],
        href: "/zh/services#winter",
        linkLabel: "了解冬季服务",
      },
      {
        id: "summer",
        tag: "SUMMER · 夏季服务",
        title: "夏季徒步、露营与装备",
        summary: "面向山野徒步与露营旅行者，提供实用装备支持与行前衔接建议。",
        points: [
          "高山徒步及露营户外装备租赁",
          "按路线节奏匹配的装备配置建议",
          "轻装入境、本地取还的便利衔接",
        ],
        href: "/zh/services#summer",
        linkLabel: "了解夏季服务",
      },
      {
        id: "convenience",
        tag: "LOCAL SUPPORT · 旅行便利",
        title: "落基山沿线旅行便利协助",
        summary: "覆盖卡尔加里、班夫、露易丝湖及周边区域，减少跨城与落地衔接摩擦。",
        points: [
          "Calgary、Banff、Lake Louise 动线沟通",
          "行前准备清单与本地实用信息协助",
          "根据行程实际需要的本地资源对接",
        ],
        href: "/zh/services#convenience",
        linkLabel: "了解旅行协助",
      },
      {
        id: "private",
        tag: "PRIVATE TRAVEL · 私人定制",
        title: "个人、家庭与小团体定制",
        summary: "Your Journey. Your Way. 尊重您的时间节奏、兴趣偏好与舒适度边界。",
        points: [
          "个人独行与深度户外体验支持",
          "兼顾老人与儿童节奏的家庭行程协调",
          "好友同行或小团体专项需求定制",
        ],
        href: "/zh/private-travel",
        linkLabel: "查看定制理念",
      },
    ],
    destinationsEyebrow: "覆盖区域",
    destinationsTitle: "从落基山门户到高山湖畔",
    destinationsDescription:
      "我们的服务围绕加拿大落基山核心旅行走廊展开，结合不同季节的路况、开放时间与户外条件为您提供可行建议。",
    destinations: [
      {
        name: "Calgary · 卡尔加里",
        role: "入境门户与集散起点",
        detail: "航班抵达衔接、行前补给建议以及进入落基山前的整体行程起承准备。",
        photoId: "calgary",
      },
      {
        name: "Banff · 班夫镇及周边",
        role: "落基山核心驻地",
        detail: "四季户外体验、装备租赁衔接与日常旅行便利支持的核心服务区域。",
        photoId: "banff",
      },
      {
        name: "Lake Louise · 露易丝湖",
        role: "高山雪季与湖光徒步腹地",
        detail: "冬季滑雪体验协调与夏季经典高山湖泊徒步规划的重要节点。",
        photoId: "lakeLouise",
      },
      {
        name: "Canadian Rockies · 落基山沿线",
        role: "跨区延伸探索",
        detail: "结合季节与天气窗口，针对性规划个人、家庭或小团体的延展路线。",
        photoId: "moraineLake",
      },
    ],
    privateBanner: {
      eyebrow: "私人定制服务理念",
      title: "每一段旅程，都有自己的方式。",
      quote: "Your Journey. Your Way.",
      description:
        "有人希望在粉雪道上专注提升技术，有人只想和家人在湖畔轻松漫步，也有小团体期待兼顾露营与摄影。我们通过一对一沟通明确真实需求，再匹配相应的装备、节奏与本地协调资源。",
      cta: "了解私人定制方式",
    },
    processEyebrow: "合作方式",
    processTitle: "简单清晰的四步沟通流程",
    processSteps: [
      {
        step: "01",
        title: "提交初步想法",
        detail: "通过咨询页面告知出行季节、人数类型与关注的服务方向。",
      },
      {
        step: "02",
        title: "一对一沟通确认",
        detail: "结合您的时间窗口与经验水平，沟通可行方式与所需资源。",
      },
      {
        step: "03",
        title: "协调具体安排",
        detail: "基于确认后的需求，协助对接装备租赁、教练资源或行程便利事项。",
      },
      {
        step: "04",
        title: "自在探索落基山",
        detail: "轻装抵达，在清晰透明的安排下专注享受属于您的落基山旅程。",
      },
    ],
    processCta: "查看完整流程",
    finalCta: {
      title: "准备开始规划您的落基山之旅？",
      description:
        "无论您已有明确日期，还是处于初步构想阶段，都欢迎写信至 banfflocalconnect@gmail.com 或填写结构化咨询表。",
      button: "前往联系咨询",
    },
  },
  about: {
    metaTitle: "关于我们 | 班夫门户之畅游落基",
    metaDescription:
      "了解母品牌 Banff Local Connect（班夫门户）与旗下旅行服务品牌 Rocky Mountain Travel（畅游落基）的品牌架构与服务理念。",
    eyebrow: "关于班夫门户与畅游落基",
    title: "立足班夫本地的连接者，专注自在可靠的落基山探索。",
    lead: "“班夫门户之畅游落基”将本地资源整合能力与旅行者视角结合在一起，帮助远道而来的客人以更从容的方式走进加拿大落基山。",
    architectureTitle: "品牌架构说明",
    architectureCards: [
      {
        badge: "母品牌 · Parent Brand",
        title: "Banff Local Connect（班夫门户）",
        subtitle: "立足加拿大落基山区域的本地生活与旅行服务连接平台",
        description:
          "班夫门户致力于连接落基山本地实用资源与有真实需求的旅行者，持续沉淀本地信息、户外装备支持与在地协作网络。",
      },
      {
        badge: "旅行服务品牌 · Travel Brand",
        title: "Rocky Mountain Travel（畅游落基）",
        subtitle: "班夫门户旗下专注户外体验、定制规划与旅行协助的服务品牌",
        description:
          "畅游落基聚焦冬季滑雪、夏季徒步露营、旅行便利协助及个人/家庭/小团体私人定制，让每一次出发都贴合您的节奏。",
      },
    ],
    philosophyTitle: "我们的核心理念",
    philosophyQuote: "每一段旅程，都有自己的方式。 · Your Journey. Your Way.",
    philosophyParagraphs: [
      "落基山的四季风貌截然不同：冬季有漫长的雪季与优质粉雪，夏季则是高山湖泊、松林步道与星空露营的窗口。不同背景与体能的旅行者，对同一片山脉的期待也各不相同。",
      "因此，我们不推崇流水线式的统一行程，也坚持不做脱离实际的过度承诺。我们更看重行前把需求理清、把资源对齐、把可能受到天气和季节影响的环节提前说明，让您在了解真实边界的前提下安心探索。",
    ],
    principlesTitle: "我们的工作准则",
    principles: [
      {
        title: "真实透明",
        description:
          "所有服务范围、季节适配性与协调资源均以实际情况为准，不虚构报价、团队背景或未确认的服务能力。",
      },
      {
        title: "以旅人为中心",
        description:
          "无论是单人背包客、亲子家庭还是好友小团，方案都围绕您的节奏、安全与体验舒适度展开。",
      },
      {
        title: "本地实用主义",
        description:
          "聚焦 Calgary、Banff 与 Lake Louise 真实可落地的装备、中文教练资源咨询与行程便利协助。",
      },
    ],
    ctaTitle: "想进一步了解我们可以如何协助您？",
    ctaDescription: "告诉我们您的出行时间与大致方向，我们会基于真实可协调的资源给您回复。",
    ctaButton: "联系畅游落基",
  },
  services: {
    metaTitle: "核心服务 | 班夫门户之畅游落基",
    metaDescription:
      "了解畅游落基提供的冬季滑雪与中文教练资源咨询协调、夏季徒步露营装备租赁、Calgary/Banff/Lake Louise 旅行便利协助及私人定制服务。",
    eyebrow: "核心服务 · Services",
    title: "四季户外支持与本地旅行便利协助",
    lead: "围绕冬季雪季、夏季山野与落基山沿线日常旅行需求，提供模块化、可按需组合的服务支持。",
    noteBanner:
      "说明：不同季节、出行天数与具体资源档期差异较大，网站暂不展示固定报价。所有装备清单、中文教练资源协调及定制方案均在沟通具体需求后确认。",
    categories: [
      {
        id: "winter",
        badge: "WINTER · 冬季雪季",
        title: "冬季滑雪体验、装备租赁与中文教练资源协调",
        subtitle: "降低语言与雪具准备门槛，更安心地体验落基山雪季",
        description:
          "冬季是班夫与露易丝湖极具代表性的季节。我们围绕雪季旅行者的常见痛点，协助衔接冬季户外体验、相关装备租赁以及中文教学资源咨询。",
        highlights: [
          "冬季滑雪及雪季户外体验咨询与行前准备建议",
          "滑雪及冬季户外相关装备租赁支持",
          "中文滑雪教练资源咨询与协调（视雪季档期与实际水平对接）",
          "面向初次体验雪季或希望专项提升的个人与家庭协调支持",
        ],
        suitableFor: "适合人群：计划在落基山体验滑雪或冬季户外的个人、亲子家庭及小团体。",
        inquiryTopic: "winter",
        ctaLabel: "咨询冬季服务",
      },
      {
        id: "summer",
        badge: "SUMMER · 夏季山野",
        title: "夏季徒步、露营及户外装备租赁",
        subtitle: "无需长途托运全套户外器材，轻量开启落基山夏日探索",
        description:
          "夏季的落基山适合徒步、露营与亲近自然。对于跨城或跨国飞抵的旅客，自带全套露营和徒步装备往往成本高且不便携带，我们提供实用的本地租赁与准备衔接。",
        highlights: [
          "夏季高山徒步与山野露营相关户外装备租赁",
          "结合出行天数的装备组合与使用建议",
          "配合夏季徒步及露营动线的行前准备协助",
        ],
        suitableFor: "适合人群：希望轻装前往 Banff 与 Lake Louise 开展徒步或露营体验的旅行者。",
        inquiryTopic: "summer",
        ctaLabel: "咨询夏季装备与体验",
      },
      {
        id: "convenience",
        badge: "CONVENIENCE · 旅行便利",
        title: "Calgary、Banff、Lake Louise 旅行便利协助",
        subtitle: "打通落基山核心走廊的实用本地支持",
        description:
          "除了专门的户外活动，跨区域旅行中的信息差、本地物资准备与动线衔接同样影响体验。我们依托 Banff Local Connect 的本地积累，提供务实的旅行便利协助。",
        highlights: [
          "覆盖 Calgary、Banff、Lake Louise 及加拿大落基山沿线",
          "行前实用资讯、当地季节注意事项与准备参考",
          "围绕行程落地衔接的本地协调与便利协助",
        ],
        suitableFor: "适合人群：首次到访加拿大落基山、希望减少行前试错成本的自由行旅客与家庭。",
        inquiryTopic: "convenience",
        ctaLabel: "咨询旅行便利协助",
      },
      {
        id: "private",
        badge: "PRIVATE · 私人定制",
        title: "个人、家庭和小团体私人定制服务",
        subtitle: "Your Journey. Your Way.",
        description:
          "当您需要将装备租赁、季节体验与多日行程衔接为一个整体时，我们提供一对一的私人定制规划与协调服务。",
        highlights: [
          "个人独立探索、亲子家庭及好友小团体专属协调",
          "根据体力、年龄结构与兴趣偏好调整节奏",
          "可灵活整合冬季、夏季及本地便利支持模块",
        ],
        suitableFor: "适合人群：不希望受限于大团行程、注重节奏自由度的个人、家庭及小团体。",
        inquiryTopic: "private",
        ctaLabel: "咨询私人定制",
      },
    ],
    transparencyTitle: "关于服务边界的诚实说明",
    transparencyPoints: [
      "户外体验与教练资源受天气、雪况、园区开放政策及具体档期影响，需在咨询阶段逐一核实。",
      "当前网站阶段不提供在线即时下单或自动扣款，所有服务均在双方通过邮件沟通确认细节后推进。",
    ],
  },
  privateTravel: {
    metaTitle: "私人定制旅行理念 | 班夫门户之畅游落基",
    metaDescription:
      "Your Journey. Your Way. 了解畅游落基如何为个人、家庭和小团体打造贴合自身节奏的加拿大落基山旅行方式。",
    eyebrow: "私人定制 · Private Travel",
    title: "Your Journey. Your Way.",
    slogan: "每一段旅程，都有自己的方式。",
    lead: "私人定制的意义不是“昂贵或繁复”，而是让行程真正服务于同行的人——该快时尽兴探索，该慢时停下来看山与湖。",
    audiencesTitle: "我们服务的定制对象",
    audiences: [
      {
        title: "个人旅行者",
        subtitle: "Individual Explorers",
        description:
          "为独行或专注特定户外目标的旅行者提供务实支持，让单人出行也能获得可靠的装备与本地资源衔接。",
        focuses: [
          "灵活匹配雪季或徒步窗口",
          "避免个人承担不必要的成套装备采购",
          "聚焦真实体验而非走马观花",
        ],
      },
      {
        title: "亲子与多代家庭",
        subtitle: "Family Journeys",
        description:
          "家庭出行最看重安全、节奏可控与沟通顺畅。我们会优先考虑不同年龄成员的体力差异与休息需求。",
        focuses: [
          "更从容的每日动线与停留安排",
          "冬季中文教学资源咨询，降低孩子或初学者沟通压力",
          "行前准备清晰化，减少全家出行的临时慌乱",
        ],
      },
      {
        title: "小团体与好友结伴",
        subtitle: "Small Groups",
        description:
          "无论是摄影好友、户外同好还是小型团队，我们协助统一协调装备需求与沿线行程节奏。",
        focuses: [
          "统一的装备组合与时间协调",
          "兼顾团队内不同体能偏好的弹性方案",
          "Calgary – Banff – Lake Louise 沿线顺畅衔接",
        ],
      },
    ],
    dimensionsTitle: "我们可以围绕哪些维度为您协调",
    dimensions: [
      {
        title: "季节与活动重心",
        description: "明确以冬季滑雪/雪地体验，还是夏季徒步/露营观景为核心。",
      },
      {
        title: "体力强度与时间节奏",
        description: "根据同行人员习惯，平衡深度户外活动与轻松观光休整的时间比例。",
      },
      {
        title: "装备与本地资源",
        description: "按实际需要整合户外装备租赁、中文教练资源咨询与沿线便利协助。",
      },
      {
        title: "区域动线覆盖",
        description: "围绕 Calgary 抵达出发、Banff 驻留、Lake Louise 及落基山沿线合理串联。",
      },
    ],
    ctaTitle: "聊聊您理想中的落基山旅程",
    ctaDescription:
      "不需要先写出完美计划，只需告诉我们“什么时候来、几个人、最想体验什么”，我们帮您一步步理顺。",
    ctaButton: "开始定制咨询",
  },
  howItWorks: {
    metaTitle: "服务流程 | 班夫门户之畅游落基",
    metaDescription:
      "了解畅游落基从提交咨询、沟通需求、协调本地资源到开启落基山之旅的四步协作流程。",
    eyebrow: "服务流程 · How It Works",
    title: "清晰、无压的四步沟通与协作流程",
    lead: "现阶段我们采用人工一对一沟通确认机制，确保每一项装备、资源协调与时间安排都贴合实际情况。",
    steps: [
      {
        number: "01",
        title: "提交出行咨询",
        description: "在 Contact 页面填写基本出行信息，系统将为您生成发往 banfflocalconnect@gmail.com 的结构化邮件内容。",
        details: [
          "说明预计出行月份或日期区间",
          "选择关注的服务方向（冬季 / 夏季 / 便利协助 / 私人定制）",
          "简述同行人数与人员构成（个人、家庭或小团体）",
        ],
      },
      {
        number: "02",
        title: "需求沟通与可行性确认",
        description: "我们收到邮件后，会就细节进行进一步沟通，并结合对应季节与当地实际条件评估可行方案。",
        details: [
          "明确您最看重的体验优先级",
          "同步对应季节需要注意的气候、路况或档期前提",
          "确认哪些环节由我们协调支持",
        ],
      },
      {
        number: "03",
        title: "资源对接与方案落定",
        description: "在双方对服务范围、预期安排与注意事项达成一致后，推进具体资源的落实与协调。",
        details: [
          "核对所需户外装备类型与使用时间",
          "按需协调中文滑雪教练咨询或本地旅行便利事项",
          "整理清晰的行前核对清单与对接信息",
        ],
      },
      {
        number: "04",
        title: "抵达落基山，自在探索",
        description: "按约定完成衔接，开启您的 Calgary、Banff 与 Lake Louise 探索之旅。",
        details: [
          "减少抵达后临时找资源的时间消耗",
          "保留属于您自己的行程呼吸感与灵活度",
        ],
      },
    ],
    checklistTitle: "咨询前可以准备的信息（非必填，有即可）",
    checklistIntro: "即便还没有敲定机票和酒店，也欢迎先联系我们；如果您手头已有以下信息，沟通会更高效：",
    checklist: [
      "大致出行日期或季节（例如：1月雪季、7月夏休、9月秋景）",
      "同行人数与类型（独行、带娃家庭、长辈同行或朋友小团）",
      "重点感兴趣的内容（滑雪与中文教练、夏季徒步露营装备、或综合定制）",
      "是否已确定往返城市（如 Calgary 卡尔加里）及大概停留天数",
    ],
    ctaTitle: "准备好迈出第一步了吗？",
    ctaDescription: "填写 1 分钟结构化咨询表，直接发送邮件给我们。",
    ctaButton: "填写咨询表单",
  },
  contact: {
    metaTitle: "联系咨询 | 班夫门户之畅游落基",
    metaDescription:
      "联系 Banff Local Connect · Rocky Mountain Travel（班夫门户之畅游落基），发送旅行与装备租赁咨询至 banfflocalconnect@gmail.com。",
    eyebrow: "客户咨询 · Contact",
    title: "开启您的落基山出行沟通",
    lead: "填写下方结构化咨询表后，点击提交将生成发往 banfflocalconnect@gmail.com 的标准邮件内容，方便我们高效了解您的需求。",
    directCard: {
      title: "直接联系信息",
      description: "如果您更习惯直接使用常用邮箱写信，也可以复制下方邮箱地址并说明您的出行时间与需求。",
      emailLabel: "官方咨询邮箱",
      copyEmail: "复制邮箱",
      copiedEmail: "已复制邮箱",
      regionLabel: "主要服务覆盖区域",
      regionValue: "Calgary · Banff · Lake Louise · 加拿大落基山",
      expectationsTitle: "沟通前须知",
      expectations: [
        "本网站第一阶段暂不设在线支付与自动订单系统。",
        "提交表单会调用您设备上的邮件客户端生成草稿，请确认并点击发送。",
        "为保证信息真实准确，具体安排与可协调资源将在邮件沟通中确认。",
      ],
    },
    form: {
      title: "结构化出行咨询表",
      subtitle: "带 * 为必填项，其余信息可按目前确定程度选填。",
      fields: {
        name: { label: "您的称呼 *", placeholder: "例如：林先生 / Alex" },
        email: { label: "您的联系邮箱 *", placeholder: "name@example.com" },
        secondaryContact: {
          label: "其他联系方式（可选，如微信号或电话）",
          placeholder: "方便沟通时使用（选填）",
        },
        serviceType: {
          label: "咨询服务方向 *",
          options: [
            { value: "winter", label: "冬季滑雪体验 / 装备租赁 / 中文教练资源咨询" },
            { value: "summer", label: "夏季徒步 / 露营及户外装备租赁" },
            { value: "convenience", label: "Calgary / Banff / Lake Louise 旅行便利协助" },
            { value: "private", label: "个人 / 家庭 / 小团体私人定制服务" },
            { value: "general", label: "综合咨询 / 暂未确定具体方向" },
          ],
        },
        travelWindow: { label: "预计出行时间", placeholder: "例如：2027年2月中旬，约5天" },
        groupType: {
          label: "出行类型",
          options: [
            { value: "individual", label: "个人出行" },
            { value: "family", label: "家庭出行" },
            { value: "small-group", label: "小团体 / 好友结伴" },
          ],
        },
        groupSize: { label: "预计人数", placeholder: "例如：2位成人 + 1位儿童" },
        destinations: {
          label: "关注区域（可多选）",
          options: ["Calgary（卡尔加里）", "Banff（班夫）", "Lake Louise（露易丝湖）", "其他加拿大落基山区域"],
        },
        message: {
          label: "具体需求或问题 *",
          placeholder: "请简单描述您想体验的项目、需要的装备、滑雪水平或希望协助解决的问题...",
        },
      },
      submitButton: "生成咨询邮件（mailto）",
      noticeTitle: "说明：采用邮件客户端发送",
      noticeText:
        "点击按钮后不会产生后台自动扣款或自动入库记录，而是为您打开默认邮件程序并预填以上内容，由您亲自发送至 banfflocalconnect@gmail.com。",
      generatedPanel: {
        title: "已为您生成咨询邮件内容",
        description:
          "如果您的浏览器或电脑未自动弹出邮件客户端，请点击下方按钮再次唤起邮件，或直接复制完整咨询文本手动发送至 banfflocalconnect@gmail.com。",
        openMailto: "打开邮件客户端发送",
        copyBody: "复制全部咨询内容",
        copiedBody: "已复制咨询内容",
      },
      validationError: "请填写您的称呼、联系邮箱以及具体需求说明。",
    },
  },
};
