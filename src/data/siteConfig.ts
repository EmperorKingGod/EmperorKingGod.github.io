import type { SiteConfig } from '../types/site';

/**
 * ============================================================================
 * 个人网站统一配置文件（修改这一份文件即可定制整站内容）
 * ----------------------------------------------------------------------------
 * 使用说明：
 * 1. 修改 `profile` 里的姓名、邮箱、所在地与个人头像（把图片放进 public/ 后填 '/avatar.jpg'）。
 * 2. 修改 `hero` 里的首屏主标语、身份标签、行动按钮和「近期专注」。
 * 3. 修改 `about`、`projects`、`articles`、`contact` 数组即可增删经历、作品、文章与社交链接。
 * 4. 所有内容均配有 TypeScript 类型校验，保存后开发环境将自动热更新。
 * ============================================================================
 */
export const siteConfig: SiteConfig = {
  meta: {
    siteTitle: '林序 · 个人主页',
    brandMark: 'LX',
    brandName: '林序',
    description: '现代极简风个人主页 — 聚焦清晰交互、工程品质与长期写作。',
  },

  profile: {
    name: '林序',
    englishName: 'Lin Xu',
    roleTitle: '设计工程师 & 独立创作者',
    location: '中国 · 上海',
    timeZone: 'Asia/Shanghai',
    availability: '开放交流、顾问与精选项目合作',
    available: true,
    avatarUrl: '',
    email: 'hello@linxu.design',
    wechatId: 'linxu_studio',
  },

  hero: {
    eyebrow: '开放交流与精选合作 · 2026',
    headlinePrefix: '以克制的秩序，',
    headlineAccent: '构筑清晰持久',
    headlineSuffix: '的体验。',
    bio: '你好，我是林序。我长期工作在界面设计与前端工程的交界处，热衷于把复杂的系统提炼成直观、轻盈、经得起时间检验的软件产品与工具。',
    identityTags: [
      { label: '全栈前端工程', icon: 'code' },
      { label: '界面与设计系统', icon: 'palette' },
      { label: 'AI 效率工作流', icon: 'sparkles' },
      { label: '独立产品构建', icon: 'layers' },
    ],
    primaryCta: {
      label: '浏览精选作品',
      href: '#projects',
    },
    secondaryCta: {
      label: '与我取得联系',
      href: '#contact',
    },
    nowFocus: {
      title: '近期专注',
      description: '正在打磨本地优先的个人知识工作台，并持续整理关于设计系统与 React 架构的实践笔记。',
      updatedAt: '2026 年 12 月更新',
    },
    stats: [
      { value: '5+', label: '年工程实践' },
      { value: '14', label: '上线作品数' },
      { value: '36', label: '原创笔记数' },
    ],
  },

  about: {
    sectionLabel: '01 / 关于我',
    title: '兼顾美学直觉与工程落地',
    lead: '我相信真正好用的工具应当隐于幕后——信息层级一眼可读，交互反馈恰到好处，代码结构则干净得易于十年后维护。',
    paragraphs: [
      '过去几年里，我先后在研发效率团队与数字产品工作室担任核心前端工程师及设计系统负责人，完整经历过从 0 到 1 验证原型、构建跨端组件体系，到服务十万级日活产品的全流程。',
      '工作之外，我喜欢写长文梳理思考、拆解优秀软件的微交互细节，也享受用开源小工具解决日常工作流里的细小摩擦。如果你也在打造注重细节的产品，随时欢迎聊聊。',
    ],
    principles: [
      {
        index: '01',
        title: '少即是多，但绝不简陋',
        description: '减少视觉噪音与多余步骤，把每一像素的留白都用在凸显核心信息与关键动作上。',
      },
      {
        index: '02',
        title: '设计与实现同一语境',
        description: '以语义化 Token、可访问性标准和真实数据驱动界面，让设计稿与线上体验零落差。',
      },
      {
        index: '03',
        title: '为长期演化而写代码',
        description: '保持模块边界清晰、依赖轻量克制，追求瞬时响应的交互手感与可持续维护的工程质量。',
      },
    ],
    timeline: [
      {
        period: '2024 — 至今',
        role: '资深设计工程师 / 独立开发者',
        organization: '独立工作室 & 开源社区',
        location: '上海 / 远程',
        summary: '主导多款效率工具与 SaaS 界面架构重塑，为初创团队提供设计系统咨询与前端落地支持。',
        type: 'work',
      },
      {
        period: '2021 — 2024',
        role: '高级前端工程师 · 设计系统负责人',
        organization: '云舟协作科技（示例企业）',
        location: '上海',
        summary: '从零搭建覆盖 4 条业务线的 React + TypeScript 组件库与无障碍规范，将页面交付效率提升 42%。',
        type: 'work',
      },
      {
        period: '2017 — 2021',
        role: '计算机科学与技术 · 本科',
        organization: '示例大学信息学院',
        location: '南京',
        summary: '主修软件工程与人机交互方向，校内设计技术社团联合发起人，毕业论文聚焦可视化编程界面。',
        type: 'education',
      },
    ],
    skills: [
      {
        category: '前端与工程体系',
        items: ['React', 'TypeScript', 'Vite', 'Next.js', '现代 CSS', '性能优化', 'Web 无障碍'],
      },
      {
        category: '设计与交互表达',
        items: ['设计系统', 'Design Tokens', '信息架构', '微交互动效', 'Figma', '响应式排版'],
      },
      {
        category: '后端与 AI 工作流',
        items: ['Node.js', 'PostgreSQL', 'REST / GraphQL', 'LLM 应用集成', '自动化脚本', 'CI/CD'],
      },
    ],
  },

  projects: {
    sectionLabel: '02 / 精选作品',
    title: '代表项目与实践案例',
    subtitle: '精选近几年在产品设计、前端架构与开源工具方面的代表作，点击卡片可查看完整背景与方案拆解。',
    items: [
      {
        id: 'folio-note',
        title: '墨迹工作台 · FolioNote',
        subtitle: '本地优先的极简研究与写作空间',
        category: 'Web 应用',
        year: '2026',
        role: '独立设计与全栈开发',
        summary: '面向知识工作者的离线优先双链写作应用，结合沉浸式大纲编辑、全局指令面板与毫秒级本地全文检索。',
        tags: ['React', 'TypeScript', 'IndexedDB', 'CRDT'],
        coverPattern: 'editorial-bars',
        accentHue: 'teal',
        featured: true,
        metrics: [
          { label: '首屏可交互', value: '< 0.4s' },
          { label: '本地搜索延迟', value: '12 ms' },
          { label: '月活跃创作者', value: '6,800+' },
        ],
        challenge: '传统云端笔记工具在长文编辑和弱网环境下普遍存在输入迟滞、层级繁重的问题，容易打断深度写作心流。',
        solution: '采用本地优先存储架构与增量索引引擎，配合高度克制的排版系统和全键盘快捷键导航，让打开即写、离线无感同步。',
        impact: '上线后获得社区自发推荐，核心用户周留存率达到 68%，并在多端设备上保持稳定的 60fps 滚动体验。',
        demoUrl: 'https://example.com/folionote',
        repoUrl: 'https://github.com/example/folionote',
      },
      {
        id: 'atelier-ui',
        title: 'Atelier 设计系统',
        subtitle: '跨产品线的多主题语义化组件体系',
        category: '设计系统',
        year: '2025',
        role: '架构设计与核心维护者',
        summary: '一套内置明暗双模式、高对比度无障碍支持和零运行时样式开销的企业级 React 组件与 Token 体系。',
        tags: ['Design Tokens', 'React 19', 'ARIA', 'Storybook'],
        coverPattern: 'grid-arc',
        accentHue: 'indigo',
        featured: true,
        metrics: [
          { label: '核心组件', value: '48 个' },
          { label: '交付提效', value: '+42%' },
          { label: 'WCAG 达标率', value: 'AA 100%' },
        ],
        challenge: '多条业务线并行迭代导致界面风格割裂、暗色模式维护成本高，重复造轮子消耗了大量研发周期。',
        solution: '制定三层语义化 Token 规范，将视觉样式与无障碍键盘交互解耦，并提供交互式文档站与自动化视觉回归测试。',
        impact: '统一了 4 个核心产品的视觉语言，大幅降低样式 Bug 率，新页面搭建周期由 3 天缩短至半天。',
        demoUrl: 'https://example.com/atelier-ui',
        repoUrl: 'https://github.com/example/atelier-ui',
      },
      {
        id: 'pulse-canvas',
        title: 'Pulse AI 研报助手',
        subtitle: '面向团队的多源文献梳理与洞察画布',
        category: 'AI 与效率',
        year: '2025',
        role: '前端技术负责人',
        summary: '把长文档阅读、结构化要点提取与溯源高亮整合在同一视口内，帮助研究团队快速完成多文档交叉核验。',
        tags: ['TypeScript', 'Streaming UI', 'Canvas', 'AI SDK'],
        coverPattern: 'modular-nodes',
        accentHue: 'amber',
        metrics: [
          { label: '梳理耗时缩短', value: '60%' },
          { label: '引用可溯源率', value: '99.2%' },
          { label: '团队满意度', value: '4.9 / 5' },
        ],
        challenge: '纯对话框式的 AI 交互难以同时呈现原文证据、结构化大纲与多轮对比结果，用户很难放心采信生成结论。',
        solution: '设计了分栏溯源视图与渐进式流式卡片，每条摘要自动锚定原文段落并支持一键定位校对。',
        impact: '成为内部研究部门日常高频工具，周均处理超过 1,200 份技术资料与行业报告。',
        demoUrl: 'https://example.com/pulse-canvas',
      },
      {
        id: 'chrono-cli',
        title: 'Chrono Focus',
        subtitle: '极简桌面时间块与深度工作记录器',
        category: '开源工具',
        year: '2024',
        role: '发起人与维护者',
        summary: '无干扰、无广告的轻量级专注计时与每周复盘工具，支持导出 Markdown 日志并与日历无缝衔接。',
        tags: ['Vite', 'PWA', 'LocalStorage', 'Open Source'],
        coverPattern: 'concentric',
        accentHue: 'slate',
        metrics: [
          { label: 'GitHub Stars', value: '1.8k' },
          { label: '打包体积', value: '38 KB' },
          { label: '贡献者', value: '19 位' },
        ],
        challenge: '市面上许多时间管理应用堆砌了过多社交打卡和付费弹窗，反而成为专注过程中的新干扰源。',
        solution: '回归最纯粹的时间块理念，用单一视图管理今日意图、番茄专注与周报总结，完整支持 PWA 离线安装。',
        impact: '在开源社区收获持续好评，并被多篇独立开发者效率专栏收录推荐。',
        demoUrl: 'https://example.com/chrono-focus',
        repoUrl: 'https://github.com/example/chrono-focus',
      },
    ],
  },

  articles: {
    sectionLabel: '03 / 文章与动态',
    title: '近期写作与思考笔记',
    subtitle: '记录在界面秩序、前端工程与独立开发中的真实经验，点击任意标题即可在站内直接阅读。',
    items: [
      {
        id: 'minimalist-typography-system',
        title: '现代极简界面的秘密：不是删光元素，而是建立精准的排版节奏',
        date: '2026-11-18',
        category: '设计笔记',
        readTime: '6 分钟阅读',
        excerpt: '为什么同样是黑白灰留白，有的页面显得高级克制，有的却像没做完？聊聊字阶比例、对比度与视觉锚点。',
        blocks: [
          {
            type: 'paragraph',
            content: '许多人在尝试“极简风”时，容易陷入一个误区：以为把颜色去掉、把阴影删掉、把内容藏起来就叫极简。结果往往是页面变得空洞、缺乏引导，用户反而不知道该先看哪里。',
          },
          {
            type: 'heading',
            content: '一、用字号与字重拉开清晰的信息阶梯',
          },
          {
            type: 'paragraph',
            content: '当装饰元素减少后，文字本身就是界面最重要的骨架。一个稳健的极简页面通常只需要四级层级：首屏宣言（Display）、区块标题（Section Title）、正文叙述（Body）以及等宽或大写元数据（Meta）。只要这四级之间的字号、字重与颜色灰度拉开明确差距，页面自然就会有呼吸感。',
          },
          {
            type: 'quote',
            content: '留白不是“空着没填满的区域”，而是主动为视线规划的停顿与节奏。',
          },
          {
            type: 'heading',
            content: '二、克制的 1px 边界与温润中性色',
          },
          {
            type: 'paragraph',
            content: '纯白（#FFFFFF）配纯黑（#000000）在长时间阅读时会带来生硬的眩光。将背景微调为温润的宣纸白（如 #FAF9F6），把主体文字控制在深炭灰（#18181B），再配合 8% 透明度的细边框，往往能立刻赋予界面印刷品般的从容质感。',
          },
        ],
      },
      {
        id: 'semantic-theme-tokens',
        title: '用三层 CSS 变量构建无闪烁的明暗主题切换系统',
        date: '2026-09-24',
        category: '前端工程',
        readTime: '5 分钟阅读',
        excerpt: '从首屏同步脚本到语义化色板设计，总结一套零框架依赖、可扩展且对暗黑模式友好的主题架构方案。',
        blocks: [
          {
            type: 'paragraph',
            content: '实现暗黑模式并不只是给页面套一层颜色反转滤镜。真正舒适的暗色界面需要重新校准表面层次、边框可见度与强调色亮度，同时保证刷新页面时绝不出现“白屏闪一下再变黑”的割裂感。',
          },
          {
            type: 'heading',
            content: '语义化分层比直接写色值更重要',
          },
          {
            type: 'paragraph',
            content: '在组件样式里永远只引用语义变量（如 --bg-surface、--text-secondary、--border-subtle），而把具体颜色映射集中在根节点的 [data-theme] 选择器中。这样无论未来增加高对比度主题还是暖色阅读主题，业务组件一行代码都不用改。',
          },
          {
            type: 'code',
            language: 'css',
            content: `:root[data-theme="dark"] {\n  --bg-page: #0b0c0e;\n  --bg-surface: #131518;\n  --text-primary: #f4f4f5;\n  --border-subtle: rgba(255, 255, 255, 0.08);\n}`,
          },
          {
            type: 'paragraph',
            content: '最后，在 index.html 的 head 中放入一段几行的内联同步脚本，在 React 挂载前读取 localStorage 与 prefers-color-scheme，就能彻底根治首屏闪烁问题。',
          },
        ],
      },
      {
        id: 'local-first-personal-tools',
        title: '为什么我开始偏爱“小而美”的本地优先个人工具',
        date: '2026-07-09',
        category: '产品思考',
        readTime: '4 分钟阅读',
        excerpt: '在万物皆需登录订阅的时代，探讨数据归属感、瞬时交互响应以及独立开发者的可持续创作节奏。',
        blocks: [
          {
            type: 'paragraph',
            content: '回想一下你每天打开频率最高的应用：备忘录、待办、代码编辑器。它们之所以让人安心，往往不是因为功能最全，而是因为点开就能用、操作零延迟，并且你的数据实实在在地掌握在自己手里。',
          },
          {
            type: 'quote',
            content: '软件的优雅，很大程度上取决于它尊重用户注意力和时间的程度。',
          },
          {
            type: 'paragraph',
            content: '把个人网站、笔记库和常用脚本保持在开放、纯文本或结构化配置驱动的形态，不仅迁移成本极低，也能让你在几年后依然轻松接手并持续迭代。',
          },
        ],
      },
      {
        id: 'building-a-living-homepage',
        title: '把个人主页当作一座“长期生长的花园”，而不是一次性简历',
        date: '2026-04-12',
        category: '随笔动态',
        readTime: '4 分钟阅读',
        excerpt: '如何用一份结构化配置文件降低维护门槛，让个人网站持续沉淀你的作品、兴趣与阶段性思考。',
        blocks: [
          {
            type: 'paragraph',
            content: '很多人兴致勃勃地做完个人网站，半年后却再也没更新过，原因通常只有一个：改一句简介都要翻半天组件代码，维护摩擦太高。',
          },
          {
            type: 'paragraph',
            content: '把全部个人数据抽离进单一配置模块后，更新状态、新增项目或发一篇短笔记就像编辑一份清单一样轻松。个人主页不需要一开始就完美无缺，它会随着你做出的每一个作品自然丰满起来。',
          },
        ],
      },
    ],
  },

  contact: {
    sectionLabel: '04 / 联系我',
    title: '很高兴在这里遇见你',
    subtitle: '无论是探讨产品设计、开源协作、技术交流，还是聊聊有趣的新想法，都可以随时给我发邮件或留言。',
    responseHint: '通常会在 24 小时内回复邮件。',
    socials: [
      {
        name: 'GitHub',
        handle: '@linxu-dev',
        href: 'https://github.com',
        icon: 'github',
        description: '查看开源项目与代码仓库',
      },
      {
        name: '电子邮箱',
        handle: 'hello@linxu.design',
        href: 'mailto:hello@linxu.design',
        icon: 'mail',
        description: '合作咨询与深度交流首选',
      },
      {
        name: 'X / Twitter',
        handle: '@linxu_design',
        href: 'https://x.com',
        icon: 'twitter',
        description: '日常设计灵感与开发动态',
      },
      {
        name: '技术专栏',
        handle: '林序的写作花园',
        href: '#articles',
        icon: 'book',
        description: '阅读长文与实践复盘',
      },
    ],
  },

  footer: {
    copyrightHolder: '林序 Lin Xu',
    tagline: '基于 React · TypeScript · Vite 构建，保持简洁与克制。',
  },
};
