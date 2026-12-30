import type { SiteConfig } from '../types/site';

/**
 * ============================================================================
 * 白苍 · 个人网站统一配置文件（修改这一份文件即可定制整站内容）
 * ----------------------------------------------------------------------------
 * 使用说明：
 * 1. 如需替换公开联系邮箱、微信号或上传个人头像（放进 public/images/），修改 `profile` 即可。
 * 2. 如需补充教育/工作履历，直接编辑 `about.timeline` 数组。
 * 3. 新增项目或技术笔记，直接编辑 `projects.items` 与 `articles.items`。
 * 4. 修改后推送到 main 分支，GitHub Actions 会自动重新构建并更新线上网站。
 * ============================================================================
 */
export const siteConfig: SiteConfig = {
  meta: {
    siteTitle: '白苍 · FPGA 大模型优化',
    brandMark: 'BC',
    brandName: '白苍',
    description: '白苍的个人主页 — 聚焦 FPGA 大模型推理加速、量化压缩与软硬件协同优化。',
  },

  profile: {
    name: '白苍',
    englishName: 'Bai Cang',
    roleTitle: 'FPGA 大模型优化开发者',
    location: '中国 · UTC+8',
    timeZone: 'Asia/Shanghai',
    availability: '开放 FPGA 加速、大模型量化与技术交流',
    available: true,
    avatarUrl: '',
    // 公开联系主邮箱（Gmail）
    email: 'emperorforworld@gmail.com',
    wechatId: '',
  },

  hero: {
    eyebrow: 'FPGA 大模型优化 · 软硬件协同',
    headlinePrefix: '让大语言模型，',
    headlineAccent: '在 FPGA 上高效',
    headlineSuffix: '运行。',
    bio: '你好，我是白苍，主要专注 FPGA 大模型推理优化。聚焦端侧 LLM 硬件加速、GQA / W8 GEMV 定制算子、低比特量化（PTQ）与 HLS / RTL 全流程协同设计，探索高能效异构推理架构。',
    identityTags: [
      { label: 'FPGA 大模型加速', icon: 'terminal' },
      { label: 'Vitis HLS', icon: 'layers' },
      { label: 'LLM 量化压缩', icon: 'sparkles' },
      { label: '软硬件协同', icon: 'code' },
    ],
    primaryCta: {
      label: '查看代表项目',
      href: '#projects',
    },
    secondaryCta: {
      label: '与我交流',
      href: '#contact',
    },
    nowFocus: {
      title: '近期专注',
      description:
        '持续打磨 AMD Kria KV260 上的 Qwen3-0.6B 推理原型，深入优化双头共享 GQA、W8 GEMV HLS 核以及低比特 KV Cache 访存带宽。',
      updatedAt: '2026 年 12 月更新',
    },
    stats: [
      { value: 'KV260', label: '目标硬件平台' },
      { value: 'GQA/W8', label: '核心解码算子' },
      { value: 'HLS/RTL', label: '全链路协同' },
    ],
  },

  about: {
    sectionLabel: '01 / 关于我',
    title: '深入算法与硬件边界，打破端侧推理瓶颈',
    lead: '大语言模型的自回归解码阶段本质上是严重的访存受限（Memory-Bound）过程。我的工作围绕“算子定制 + 权重与 KV 量化 + 片上数据复用”展开，让有限的片上 BRAM、DSP 与带宽发挥最大效能。',
    paragraphs: [
      '我长期关注大语言模型在 FPGA 等可重构硬件上的端侧部署与性能优化，覆盖从模型后训练量化（GPTQ / AWQ / APTQ）、硬件友好算子建模（GQA、Online Softmax、W8 GEMV），到 Vitis HLS 综合、RTL 协同仿真以及 Vivado 工程实现的全链路实践。',
      '在工程习惯上，我重视“先数值对齐、再硬件综合”的可复现流程——让同一套 C++ 核心既能在无板 CPU 环境下完成严格数值回归测试，又能平滑推进到 HLS 综合与板端验证。如果你也在研究 FPGA、LLM 量化或 AI 硬件架构，欢迎随时交流。',
    ],
    principles: [
      {
        index: '01',
        title: '以访存带宽为第一性原理',
        description: '面向 Decode 阶段的低算术强度特征，优先通过权重 INT8 量化、混合精度 KV Cache 与片上复用压缩外部访存。',
      },
      {
        index: '02',
        title: '可复现的软硬件闭环验证',
        description: '坚持 CPU 原生数值基线、HLS C/RTL 协同仿真与 Vivado 实现脚本一体化管理，确保每一处硬件改动都可验证、可溯源。',
      },
      {
        index: '03',
        title: '算法感知硬件，硬件反哺算法',
        description: '不把量化与 RTL 设计割裂开，围绕 Attention、MLP 与 SSM 结构的敏感度差异设计硬件友好的计算数据流。',
      },
    ],
    timeline: [
      {
        period: '2026 — 至今',
        role: '端侧大模型 FPGA 推理原型与算子优化',
        organization: 'Qwen3-0.6B on AMD Kria KV260',
        location: 'HLS / Vivado',
        summary:
          '构建 CPU Prefill + FPGA Decode 异构原型，实现双头片上共享 K/V 的 GQA 核与逐行量化 W8 GEMV 核，支持三种硬件 KV Cache 缓存格式与无板 C++ 回归验证。',
        type: 'work',
      },
      {
        period: '2025 — 2026',
        role: '大模型后训练量化与混合精度研究',
        organization: 'PTQ 量化算法实践（APTQ / GPTQ / AWQ）',
        location: 'Python / PyTorch',
        summary:
          '深入研究面向 Attention 与 MLP 层敏感度的混合精度后训练量化方案，结合 KV Cache 误差分析探索精度与硬件开销的平衡点。',
        type: 'work',
      },
      {
        period: '持续积累',
        role: '新型序列模型硬件架构与 RTL/SpinalHDL 探索',
        organization: 'FPGA 异构计算与加速器架构',
        location: 'Verilog / SpinalHDL',
        summary:
          '跟踪 DATE、FPGA 等前沿架构工作（如 LightMamba），系统剖析 Mamba/Transformer 加速器的数据流编排、IP 封装与 SoC 集成流程。',
        type: 'education',
      },
    ],
    skills: [
      {
        category: 'FPGA 与硬件开发',
        items: ['Vitis HLS', 'Vivado', 'Verilog', 'SpinalHDL', 'AMD Kria KV260', 'AXI4 数据流', 'C/RTL 协同仿真'],
      },
      {
        category: '大模型优化与量化',
        items: ['LLM Decode 加速', 'GQA / Online Softmax', 'W8 GEMV', 'KV Cache 量化', 'GPTQ / AWQ / APTQ', '混合精度分析'],
      },
      {
        category: '系统软件与验证工具',
        items: ['C / C++11', 'Python', 'PyTorch', '自动化综合脚本', '误差对齐测试', 'Git / Linux'],
      },
    ],
  },

  projects: {
    sectionLabel: '02 / 项目与实践',
    title: 'FPGA 大模型优化与相关研究实践',
    subtitle: '涵盖独立构建的 FPGA 推理原型，以及围绕大模型量化与前沿加速器的开源复现研究，点击卡片可查看详细技术拆解。',
    items: [
      {
        id: 'qwen3-kv260',
        title: 'Qwen3-0.6B on KV260',
        subtitle: '面向 AMD Kria KV260 的端侧大模型 FPGA 推理原型',
        category: '原创原型',
        year: '2026',
        role: '独立设计与实现',
        summary:
          '采用 CPU 负责分词与 Prefill、FPGA 加速 Decode 的异构架构，实现双头片上共享 K/V 的 GQA 核与逐输出行 INT8 权重 W8 GEMV HLS 核，支持无板 C++ 数值验证与 Vivado 工程脚本复现。',
        tags: ['Vitis HLS', 'Vivado', 'KV260', 'GQA', 'W8 GEMV', 'C++'],
        coverPattern: 'modular-nodes',
        accentHue: 'teal',
        featured: true,
        metrics: [
          { label: '目标模型', value: 'Qwen3-0.6B' },
          { label: 'KV 缓存格式', value: '3 种混合精度' },
          { label: '解码上下文', value: '512 tokens' },
        ],
        challenge:
          '在 AMD Kria KV260 这类资源与带宽都高度受限的边缘 FPGA 平台上，自回归解码阶段的权重读取与 KV Cache 访存极易成为系统瓶颈，同时跨软硬件联调的数值一致性验证成本很高。',
        solution:
          '设计两个高度可复用的 Decode 硬件核：双头 GQA 核在片上复用同组 K/V 并对双查询并行计算在线 Softmax；W8 GEMV 核采用逐输出行 INT8 权重 + FP32 scale。配套 BF16 KV、INT8 KV 与 BF16 K + INT8 V 三种格式，并提供同一套 C++ 核心的无板 CPU 基线回归测试与 HLS/Vivado 自动化脚本。',
        impact:
          '完整开源了从算子基线、打包 Attention、HLS 综合报告提取到端到端 KV260 构建自检的模块化代码库，为资源受限边缘 FPGA 上的轻量级 LLM 推理研究提供清晰的工程复现基准。',
        repoUrl: 'https://github.com/EmperorKingGod/qwen3-kv260',
      },
      {
        id: 'autoaptq-quant',
        title: 'AutoAPTQ 量化框架实践',
        subtitle: 'Attention / MLP 感知的后训练混合精度量化研究（开源复现）',
        category: '量化压缩',
        year: '2026',
        role: '开源复现与量化实验（Fork）',
        summary:
          '围绕集成 APTQ、GPTQ 与 AWQ 的统一后训练量化框架开展低比特权重压缩研究，重点对比不同量化策略在 Attention 与 MLP 子层上的精度敏感度与硬件部署友好性。',
        tags: ['PTQ', 'APTQ', 'GPTQ', 'AWQ', 'PyTorch'],
        coverPattern: 'grid-arc',
        accentHue: 'indigo',
        metrics: [
          { label: '集成算法', value: '3 种 PTQ' },
          { label: '量化粒度', value: 'Attention+MLP' },
          { label: '研究方向', value: '混合精度' },
        ],
        challenge:
          '面向 FPGA 部署的低比特量化不能只看整体困惑度，还需要精细衡量 Attention 投影层与 MLP 线性层对量化噪声的差异敏感度，避免激进压缩导致生成质量雪崩。',
        solution:
          '基于 AutoAPTQ 统一评测接口，对比实验 APTQ（Attention-aware & MLP-aware）、GPTQ 与 AWQ 等主流 PTQ 方法，为后续硬件 W8/W4 算子量化参数设计提供量化误差基线。',
        impact:
          '沉淀了一套可对照验证的后训练量化实验参考环境，直接衔接端侧推理的权重量化与误差评估环节。',
        repoUrl: 'https://github.com/EmperorKingGod/AutoAPTQ',
      },
      {
        id: 'lightmamba-study',
        title: 'LightMamba FPGA 加速器剖析',
        subtitle: '面向 Mamba 模型的量化与 FPGA 软硬件协同设计研究（开源复现）',
        category: '架构研究',
        year: '2025',
        role: '论文复现与硬件剖析（Fork 自 DATE 2025）',
        summary:
          '针对 DATE 2025 录用工作 LightMamba 展开架构级复现与研读，梳理其 SpinalHDL 模块生成、波形仿真、Vivado AXI4 IP 封装及板端控制流程，探索非 Transformer 序列模型的 FPGA 加速范式。',
        tags: ['Verilog', 'SpinalHDL', 'Vivado', 'Mamba', 'AXI4'],
        coverPattern: 'concentric',
        accentHue: 'slate',
        metrics: [
          { label: '硬件描述', value: 'SpinalHDL/Verilog' },
          { label: '参考工作', value: 'DATE 2025' },
          { label: '验证链路', value: 'Sim → Vivado IP' },
        ],
        challenge:
          '状态空间模型（Mamba）与传统 Transformer 在数据依赖和非线性算子上存在显著差异，如何在不依赖特定厂商私有 IP 的前提下实现高效量化流水线，是硬件架构设计的难点。',
        solution:
          '系统拆解 LightMamba 开源实现的 SpinalSim 分模块仿真（RMSNorm、SiLU、GEMM、状态更新等）、Verilog 顶层导出以及 Vivado Block Design 集成方法，吸收其通用化加速器组织思路。',
        impact:
          '拓展了 Transformer 之外的线性复杂度序列模型 FPGA 加速视角，为后续构建多架构兼容的边缘 AI 加速器积累了扎实参考。',
        repoUrl: 'https://github.com/EmperorKingGod/LightMamba',
      },
      {
        id: 'kv-cache-analysis',
        title: 'KV Cache 混合精度硬件误差分析',
        subtitle: '针对 Qwen3 Attention 的多格式缓存精度与带宽权衡工具',
        category: '原创原型',
        year: '2026',
        role: '工具链设计与验证',
        summary:
          '内置于 qwen3-kv260 工具链的样本导出与误差分析模块，定量评估 BF16 KV、INT8 KV 与非对称混合格式 BF16 K + INT8 V 在真实 Attention 分布下的数值偏差与带宽收益。',
        tags: ['KV Cache', 'BF16 / INT8', 'Python', '数值误差分析'],
        coverPattern: 'editorial-bars',
        accentHue: 'amber',
        metrics: [
          { label: '对比格式', value: 'BF16 / INT8 / 混合' },
          { label: '分析对象', value: 'Qwen3 Attention' },
          { label: '验证方式', value: '真实样本导出' },
        ],
        challenge:
          '在边缘设备上直接把 K 和 V 全部降到 INT8 虽然节省一半缓存带宽，但 Key 通道的离群值往往更容易引发 Attention Score 失真。',
        solution:
          '通过导出真实 Qwen3 Attention 样本并引入非对称的 BF16 K + INT8 V 硬件格式，在保留 Key 精度敏感度的同时压缩 Value 访存压力，并与纯 BF16 / 纯 INT8 进行端到端误差比对。',
        impact:
          '使运行时能够根据精度预算和板级资源灵活切换 KV 缓存格式，把量化决策建立在可量化的误差数据之上。',
        repoUrl: 'https://github.com/EmperorKingGod/qwen3-kv260',
      },
    ],
  },

  articles: {
    sectionLabel: '03 / 技术笔记',
    title: 'FPGA 与大模型优化思考记录',
    subtitle: '记录在端侧 LLM 硬件加速、量化格式权衡与 HLS/Vivado 工程实践中的思考与总结，点击即可在站内阅读。',
    items: [
      {
        id: 'kv260-gqa-online-softmax',
        title: '在 KV260 上设计 Qwen3 Decode 核：双头 GQA 共享 K/V 与在线 Softmax',
        date: '2026-12-15',
        category: 'FPGA 加速',
        readTime: '6 分钟阅读',
        excerpt: '围绕 Qwen3-0.6B 的 Grouped-Query Attention 特性，聊一聊如何在片上复用同组 K/V 缓存并用 Online Softmax 避免多余的片外回写。',
        blocks: [
          {
            type: 'paragraph',
            content: '在现代轻量级大语言模型（如 Qwen3-0.6B）中，Grouped-Query Attention（GQA）让多个 Query 头共享同一组 Key 和 Value。这一算法特性对边缘 FPGA 而言是天然的访存优化切入点：只要调度得当，同一份 K/V 从外部存储器读入片上后就可以同时喂给同组的多个 Query 头。',
          },
          {
            type: 'heading',
            content: '一、片上复用同组 K/V，直接摊薄外部带宽',
          },
          {
            type: 'paragraph',
            content: '在单批自回归解码阶段，如果逐头独立计算 Attention，同一组 K/V 会被重复搬运多次。通过在硬件核内设计双头共享 GQA 结构，在片上缓存中保留共享 K/V 块并同步计算两个查询头的相关性，可以把这部分关键访存直接减半。',
          },
          {
            type: 'quote',
            content: '在边缘 FPGA 上做 LLM Decode，省下一次片外 DDR 读取，往往比多堆几个 DSP 更有决定性意义。',
          },
          {
            type: 'heading',
            content: '二、用在线 Softmax 消除中间分数缓存',
          },
          {
            type: 'paragraph',
            content: '传统两遍式 Softmax 需要先把全部上下文位置的 Attention Score 存下来求最大值与指数和。引入 Online Softmax 后，可以在流式遍历历史 KV Cache 的同时动态维护当前最大值与归一化因子，显著压缩片上 BRAM 占用并让数据流更紧凑。',
          },
        ],
      },
      {
        id: 'kv-cache-bf16-k-int8-v',
        title: 'KV Cache 硬件格式权衡：为什么值得保留 BF16 K + INT8 V 混合方案',
        date: '2026-12-02',
        category: '量化压缩',
        readTime: '5 分钟阅读',
        excerpt: '对比 BF16 KV、INT8 KV 与非对称混合格式在端侧 Attention 计算中的数值稳定性与访存开销取舍。',
        blocks: [
          {
            type: 'paragraph',
            content: '随着生成上下文拉长，KV Cache 不仅吃紧片外容量，还会成为 Decode 阶段仅次于线性层权重的访存热点。然而在把 KV Cache 往低比特推的过程中，Key 和 Value 对量化误差的容忍度并不对称。',
          },
          {
            type: 'heading',
            content: 'Key 决定注意力权重分布，Value 参与加权求和',
          },
          {
            type: 'paragraph',
            content: 'Key 向量直接参与 QK^T 内积并进入指数放大的 Softmax，一旦量化引入异常偏差，容易改变高权重 Token 的排序；而 Value 主要参与后续线性加权累加，对轻度 INT8 量化通常更加稳健。',
          },
          {
            type: 'code',
            language: 'text',
            content: `硬件 KV 缓存模式选择：\n1. BF16 KV         -> 最高数值保真，适合作为精度基准\n2. BF16 K + INT8 V -> 兼顾 Key 敏感度与 Value 带宽压缩\n3. INT8 KV         -> 极致带宽与容量压缩，适合激进资源预算`,
          },
          {
            type: 'paragraph',
            content: '因此在硬件运行时同时保留三种 KV 缓存格式，能够用同一套计算架构快速完成不同误差预算下的实测评估。',
          },
        ],
      },
      {
        id: 'w8-gemv-bandwidth-wall',
        title: 'W8 GEMV 与带宽墙：面向 FPGA 的逐输出行量化思路',
        date: '2026-11-14',
        category: '算子设计',
        readTime: '4 分钟阅读',
        excerpt: '在 Batch=1 的自回归生成场景下，拆解逐输出行 INT8 权重配 FP32 scale 的设计取舍与硬件反量化开销控制。',
        blocks: [
          {
            type: 'paragraph',
            content: '端侧单请求推理时，线性层从训练阶段的 GEMM 退化为 GEMV（矩阵-向量乘）。每个权重从外部内存搬进来往往只参与一次乘加运算，因此模型权重体积几乎直接决定了理论吞吐上限。',
          },
          {
            type: 'quote',
            content: '把反量化缩放（FP32 scale）推迟到整行累加完成后执行，既保持了逐输出行量化的高精度，又几乎不增加内循环硬件复杂度。',
          },
          {
            type: 'paragraph',
            content: '在 W8 GEMV 核中，将每个输出行的权重以 INT8 紧凑排布，内层乘加保持高吞吐规整计算，仅在输出行归约末端乘以对应 FP32 scale，能够非常自然地兼顾带宽压缩、硬件面积和数值稳定。',
          },
        ],
      },
      {
        id: 'cpu-hls-vivado-verification-loop',
        title: '先无板验证，再综合上板：FPGA AI 算子的三段式工程闭环',
        date: '2026-10-20',
        category: '工程实践',
        readTime: '5 分钟阅读',
        excerpt: '为什么把同一份 C++ 核做成既能用 GCC 秒级跑通单测、又能直接喂给 Vitis HLS 与 Vivado，能省掉 80% 的排错时间。',
        blocks: [
          {
            type: 'paragraph',
            content: '做 FPGA 加速器开发时，最耗时间的往往不是写核心算法，而是等完一次十几分钟甚至数小时的综合与布局布线后，才发现是一个下标偏移或缩放因子写错导致数值异常。',
          },
          {
            type: 'heading',
            content: '把验证前置到秒级反馈的 CPU 原生测试',
          },
          {
            type: 'paragraph',
            content: '将单头标量基线、打包 Attention 与共享 GQA 核心统一维护在标准 C++ 代码下，用 GCC 在本地几秒内完成数值比对与边界测试；确认零偏差后再由脚本驱动 Vitis HLS 仿真、综合报告提取与 Vivado 工程构建，整个迭代节奏会清晰可控得多。',
          },
        ],
      },
    ],
  },

  contact: {
    sectionLabel: '04 / 联系与交流',
    title: '欢迎探讨 FPGA 与大模型优化',
    subtitle: '无论你是同行研究者、硬件工程开发者，还是对端侧大模型推理加速、量化与 HLS 实践感兴趣的朋友，都欢迎通过 GitHub 或邮件交流。',
    responseHint: '也可以直接在 GitHub 仓库提 Issue 或交流技术细节。',
    socials: [
      {
        name: 'GitHub',
        handle: '@EmperorKingGod',
        href: 'https://github.com/EmperorKingGod',
        icon: 'github',
        description: '查看 qwen3-kv260 与开源项目代码',
      },
      {
        name: '核心原型仓库',
        handle: 'qwen3-kv260',
        href: 'https://github.com/EmperorKingGod/qwen3-kv260',
        icon: 'globe',
        description: 'Qwen3-0.6B AMD KV260 推理原型',
      },
      {
        name: 'Gmail',
        handle: 'emperorforworld@gmail.com',
        href: 'mailto:emperorforworld@gmail.com',
        icon: 'mail',
        description: '技术交流与合作联系首选',
      },
      {
        name: 'QQ 邮箱',
        handle: '2494647198@qq.com',
        href: 'mailto:2494647198@qq.com',
        icon: 'message',
        description: '国内联系与备用收发邮箱',
      },
    ],
  },

  footer: {
    copyrightHolder: '白苍 Bai Cang',
    tagline: '聚焦 FPGA 大模型推理优化 · 基于 React + TypeScript + Vite 构建。',
  },
};
