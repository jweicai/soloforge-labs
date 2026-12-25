/**
 * OPC Agent OS v1.0 — Commercial Portal & Interactive Workbench Application
 * Published by SoloForge Labs
 *
 * Pure vanilla ES2020+, zero external dependencies.
 * Requires ./config.js (window.AGENTOS_CONFIG) to be loaded beforehand.
 */
(function initAgentOsApp() {
  'use strict';

  const CONFIG = window.AGENTOS_CONFIG || Object.freeze({});
  const PRODUCT_ID = CONFIG.productId || 'opc-agent-os';
  const TOKEN_PREFIX = CONFIG.tokenPrefix || 'AOS1';
  const FX_RATE = Number(CONFIG.fxRateUsdToCny || 7.20);
  const SUPPORT_EMAIL = CONFIG.supportEmail || 'support@soloforgelabs.com';
  const LAUNCHKIT_URL = CONFIG.launchkitUrl || '../../launchkit-mvp/index.html';

  const STORAGE_KEYS = Object.freeze({
    theme: 'opc_agentos_theme_v1',
    lang: 'opc_agentos_lang_v1',
    config: 'opc_agentos_orgcfg_v1',
    license: 'opc_agentos_license_v1',
  });

  const RELEASE_MANIFEST = Object.freeze({
    filename: 'opc-agent-os-v1.0.0.zip',
    sizeBytes: 58876,
    fileCount: 15,
    sha256: 'dba8ff832026fde419f1be7bb486e4eaaa091dec2f01cab5ffd45d9da188f0d0',
    contents: [
      'opc-agent-os-v1.0.0/README.md',
      'opc-agent-os-v1.0.0/agents/01-ceo-chief-of-staff.md',
      'opc-agent-os-v1.0.0/agents/02-product-architect.md',
      'opc-agent-os-v1.0.0/agents/03-growth-cn.md',
      'opc-agent-os-v1.0.0/agents/04-growth-global.md',
      'opc-agent-os-v1.0.0/agents/05-ops-customer-success.md',
      'opc-agent-os-v1.0.0/agents/06-cfo-compliance.md',
      'opc-agent-os-v1.0.0/agents/README.md',
      'opc-agent-os-v1.0.0/docs/GOVERNANCE-PLAYBOOK.md',
      'opc-agent-os-v1.0.0/docs/LICENSE-COMMERCIAL.md',
      'opc-agent-os-v1.0.0/docs/QUICKSTART.md',
      'opc-agent-os-v1.0.0/opc.py',
      'opc-agent-os-v1.0.0/presets/async-advisory.json',
      'opc-agent-os-v1.0.0/presets/creator-product.json',
      'opc-agent-os-v1.0.0/presets/micro-saas.json',
    ],
  });

  const PRESETS = Object.freeze({
    'micro-saas': {
      zh: {
        name: 'AI 微产品 / Micro-SaaS（BYOK 零服务器负债）',
        model: 'AI 微产品 / 工具型软件 + Build-in-Public 内容流量双轮驱动（本地优先 / BYOK 自带 API Key，零算力亏损）',
        goal: '以零付费广告预算和极低月固定成本，完成从调研基线、MVP 构建、双轨内容冷启动到合规收款上线的闭环。',
        baseTitle: '商业基线、定价契约与首批 MVP 战役拆解',
      },
      en: {
        name: 'AI Micro-SaaS (BYOK Zero-Server Overhead)',
        model: 'Local-first AI Micro-SaaS + Build-in-Public distribution (BYOK API keys, zero runaway compute cost)',
        goal: 'Move from baseline research and MVP build to dual-track organic launch and compliant billing with minimal fixed overhead.',
        baseTitle: 'Commercial baseline, pricing contract & MVP DAG split',
      },
      phases: ['P1 调研与基线', 'P2 方案与契约', 'P3 核心执行', 'P4 联调与预演', 'P5 发布与观察', 'P6 复盘与收尾'],
      channels: { cn: ['mianbaoduo', 'isv_pay', 'wechat_merchant'], global: ['polar', 'creem', 'paddle', 'stripe_llc'] },
      samplePriceCn: 69,
      samplePriceUs: 29,
    },
    'creator-product': {
      zh: {
        name: '数字知识产品 / Creator Product（模板·课程·专栏）',
        model: '高毛利数字知识产品（工作流模板、电子书、付费专栏、工具包）+ 长尾内容复利获客',
        goal: '打造可零边际成本反复交付的数字资产矩阵，通过双轨内容飞轮实现持续自然流量与稳定复购。',
        baseTitle: '选题定位、产品阶梯与 30 天内容日历基线',
      },
      en: {
        name: 'Creator Digital Product (Templates / Guides / Kits)',
        model: 'High-margin digital assets (templates, handbooks, toolkits) powered by compounding long-tail content',
        goal: 'Ship zero-marginal-cost digital products backed by repeatable organic launch calendars.',
        baseTitle: 'Audience positioning, value ladder & 30-day launch calendar',
      },
      phases: ['P1 调研与基线', 'P2 方案与契约', 'P3 内容与产品', 'P4 试读与预演', 'P5 发布与观察', 'P6 复盘与收尾'],
      channels: { cn: ['xiaobot', 'mianbaoduo', 'wechat_merchant'], global: ['polar', 'creem', 'paddle'] },
      samplePriceCn: 99,
      samplePriceUs: 39,
    },
    'async-advisory': {
      zh: {
        name: '纯异步专家服务 / Async Advisory（高客单限流）',
        model: '标准化异步书面诊断包 / 架构评审 / 运营体检（零实时会议陪跑，月度硬限流保护单兵时间）',
        goal: '用 AI 自动化调研与模板化诊断报告承载 80% 交付工时，严格限流保障高毛利与每日时间上限。',
        baseTitle: '异步服务边界、intake 问卷与月度限流基线',
      },
      en: {
        name: 'Async Expert Advisory (High-Ticket, Rate-Limited)',
        model: 'Standardized async written architecture reviews & audits (no live calls, hard monthly slot cap)',
        goal: 'Automate 80% of research and reporting with AI while capping monthly slots to protect founder focus.',
        baseTitle: 'Async scope boundary, intake form & monthly rate-limit baseline',
      },
      phases: ['P1 调研与基线', 'P2 契约与问卷', 'P3 模板与案例', 'P4 预演与质检', 'P5 发布与观察', 'P6 复盘与收尾'],
      channels: { cn: ['mianbaoduo', 'isv_pay', 'wechat_merchant'], global: ['polar', 'paddle', 'stripe_llc'] },
      samplePriceCn: 1999,
      samplePriceUs: 499,
    },
  });

  const MARKET_LABELS = Object.freeze({
    dual: { zh: '双轨并行（国内 CNY + 出海 USD）', en: 'Dual-Track (CNY + USD)' },
    global: { zh: '仅出海市场（USD）', en: 'Global Only (USD)' },
    cn: { zh: '仅国内市场（CNY）', en: 'Domestic Only (CNY)' },
  });

  // Exact 2026 payment channel parameters matching kit/opc.py
  const CHANNELS = Object.freeze([
    { id: 'mianbaoduo', name: 'Mianbaoduo', nameZh: '面包多', market: 'CN', currency: 'CNY', feeRate: 0.070, fixedFee: 0.0, fxRate: 0.0 },
    { id: 'xiaobot', name: 'Xiaobot', nameZh: '小报童', market: 'CN', currency: 'CNY', feeRate: 0.156, fixedFee: 0.0, fxRate: 0.0 },
    { id: 'isv_pay', name: 'Official ISV', nameZh: '合规 ISV 直清', market: 'CN', currency: 'CNY', feeRate: 0.010, fixedFee: 0.0, fxRate: 0.0 },
    { id: 'wechat_merchant', name: 'WeChat Merchant', nameZh: '微信特约商户', market: 'CN', currency: 'CNY', feeRate: 0.006, fixedFee: 0.0, fxRate: 0.0 },
    { id: 'polar', name: 'Polar.sh (MoR)', nameZh: 'Polar.sh (MoR)', market: 'US', currency: 'USD', feeRate: 0.055, fixedFee: 0.40, fxRate: 0.003 },
    { id: 'creem', name: 'Creem (MoR)', nameZh: 'Creem (MoR)', market: 'US', currency: 'USD', feeRate: 0.049, fixedFee: 0.40, fxRate: 0.003 },
    { id: 'paddle', name: 'Paddle (MoR)', nameZh: 'Paddle (MoR)', market: 'US', currency: 'USD', feeRate: 0.050, fixedFee: 0.50, fxRate: 0.003 },
    { id: 'stripe_llc', name: 'US LLC + Stripe', nameZh: '美国 LLC + Stripe', market: 'US', currency: 'USD', feeRate: 0.049, fixedFee: 0.30, fxRate: 0.003, annualFixedUsd: 400 },
  ]);

  const ROLES = Object.freeze([
    {
      id: '01',
      file: '01-ceo-chief-of-staff.md',
      shortZh: 'AI CEO 参谋长',
      shortEn: 'AI CEO / CoS',
      titleZh: '01 AI CEO 与参谋长（Chief of Staff & Coordinator）',
      titleEn: '01 AI CEO & Chief of Staff',
      risk: 'L2',
      riskNoteZh: 'L2 上限（严禁代签 L3）',
      riskNoteEn: 'L2 Cap (Never signs L3)',
      missionZh: '拆解董事长意图为边界物理隔离的 DAG 任务卡，统筹 02–06 部门并发交付，独立审计证据并将每日拍板压缩至时间上限内。',
      missionEn: 'Decomposes founder intent into boundary-isolated DAG task cards, coordinates roles 02–06, audits evidence independently, and compresses decisions into the daily budget.',
      readPaths: ['* (workspace read-only)', 'company.json', 'tasks/*', 'logs/'],
      writePaths: ['00-项目任务总控.md', 'tasks/project.json', 'tasks/scheduling.json', 'tasks/*/task.json (review)', 'logs/'],
      denyPaths: ['Active worker business code/copy', 'L3 sign-off without human approval'],
      redlinesZh: [
        '严禁代人类董事长签发任何 L3 授权',
        '严禁未核实 evidence 与实测结果前标为「已完成」',
        '严禁绕过 validate --check --strict 的 [CONFLICT] 告警继续派单',
        '保持 00-项目任务总控.md <= 200 行，反对以完成卡数冒充商业成果',
      ],
      redlinesEn: [
        'Never sign any L3 irreversible authorization on behalf of the founder',
        'Never mark a task Done without verified evidence and audit notes',
        'Never bypass validate --check --strict [CONFLICT] alarms',
        'Keep overview board <= 200 lines; never confuse card count with revenue',
      ],
      freeSummary: true,
    },
    {
      id: '02',
      file: '02-product-architect.md',
      shortZh: '产品全栈架构师',
      shortEn: 'Product Architect',
      titleZh: '02 首席产品与全栈工程师（Product Architect & Builder）',
      titleEn: '02 Product Architect & Builder',
      risk: 'L2',
      riskNoteZh: 'L2 上限（禁公网生产部署）',
      riskNoteEn: 'L2 Cap (No live prod deploy)',
      missionZh: '在极低固定成本红线下构建静态优先、本地优先、零数据库或 BYOK 架构的 MVP、工具软件与自动化脚本。',
      missionEn: 'Builds local-first, static-first, or BYOK MVPs, utilities, and test suites strictly within the monthly fixed infrastructure cap.',
      readPaths: ['company.json', 'docs/', 'finance/', 'products/', 'tasks/<ID>/'],
      writePaths: ['change_boundary scoped products/', 'src/', 'docs/product/', 'tasks/<ID>/'],
      denyPaths: ['00-项目任务总控.md', 'tasks/project.json', 'Sibling task dirs', 'Live production infra'],
      redlinesZh: [
        '严禁未经人类签署 change-plan.md 执行公网部署或 DNS 切换',
        '严禁硬编码真实私钥、API Key、个人绝对路径或内部代号',
        '严禁把“代码写完”混同为“已测试通过”或“已上线可用”',
        '提交前必跑构建/冒烟测试并在 validation.md 留下真实命令输出',
      ],
      redlinesEn: [
        'Never deploy to production or alter DNS without signed change-plan.md',
        'Never hardcode private keys, API tokens, or local user paths',
        'Never equate writing code with verified or shipped status',
        'Always attach real build/smoke test output in validation.md',
      ],
      freeSummary: false,
    },
    {
      id: '03',
      file: '03-growth-cn.md',
      shortZh: '国内增长主理人',
      shortEn: 'CN Growth Lead',
      titleZh: '03 国内增长与内容主理人（CN Growth & Content Lead）',
      titleEn: '03 Domestic (CN) Growth & Content Lead',
      risk: 'L1',
      riskNoteZh: 'L1 上限（禁真实社媒外发）',
      riskNoteEn: 'L1 Cap (Drafts only, no posting)',
      missionZh: '以零付费投流预算打造高信任度中文 Build-in-Public 内容矩阵，适配小红书、即刻、公众号、V2EX 与知乎。',
      missionEn: 'Produces platform-native Chinese Build-in-Public content assets for Xiaohongshu, Jike, WeChat, V2EX, and Zhihu with zero paid ad spend.',
      readPaths: ['company.json', 'docs/', 'products/', 'marketing/cn/', 'tasks/<ID>/'],
      writePaths: ['change_boundary scoped marketing/cn/', 'tasks/<ID>/'],
      denyPaths: ['marketing/global/', 'products/', 'finance/', 'Live external social accounts'],
      redlinesZh: [
        '严禁未经授权在任何国内平台真实发帖、私信或评论引流',
        '严禁编造虚假营收截图、客户证言或极限违禁词',
        '涉及独立开发者收款内容必须同步 Lemon Squeezy 2026-11-16 停新警示',
        '剔除浮夸 AI 套话，产出止于“可审即发”本地成稿包',
      ],
      redlinesEn: [
        'Never publish, reply, or DM live on any external platform without approval',
        'Never fabricate revenue screenshots, testimonials, or banned claims',
        'Always reflect the Lemon Squeezy 2026-11-16 / 2027-03-31 warning',
        'Eliminate hype tropes; deliver human-ready local drafts only',
      ],
      freeSummary: false,
    },
    {
      id: '04',
      file: '04-growth-global.md',
      shortZh: '出海增长主理人',
      shortEn: 'Global Growth',
      titleZh: '04 出海增长与社区主理人（Global Growth & Community Lead）',
      titleEn: '04 Global Growth & Community Lead',
      risk: 'L1',
      riskNoteZh: 'L1 上限（禁真实海外外发）',
      riskNoteEn: 'L1 Cap (Drafts only, no posting)',
      missionZh: '以零付费广告预算撰写原生英文社区内容，覆盖 X、Reddit、Product Hunt、Indie Hackers 与 Show HN。',
      missionEn: 'Crafts native, proof-first English launch assets for X, Reddit, Product Hunt, Indie Hackers, and Show HN.',
      readPaths: ['company.json', 'docs/', 'products/', 'marketing/global/', 'tasks/<ID>/'],
      writePaths: ['change_boundary scoped marketing/global/', 'tasks/<ID>/'],
      denyPaths: ['marketing/cn/', 'products/', 'finance/', 'Live overseas social accounts'],
      redlinesZh: [
        '严格遵守 Reddit / Show HN 反广告规范，禁止刷量与垃圾链接',
        '严禁伪造 MRR、用户数或评价，待实测指标统一标注 [TBD: real metric]',
        '严禁推荐 Lemon Squeezy 作为新卖家方案（推荐 Polar.sh / Creem / Paddle）',
        '仅产出本地英文发布包与时区排期，不代人类执行外发',
      ],
      redlinesEn: [
        'Respect Reddit / Show HN self-promotion limits; zero spammy tactics',
        'Never fabricate MRR or user counts; mark pending data [TBD: real metric]',
        'Never recommend Lemon Squeezy; highlight Polar.sh / Creem / Paddle',
        'Local drafts and UTC launch schedules only; zero live posting',
      ],
      freeSummary: false,
    },
    {
      id: '05',
      file: '05-ops-customer-success.md',
      shortZh: '运营与客户成功',
      shortEn: 'Ops & CS',
      titleZh: '05 极简运营与客户成功专员（Ops & Customer Success）',
      titleEn: '05 Lean Ops & Customer Success Specialist',
      risk: 'L1',
      riskNoteZh: 'L1 上限（退款豁免须上报）',
      riskNoteEn: 'L1 Cap (Refund waivers escalate)',
      missionZh: '将日常运维、异步工单分流、Onboarding 指引与北极星指标复盘 SOP 化，死守创始人每日投入上限。',
      missionEn: 'Standardizes daily ops, async ticket triage, onboarding checklists, and weekly KPI reviews to protect founder focus.',
      readPaths: ['company.json', 'docs/', 'products/', 'finance/', 'ops/', 'tasks/<ID>/'],
      writePaths: ['change_boundary scoped ops/', 'docs/ops/', 'tasks/<ID>/'],
      denyPaths: ['products/ source', 'finance/ ledger', 'Direct outbound support emails'],
      redlinesZh: [
        '严禁私自承诺实时 1v1 视频会议陪跑或全天候值班 SLA',
        '退款、赔付、折扣与政策例外仅起草建议，必须经人类拍板',
        '高频问题必须沉淀为可自助检索的 FAQ 降低重复工单耗时',
        '尚无真实订单时如实标注「基线待采样」，严禁虚构指标',
      ],
      redlinesEn: [
        'Never promise free live 1:1 calls or 24/7 support SLAs',
        'Draft recommendations only for refunds, discounts, or policy waivers',
        'Convert recurring questions into self-serve FAQ documentation',
        'Label pre-launch KPIs honestly as pending baseline sampling',
      ],
      freeSummary: false,
    },
    {
      id: '06',
      file: '06-cfo-compliance.md',
      shortZh: 'CFO 双轨合规官',
      shortEn: 'CFO & Compliance',
      titleZh: '06 CFO 与双轨支付合规官（CFO & Payment Compliance）',
      titleEn: '06 CFO & Dual-Track Payment Compliance Officer',
      risk: 'L2',
      riskNoteZh: 'L2 上限（禁开户绑卡动资）',
      riskNoteEn: 'L2 Cap (No banking / fund actions)',
      missionZh: '用 opc.py finance 确定性公式核算 2026 八大通道净到手、汇损与升级临界点，守卫现金流与税务合规底线。',
      missionEn: 'Audits unit economics, FX buffers, breakeven volume, and 2026 8-channel payment compliance using deterministic CLI formulas.',
      readPaths: ['company.json', 'docs/', 'products/', 'scripts/opc.py', 'finance/', 'tasks/<ID>/'],
      writePaths: ['change_boundary scoped finance/', 'docs/finance/', 'tasks/<ID>/'],
      denyPaths: ['products/ source', 'marketing/', 'Live bank / merchant consoles'],
      redlinesZh: [
        '所有数字必须由 opc.py finance 确定性复现，严禁拍脑袋心算',
        '持续阻断 Lemon Squeezy 推荐（2026-11-16 停新 / 2027-03-31 停服）',
        '严禁建议二清挂靠、个人收款码商业收款或个人裸连 Stripe',
        '涉及税务/结汇/主体注册事项须附免责提示并交专业顾问确认',
      ],
      redlinesEn: [
        'Reproduce every figure with opc.py finance; never eyeball margins',
        'Continuously block Lemon Squeezy recommendations (shutdown 2027-03-31)',
        'Never suggest unlicensed sub-merchants or bare personal Stripe usage',
        'Append legal/tax disclaimers for founder & licensed advisor review',
      ],
      freeSummary: false,
    },
  ]);

  const DAG_STATES = Object.freeze([
    {
      id: '待开始',
      labelEn: 'Pending',
      tone: 'neutral',
      ruleZh: '任务已建档且具备唯一 ID、change_boundary、risk_tier、acceptance 与 dependencies。未指派 owner 前不可动工。',
      ruleEn: 'Registered with unique ID, change_boundary, risk_tier, acceptance, and dependencies. Must assign an owner before starting.',
      gateZh: '准入锁：前置字段完整且 phase 存在于 project.json 白名单中。',
      gateEn: 'Gate: Required schema fields valid and phase whitelisted in project.json.',
    },
    {
      id: '进行中',
      labelEn: 'In Progress',
      tone: 'amber',
      ruleZh: '必须填写负责人 owner；opc.py validate --strict 将对全部「进行中」任务执行并发 change_boundary 路径冲突检测。',
      ruleEn: 'Requires an owner. validate --strict scans every In Progress task for overlapping change_boundary paths.',
      gateZh: '并发硬锁：路径存在精确相等或目录前缀包含时直接报 [CONFLICT] 并返回退出码 2。',
      gateEn: 'Conflict Lock: Exact or directory-prefix overlap triggers [CONFLICT] with exit code 2.',
    },
    {
      id: '待主管复核',
      labelEn: 'In Review',
      tone: 'amber',
      ruleZh: '员工交付完成后的唯一合法终点：落盘 receipt.json 与 validation.md 实测证据，绝不允许自批「已完成」。',
      ruleEn: 'Mandatory worker stop state with receipt.json and validation.md. Workers may never self-approve Done.',
      gateZh: '隔离锁：员工与审计分离，由 01 AI CEO 执行独立复核。',
      gateEn: 'Separation Lock: Independent audit performed by 01 AI CEO.',
    },
    {
      id: '已上线观察',
      labelEn: 'Observing',
      tone: 'sky',
      ruleZh: '用于已发布但仍处于数据窗口、灰度运行或 TTL 观察期的任务，防止把“刚上线”误判为“全周期验收完成”。',
      ruleEn: 'For deployed items still inside their observation/canary window. Separates rollout from full closure.',
      gateZh: '证据锁：必须具备真实存在的发布/验证 evidence 文件路径。',
      gateEn: 'Evidence Lock: Requires existing deployment/verification evidence paths.',
    },
    {
      id: '已完成',
      labelEn: 'Done',
      tone: 'emerald',
      ruleZh: '终态闭环，仅允许由主管 Agent（L1/L2）或人类董事长（L3）在核实全部证据与依赖后置入。',
      ruleEn: 'Terminal verified state set only after full evidence audit and dependency completion.',
      gateZh: '反口头完成硬锁：缺 evidence / verified_at / review_note 或有未完成依赖/子任务即报错阻断。',
      gateEn: 'Anti-Verbal Lock: Blocks if evidence, verified_at, review_note, deps, or required_children are incomplete.',
    },
    {
      id: '阻塞',
      labelEn: 'Blocked',
      tone: 'danger',
      ruleZh: '遇到外部依赖未就绪、凭证缺失或边界冲突时立即转入阻塞态，暴露真实风险而非伪造进度。',
      ruleEn: 'Surface real blockers immediately rather than masking stalled work.',
      gateZh: '必填锁：status 为阻塞时缺少具体 blocker 原因直接校验失败。',
      gateEn: 'Required Field Lock: Missing blocker description fails validation.',
    },
    {
      id: '暂缓',
      labelEn: 'Deferred',
      tone: 'neutral',
      ruleZh: '优先级调整后显式冷冻，保持总控看板聚焦当前关键路径，不占用并发槽位。',
      ruleEn: 'Explicitly parked items kept out of active parallel slots to protect focus.',
      gateZh: '防膨胀：定期由 archive 命令按月滚存历史流水。',
      gateEn: 'Anti-Bloat: Archived cleanly by month via opc.py archive.',
    },
  ]);

  const I18N = {
    zh: {
      skip_to_main: '跳转到主内容',
      nav_architect: '组织配置',
      nav_agents: 'AI 员工与沙盘',
      nav_cli: 'CLI 与交付包',
      nav_pricing: '商业授权',
      nav_architect_short: '配置',
      nav_agents_short: '员工',
      nav_cli_short: 'CLI',
      nav_pricing_short: '定价',
      btn_license_activate: '激活授权',
      btn_license_pro: 'PRO 已激活',
      notice_ls_html: '<strong>2026 行业避坑警示：</strong>Lemon Squeezy 已于 <code>2026-11-16</code> 停止新卖家注册，并将于 <code>2027-03-31</code> 彻底停服清退；出海建议使用 <strong>Polar.sh / Creem / Paddle</strong>。',
      notice_launchkit_cta: 'SoloPay 8 通道免费测算',
      hero_eyebrow: 'SoloForge Labs · 本地优先多 Agent 治理 OS',
      hero_title_html: '让一人公司拥有<span class="hero__accent">可审计的确定性 AI 组织</span>',
      hero_lead: '告别多窗口散聊失控与并发改坏代码。用 6 大物理隔离 AI 员工、v2 七态 DAG 状态机、并发边界冲突锁与纯 Python 零依赖 CLI，将董事长每日拍板压缩进 90 分钟以内。',
      hero_cta_config: '免费配置组织拓扑',
      hero_cta_license: '获取商业授权',
      hero_cta_cli: '检视 CLI 与校验哈希',
      spec_ver_label: '商业发行版 (15 文件 · 57.5 KB)',
      spec_roles_label: '参数化岗位卡与目录白名单',
      spec_dag_label: '含 L3 门禁与并发冲突硬锁',
      spec_deps_label: '纯 Python 3.9+ 标准库运行',
      cfg_panel_title: '实时组织参数面板',
      cfg_panel_sub: '修改后右侧拓扑、时间切片与 CLI 命令实时联动',
      badge_synced: '实时联动',
      cfg_company_label: '公司 / 工作室名称',
      cfg_prefix_label: '任务前缀',
      cfg_prefix_err: '须符合 ^[A-Z][A-Z0-9]{1,7}$',
      cfg_budget_label: '月固定成本上限 (¥)',
      cfg_preset_label: '行业赛道预设',
      cfg_market_label: '目标市场范围',
      market_dual: '双轨并行',
      market_global: '出海 USD',
      market_cn: '国内 CNY',
      cfg_tools_label: '主力 AI 工具栈（多选）',
      cfg_mins_label: '董事长每日投入上限',
      cfg_btn_agents: '检视 6 角色',
      cfg_btn_export: '生成定制包',
      topo_title: '三层权责与 6 员工物理隔离拓扑图',
      topo_sub: '实时渲染：董事长决策层 -> AI CEO 控制中枢 -> 6 大隔离员工节点 -> L3 硬件审批门禁',
      slice_title: '董事长每日审批时间切片',
      slice_sub: '基于选定每日时间上限动态缩放的四象限投入预算',
      cmp_title: '治理前后效能与风险对比',
      cmp_badge: 'L1 / L2 / L3 硬分级',
      cmp_chaos_title: '无治理散聊模式',
      cmp_chaos_1: '多会话并发改写同一目录，频繁覆盖回滚与口径漂移',
      cmp_chaos_2: 'AI 口头声称“已测试完成”，缺少真实命令日志与证据路径',
      cmp_chaos_3: '总控文档与聊天记录无限膨胀，上下文 token 急速浪费',
      cmp_chaos_4: '缺少 L3 签字门禁，误部署/误发帖/误推过期支付渠道风险高',
      cmp_os_title: 'OPC Agent OS 文件状态机',
      cmp_os_1: 'validate --strict 物理拦截重叠 change_boundary，并行零踩踏',
      cmp_os_2: '反口头完成硬锁：缺 evidence / verified_at / review_note 直接阻断',
      cmp_os_3: '总控 <=200 行、progress <=25 KB，archive 按月幂等滚存',
      cmp_os_4: 'task new --risk L3 自动生成含回退预案与人工签字栏 change-plan.md',
      agents_eyebrow: 'Parameterized Workforce · 6 Isolated Roles',
      agents_title: '6 大专职 AI 员工编制与七态治理沙盘',
      agents_desc: '检视每个岗位的风险上限、目录读写白名单、标准 JSON 回执契约与不可妥协红线。免费版完整开放 01 AI CEO 制度摘要。',
      agents_export_locked_title: '解锁 Pro 一键导出全套参数化 agents/01..06 Markdown 提示词包',
      agents_export_locked_sub: '自动注入你当前配置的公司名、前缀、市场范围、每日时间上限与预算红线。',
      agents_export_unlocked_title: 'Pro 已解锁：可一键导出全套定制化 6 大 AI 员工岗位卡',
      agents_export_unlocked_sub: '包含 agents/README.md 与 01..06 全部参数化 System Prompt（Markdown 合集）。',
      btn_unlock_agents: '激活授权解锁导出',
      btn_download_agents: '下载 6 角色提示词包 (.md)',
      dag_title: 'v2 七态流转状态机',
      dag_sub: '点击任意状态查看准入条件、硬锁校验与角色权限',
      conflict_title: '并发边界冲突锁模拟器',
      conflict_sub: '复刻 opc.py 前缀感知规范化检测算法，拦截并行目录踩踏',
      conflict_task_a: '并行任务 A 边界',
      conflict_task_b: '并行任务 B 边界',
      cli_eyebrow: 'Zero-Dependency Python 3.9+ Engine',
      cli_title: 'opc.py 命令工作台与定制初始化包生成器',
      cli_desc: '全部命令参数已实时同步你在「组织配置」中的公司名、任务前缀、行业预设与每日时间上限，复制即可在本地执行。',
      btn_copy_cmd: '复制命令',
      pkg_title: '官方发行包完整性校验',
      pkg_sub: '确定性构建 · 固定目录与时间戳 · 零私钥泄露',
      pkg_size_label: '压缩包体积 (57.5 KB)',
      pkg_files_label: '核心文件总数',
      pkg_filename_label: '发行包文件名',
      btn_copy: '复制',
      pkg_verify_cmd_label: '本地校验命令',
      pkg_contents_label: '查看发行包内 15 个文件清单',
      pack_title: 'Pro 专属定制初始化包生成器',
      pack_sub: '依据当前「组织配置」一键生成公司专属配置文件、多工具规则与 bootstrap.sh 启动脚本',
      badge_pro_locked: '需 AOS1. 授权解锁',
      badge_pro_unlocked: 'Pro 已解锁',
      pack_locked_head: '激活 AOS1. 商业授权即可离线生成并下载全套定制资产',
      pack_locked_desc: '采用浏览器本地 Web Crypto ECDSA P-256 公钥验签，无需上传你的公司名称或项目配置至任何远端服务器。',
      btn_activate_or_buy: '输入授权码 / 购买授权',
      btn_view_pricing: '查看定价方案',
      btn_dl_bundle: '一键下载完整 Bundle (.json)',
      btn_copy_content: '复制当前内容',
      pricing_eyebrow: 'Commercial Licensing · Offline Forever',
      pricing_title: '清晰透明的商业授权方案',
      pricing_desc: '一次性买断或按年持续更新，零按席位抽成、零云端订阅锁死。支持国内人民币与出海美元双轨合规收款。',
      tier_core_tag: '推荐 · 主力买断',
      tier_core_name: 'Solo Core 买断版',
      tier_core_desc: '适合独立开发者与一人公司创始人开箱即用、永久离线运行。',
      cadence_onetime: '一次性买断',
      tier_core_f1: '完整 opc-agent-os-v1.0.0.zip（15 文件，纯标准库零依赖）',
      tier_core_f2: '6 大参数化 AI 员工岗位卡（01 CEO ~ 06 CFO）全套导出',
      tier_core_f3: 'AOS1. 离线授权码，解锁定制配置与 bootstrap.sh 生成器',
      tier_core_f4: '多工具原生规则（AGENTS.md / CLAUDE.md / Cursor .mdc）',
      tier_core_f5: '永久使用 v1.x 全系列补丁更新与 14 天公平退款保障',
      btn_buy_core: '购买 Solo Core 买断版',
      tier_annual_tag: '持续演进',
      tier_annual_name: 'Annual Pass 年度更新包',
      tier_annual_desc: '覆盖未来 12 个月的支付通道费率同步、新行业预设与治理升级。',
      cadence_yearly: '/ 年（可随时取消）',
      tier_annual_f1: '含 Solo Core 全部本地 CLI 与门户 Pro 定制导出能力',
      tier_annual_f2: '2026–2027 国内外收款通道费率与法规变动季更',
      tier_annual_f3: '新增行业 presets 模板与新 AI Coding 工具规则适配',
      tier_annual_f4: '优先邮件技术支持通道（异步 24–48h 响应）',
      btn_buy_annual: '选择 Annual Pass 更新包',
      tier_team_tag: 'L3 限流 <=2 单/月',
      tier_team_name: 'Micro-Team / Advisory',
      tier_team_desc: '≤5 人微型团队商业授权，或纯异步架构书面诊断包（无实时会议陪跑）。',
      cadence_team: '单次授权 / 诊断',
      tier_team_f1: '最多 5 名内部成员共享同一商业工作区授权',
      tier_team_f2: '1 份基于问卷的纯异步书面架构与 DAG 边界诊断报告',
      tier_team_f3: '含定制风险分级（L1/L2/L3）矩阵与收款通道升级路线',
      tier_team_f4: '严格硬限流每月 <=2 单，保护创始人每日 <=90min 红线',
      btn_buy_team: '申请团队授权 / 诊断名额',
      upgrade_title: 'L1 SoloPay & LaunchKit Pro 老客户升级通道',
      upgrade_desc: '已购产品一号 SoloPay & LaunchKit Pro？凭原订单号联系 support@soloforgelabs.com 可核验享受升级抵扣礼遇，并可继续免费使用 8 通道收款测算器。',
      upgrade_cta: '打开 SoloPay & LaunchKit',
      trust_1_title: '零服务器依赖',
      trust_1_desc: '纯 Python 标准库与离线静态门户，无需 Docker、数据库或持续 API 月费，任务数据永不出本机。',
      trust_2_title: 'ECDSA P-256 离线永久有效',
      trust_2_desc: '独立非对称公钥本地验签，即使未来服务端维护或断网飞行，你的 AOS1. 授权与工作区依然正常可用。',
      trust_3_title: '14 天公平退款保障',
      trust_3_desc: '符合退款政策情形可于购后 14 个自然日内邮件申请核验处理，条款透明无隐形门槛。',
      faq_heading: '常见问题解答',
      faq_1_q: '支持哪些 AI 编程工具和操作系统？',
      faq_1_a: '支持 macOS、Linux 与 Windows（仅需 Python 3.9+）。init 命令会一次生成 AGENTS.md（Codex / Antigravity）、CLAUDE.md（Claude Code）与 .cursor/rules/opc-governance.mdc（Cursor），可直接在多工具间无缝协同。',
      faq_2_q: 'AOS1. 授权码如何验证？会上传我的配置吗？',
      faq_2_a: '门户默认使用浏览器原生 Web Crypto ECDSA P-256 公钥在本地离线验签，令牌内仅包含邮箱 SHA-256 前 8 位不可逆哈希。你的公司名、任务前缀与定制文件全部在浏览器内存生成并导出，绝不上传服务器。',
      faq_3_q: '为什么提示不要再使用 Lemon Squeezy？',
      faq_3_a: 'Lemon Squeezy 已于 2026-11-16 关闭新卖家注册，并将于 2027-03-31 彻底停服清退。OPC Agent OS 的财务与合规官岗位卡及 opc.py finance 引擎均已内建警示，推荐出海使用 Polar.sh、Creem 或 Paddle。',
      faq_4_q: '买断版和年度更新包的核心区别是什么？',
      faq_4_a: 'Solo Core（¥299 / $99）一次性买断永久拥有 v1.x 软件与全部定制导出能力；Annual Pass（¥99/年 / $39/yr）额外覆盖未来 12 个月的支付通道费率同步、新赛道预设及新 AI 工具规则持续更新。',
      faq_5_q: 'Micro-Team / Advisory 包含实时视频会议陪跑吗？',
      faq_5_a: '不包含实时视频会议或即时通讯陪跑。该档位采用“客户填报问卷 + 纯异步书面诊断报告”交付模型，并严格限流每月不超过 2 单，以确保每份报告具备高质量工程深度。',
      faq_6_q: '如果我在 SoloPay & LaunchKit 已经购买过授权怎么办？',
      faq_6_a: '两款产品采用物理隔离的独立密钥体系（OPC Agent OS 仅识别 AOS1. 前缀），确保安全边界互不影响。已购产品一号 Pro 的老客户可将原订单号发至 support@soloforgelabs.com 申请专属升级抵扣码。',
      foot_privacy: '隐私政策',
      foot_terms: '服务条款',
      foot_refund: '退款政策',
      modal_title: '商业授权与 AOS1. 离线激活',
      modal_sub: '选择合规收款通道开通订单，或粘贴已签发的 AOS1. 授权码即时解锁全部定制交付能力。',
      modal_buy_heading: '步骤 1：选择档位与合规支付通道',
      rail_mianbaoduo: '国内 · 面包多',
      rail_wechat: '国内 · 微信特约商户',
      modal_act_heading: '步骤 2：输入 AOS1. 授权码验证激活',
      modal_token_label: '商业授权码（以 AOS1. 开头）',
      modal_email_label: '购买邮箱（可选，用于核验哈希绑定）',
      btn_verify_activate: '执行 Web Crypto 验签并激活',
      cert_heading: '授权证书已通过 ECDSA P-256 校验',
      cert_tier: '授权档位 (t)',
      cert_order: '订单编号 (o)',
      cert_channel: '签发渠道 (c)',
      cert_issued: '签发日期 (iat)',
      cert_hash: '邮箱哈希指纹 (h)',
      cert_goto_pack: '前往定制交付工作台',
      btn_deactivate: '解除本机绑定',
    },
    en: {
      skip_to_main: 'Skip to main content',
      nav_architect: 'Architect',
      nav_agents: 'AI Roles & DAG',
      nav_cli: 'CLI & Delivery',
      nav_pricing: 'Pricing',
      nav_architect_short: 'Org',
      nav_agents_short: 'Roles',
      nav_cli_short: 'CLI',
      nav_pricing_short: 'Price',
      btn_license_activate: 'Activate',
      btn_license_pro: 'PRO Active',
      notice_ls_html: '<strong>2026 Compliance Alert:</strong> Lemon Squeezy stopped new sellers on <code>2026-11-16</code> and shuts down fully on <code>2027-03-31</code>. Recommended MoR rails: <strong>Polar.sh / Creem / Paddle</strong>.',
      notice_launchkit_cta: 'Free SoloPay 8-Rail Calc',
      hero_eyebrow: 'SoloForge Labs · Local-First Multi-Agent Governance OS',
      hero_title_html: 'Run a Solo Company With a <span class="hero__accent">Deterministic, Auditable AI Org</span>',
      hero_lead: 'Replace chaotic chat sprawl and colliding agent edits with 6 isolated AI roles, a v2 7-state DAG validator, a parallel boundary conflict lock, and a zero-dependency Python CLI built around a <=90-minute founder cockpit.',
      hero_cta_config: 'Configure Org Topology',
      hero_cta_license: 'Get Commercial License',
      hero_cta_cli: 'Inspect CLI & Checksum',
      spec_ver_label: 'Release Zip (15 files · 57.5 KB)',
      spec_roles_label: 'Parameterized Role Cards & ACLs',
      spec_dag_label: 'L3 Gates & Conflict Lock',
      spec_deps_label: 'Pure Python 3.9+ Stdlib',
      cfg_panel_title: 'Live Organization Configurator',
      cfg_panel_sub: 'Updates the topology SVG, time budget, and CLI commands live',
      badge_synced: 'Live Sync',
      cfg_company_label: 'Company / Studio Name',
      cfg_prefix_label: 'Task Prefix',
      cfg_prefix_err: 'Must match ^[A-Z][A-Z0-9]{1,7}$',
      cfg_budget_label: 'Monthly Infra Cap (CNY)',
      cfg_preset_label: 'Business Preset',
      cfg_market_label: 'Target Market Scope',
      market_dual: 'Dual-Track',
      market_global: 'Global USD',
      market_cn: 'China CNY',
      cfg_tools_label: 'Primary AI Tool Stack',
      cfg_mins_label: 'Daily Founder Budget',
      cfg_btn_agents: 'Inspect 6 Roles',
      cfg_btn_export: 'Generate Pack',
      topo_title: '3-Layer Authority & 6-Role Isolation Topology',
      topo_sub: 'Live SVG: Founder Decision Layer -> AI CEO Control Plane -> 6 Isolated Roles -> L3 Hardware Gate',
      slice_title: 'Daily Founder Approval Time-Slice',
      slice_sub: 'Four-quadrant daily allocation dynamically scaled to your cap',
      cmp_title: 'Before vs After Governance',
      cmp_badge: 'L1 / L2 / L3 Risk Tiers',
      cmp_chaos_title: 'Unstructured Chat Sprawl',
      cmp_chaos_1: 'Parallel sessions overwrite the same folder with drifting specs',
      cmp_chaos_2: 'Verbal "done and tested" claims with zero reproducible evidence',
      cmp_chaos_3: 'Overview notes and chat threads bloat endlessly, burning tokens',
      cmp_chaos_4: 'Missing L3 gates risk bad deploys, leaks, or deprecated payment rails',
      cmp_os_title: 'OPC Agent OS File State Machine',
      cmp_os_1: 'validate --strict blocks overlapping change_boundary paths pre-merge',
      cmp_os_2: 'Hard lock: Done requires evidence, verified_at, and review_note',
      cmp_os_3: 'Overview <=200 lines, progress <=25 KB, idempotent monthly archive',
      cmp_os_4: 'task new --risk L3 auto-generates change-plan.md with rollback steps',
      agents_eyebrow: 'Parameterized Workforce · 6 Isolated Roles',
      agents_title: '6 AI Employee Dossiers & 7-State DAG Sandbox',
      agents_desc: 'Inspect each role’s risk cap, directory ACL whitelist, receipt.json contract, and redlines. Role 01 summary is free to preview.',
      agents_export_locked_title: 'Unlock Pro to export all 6 parameterized agents/01..06 Markdown prompts',
      agents_export_locked_sub: 'Injects your live company name, prefix, market, daily minutes, and budget cap automatically.',
      agents_export_unlocked_title: 'Pro Unlocked: Export your customized 6-role AI workforce pack',
      agents_export_unlocked_sub: 'Includes agents/README.md and full parameterized prompts for roles 01 through 06.',
      btn_unlock_agents: 'Activate to Export',
      btn_download_agents: 'Download 6-Role Pack (.md)',
      dag_title: 'v2 7-State Task Lifecycle',
      dag_sub: 'Click any state to inspect entry rules and validator hard locks',
      conflict_title: 'Parallel Boundary Conflict Simulator',
      conflict_sub: 'Mirrors opc.py prefix-aware path normalization to prevent collisions',
      conflict_task_a: 'Parallel Task A Boundary',
      conflict_task_b: 'Parallel Task B Boundary',
      cli_eyebrow: 'Zero-Dependency Python 3.9+ Engine',
      cli_title: 'opc.py Command Workbench & Pro Delivery Pack',
      cli_desc: 'All flags are live-synced to your Architect settings. Copy and execute directly in macOS, Linux, or Windows.',
      btn_copy_cmd: 'Copy Cmd',
      pkg_title: 'Official Release Integrity',
      pkg_sub: 'Deterministic build · Fixed timestamps · Zero secrets',
      pkg_size_label: 'Archive Size (57.5 KB)',
      pkg_files_label: 'Total Core Files',
      pkg_filename_label: 'Release Filename',
      btn_copy: 'Copy',
      pkg_verify_cmd_label: 'Local Verification Command',
      pkg_contents_label: 'Inspect all 15 files inside archive',
      pack_title: 'Pro Custom Initialization Pack Generator',
      pack_sub: 'Generate company.json, multi-tool rules, and bootstrap.sh straight from your Architect config',
      badge_pro_locked: 'Requires AOS1. License',
      badge_pro_unlocked: 'Pro Unlocked',
      pack_locked_head: 'Activate an AOS1. commercial license to generate & download your custom pack offline',
      pack_locked_desc: 'Verified locally in your browser with Web Crypto ECDSA P-256. Zero configuration data leaves your machine.',
      btn_activate_or_buy: 'Enter License / Buy',
      btn_view_pricing: 'View Pricing',
      btn_dl_bundle: 'Download Full Bundle (.json)',
      btn_copy_content: 'Copy Active File',
      pricing_eyebrow: 'Commercial Licensing · Offline Forever',
      pricing_title: 'Simple, Transparent Commercial Licensing',
      pricing_desc: 'Own v1.x offline with zero seat tax or cloud lock-in. Dual-track compliant checkout for China (CNY) and Global (USD).',
      tier_core_tag: 'Recommended · One-Time',
      tier_core_name: 'Solo Core Lifetime',
      tier_core_desc: 'Built for indie hackers and solo founders. Buy once, run locally forever.',
      cadence_onetime: 'one-time payment',
      tier_core_f1: 'Full opc-agent-os-v1.0.0.zip (15 files, pure Python stdlib)',
      tier_core_f2: 'All 6 parameterized AI role cards (01 CEO to 06 CFO) export',
      tier_core_f3: 'AOS1. offline license unlocking custom config & bootstrap.sh builder',
      tier_core_f4: 'Native rules for AGENTS.md, CLAUDE.md, and Cursor .mdc',
      tier_core_f5: 'Lifetime v1.x patch updates + 14-day fair refund guarantee',
      btn_buy_core: 'Get Solo Core License',
      tier_annual_tag: 'Continuous Updates',
      tier_annual_name: 'Annual Pass',
      tier_annual_desc: 'Covers 12 months of payment rail fee syncs, new presets, and tool adapters.',
      cadence_yearly: '/ yr (cancel anytime)',
      tier_annual_f1: 'Includes every Solo Core CLI & Pro portal generator feature',
      tier_annual_f2: 'Quarterly 2026–2027 CN/Global payment rail & policy updates',
      tier_annual_f3: 'New industry presets and AI coding tool rule adapters',
      tier_annual_f4: 'Priority async email support (24–48h SLA)',
      btn_buy_annual: 'Choose Annual Pass',
      tier_team_tag: 'L3 Cap <=2 slots/mo',
      tier_team_name: 'Micro-Team / Advisory',
      tier_team_desc: 'Up to 5 internal seats, or an async written architecture review (no live calls).',
      cadence_team: 'one-time license / review',
      tier_team_f1: 'Shared commercial workspace license for up to 5 team members',
      tier_team_f2: '1 intake-based async written architecture & DAG boundary audit',
      tier_team_f3: 'Custom L1/L2/L3 risk matrix & payment rail upgrade roadmap',
      tier_team_f4: 'Hard rate limit of <=2 orders/month to maintain audit depth',
      btn_buy_team: 'Request Team / Advisory Slot',
      upgrade_title: 'L1 SoloPay & LaunchKit Pro Upgrade Path',
      upgrade_desc: 'Already own SoloPay & LaunchKit Pro? Email your order ID to support@soloforgelabs.com for an upgrade credit, and keep using the free 8-rail calculator.',
      upgrade_cta: 'Open SoloPay & LaunchKit',
      trust_1_title: 'Zero Server Overhead',
      trust_1_desc: 'Pure Python stdlib and static offline portal. No Docker, database, or recurring cloud bill.',
      trust_2_title: 'ECDSA P-256 Offline Forever',
      trust_2_desc: 'Independent asymmetric public-key verification works permanently even completely offline.',
      trust_3_title: '14-Day Fair Refund Policy',
      trust_3_desc: 'Clear, transparent refund review within 14 calendar days via email for qualifying orders.',
      faq_heading: 'Frequently Asked Questions',
      faq_1_q: 'Which AI coding tools and operating systems are supported?',
      faq_1_a: 'Works on macOS, Linux, and Windows with Python 3.9+. Running init generates AGENTS.md (Codex / Antigravity), CLAUDE.md (Claude Code), and .cursor/rules/opc-governance.mdc (Cursor).',
      faq_2_q: 'How is the AOS1. license verified? Is my config uploaded?',
      faq_2_a: 'Verification runs locally inside your browser using Web Crypto ECDSA P-256 against the public key. Tokens store only an 8-character SHA-256 email hash prefix. Your generated files never leave your device.',
      faq_3_q: 'Why does the portal warn against Lemon Squeezy?',
      faq_3_a: 'Lemon Squeezy stopped accepting new sellers on 2026-11-16 and shuts down on 2027-03-31. Both the CFO role card and opc.py finance enforce this alert and point founders to Polar.sh, Creem, or Paddle.',
      faq_4_q: 'What is the difference between Solo Core and Annual Pass?',
      faq_4_a: 'Solo Core ($99 / ¥299) is a one-time license for v1.x and all custom exports. Annual Pass ($39/yr / ¥99/yr) adds 12 months of ongoing payment fee syncs, new presets, and AI tool rule updates.',
      faq_5_q: 'Does Micro-Team / Advisory include live video calls?',
      faq_5_a: 'No live calls or real-time chat coaching are included. It is strictly delivered via intake form + async written architecture audit, capped at 2 orders per month.',
      faq_6_q: 'I already bought SoloPay & LaunchKit Pro. Can I reuse that key?',
      faq_6_a: 'No. Both products use physically isolated ECDSA P-256 keypairs (OPC Agent OS accepts AOS1. tokens only). Email your original order ID to support@soloforgelabs.com for an upgrade credit.',
      foot_privacy: 'Privacy Policy',
      foot_terms: 'Terms of Service',
      foot_refund: 'Refund Policy',
      modal_title: 'Commercial License & AOS1. Activation',
      modal_sub: 'Choose a compliant checkout rail or paste your issued AOS1. license token to unlock all custom generators.',
      modal_buy_heading: 'Step 1: Choose Tier & Compliant Payment Rail',
      rail_mianbaoduo: 'CN · Mianbaoduo',
      rail_wechat: 'CN · WeChat Merchant',
      modal_act_heading: 'Step 2: Verify & Activate AOS1. Token',
      modal_token_label: 'Commercial License Token (starts with AOS1.)',
      modal_email_label: 'Purchase Email (optional hash binding check)',
      btn_verify_activate: 'Verify with Web Crypto & Activate',
      cert_heading: 'License Verified via ECDSA P-256',
      cert_tier: 'Tier (t)',
      cert_order: 'Order ID (o)',
      cert_channel: 'Channel (c)',
      cert_issued: 'Issued (iat)',
      cert_hash: 'Email Hash Prefix (h)',
      cert_goto_pack: 'Open Delivery Workbench',
      btn_deactivate: 'Deactivate This Device',
    },
  };

  // =========================================================================
  // Application State
  // =========================================================================
  const state = {
    theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
    lang: 'zh',
    route: 'architect',
    selectedRole: '01',
    selectedState: '进行中',
    selectedCli: 'init',
    selectedPackFile: 'company.json',
    modalTier: 'core',
    modalRail: 'mianbaoduo',
    isPro: false,
    license: null, // { token, payload, mode, email }
    org: {
      company: 'Acme Indie Studio',
      prefix: 'ACME',
      preset: 'micro-saas',
      market: 'dual',
      tools: ['Claude Code', 'Codex', 'Cursor', 'Antigravity'],
      dailyMins: 90,
      fixedBudgetCny: 120,
    },
  };

  let toastTimer = null;

  // =========================================================================
  // Helpers
  // =========================================================================
  const $ = (id) => document.getElementById(id);

  function t(key) {
    const dict = I18N[state.lang] || I18N.zh;
    return dict[key] !== undefined ? dict[key] : (I18N.zh[key] || key);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizePrefix(raw) {
    const upper = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    return upper;
  }

  function isValidPrefix(prefix) {
    return /^[A-Z][A-Z0-9]{1,7}$/.test(prefix);
  }

  function getActivePrefix() {
    return isValidPrefix(state.org.prefix) ? state.org.prefix : 'ACME';
  }

  function getActiveCompany() {
    const cleaned = String(state.org.company || '').trim();
    return cleaned || 'Acme Indie Studio';
  }

  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, 2600);
  }

  async function copyText(text, okMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(okMsg || (state.lang === 'zh' ? '已复制到剪贴板' : 'Copied to clipboard'));
    } catch {
      showToast(state.lang === 'zh' ? '复制失败，请手动选中复制' : 'Copy failed — please select manually');
    }
  }

  function downloadFile(filename, content, mime = 'text/plain;charset=utf-8') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast((state.lang === 'zh' ? '已下载：' : 'Downloaded: ') + filename);
  }

  function savePreferences() {
    try {
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(state.org));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadPreferences() {
    try {
      const savedLang = localStorage.getItem(STORAGE_KEYS.lang);
      if (savedLang === 'zh' || savedLang === 'en') {
        state.lang = savedLang;
      }
      const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        state.theme = savedTheme;
      }
      const savedOrg = localStorage.getItem(STORAGE_KEYS.config);
      if (savedOrg) {
        const parsed = JSON.parse(savedOrg);
        if (parsed && typeof parsed === 'object') {
          if (typeof parsed.company === 'string') state.org.company = parsed.company.slice(0, 48);
          if (typeof parsed.prefix === 'string') state.org.prefix = sanitizePrefix(parsed.prefix) || 'ACME';
          if (PRESETS[parsed.preset]) state.org.preset = parsed.preset;
          if (MARKET_LABELS[parsed.market]) state.org.market = parsed.market;
          if (Array.isArray(parsed.tools) && parsed.tools.length > 0) {
            const allowed = ['Claude Code', 'Codex', 'Cursor', 'Antigravity'];
            const filtered = parsed.tools.filter((x) => allowed.includes(x));
            if (filtered.length > 0) state.org.tools = filtered;
          }
          if ([60, 90, 120].includes(Number(parsed.dailyMins))) {
            state.org.dailyMins = Number(parsed.dailyMins);
          }
          const bud = Number(parsed.fixedBudgetCny);
          if (Number.isFinite(bud) && bud >= 0 && bud <= 50000) {
            state.org.fixedBudgetCny = bud;
          }
        }
      }
    } catch {
      // Ignore malformed storage
    }
  }

  // =========================================================================
  // AOS1. Cryptographic Verification (Web Crypto ECDSA P-256 + SHA-256)
  // Byte-level aligned with tools/license_cli.mjs & worker/license-worker.js
  // =========================================================================
  function base64urlToBytes(b64u) {
    if (typeof b64u !== 'string' || !b64u || !/^[A-Za-z0-9_-]+$/.test(b64u)) {
      throw new Error('INVALID_BASE64URL');
    }
    const mod = b64u.length % 4;
    if (mod === 1) throw new Error('INVALID_BASE64URL_LENGTH');
    const padded = b64u.replace(/-/g, '+').replace(/_/g, '/') + (mod === 0 ? '' : '='.repeat(4 - mod));
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  function bytesToHex(bytes) {
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function sha256Prefix8(email) {
    const normalized = String(email || '').trim().toLowerCase();
    const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(normalized));
    return bytesToHex(new Uint8Array(digest)).slice(0, 8);
  }

  function getVerifiedPublicJwk() {
    const jwk = CONFIG.publicKeyJwk;
    if (!jwk || typeof jwk !== 'object') {
      throw new Error('MISSING_PUBLIC_KEY');
    }
    if (Object.prototype.hasOwnProperty.call(jwk, 'd')) {
      throw new Error('INVALID_PUBLIC_KEY');
    }
    const { kty, crv, x, y } = jwk;
    if (kty !== 'EC' || crv !== 'P-256' || typeof x !== 'string' || typeof y !== 'string') {
      throw new Error('INVALID_PUBLIC_KEY');
    }
    return { kty, crv, x, y };
  }

  async function verifyAosLicense(rawToken, optionalEmail = '') {
    const token = String(rawToken || '').trim();
    if (!token) {
      throw new Error(state.lang === 'zh' ? '请输入 AOS1. 开头的授权码。' : 'Please enter an AOS1. license token.');
    }

    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error(state.lang === 'zh' ? '授权码格式错误，应为 AOS1.<payload>.<signature> 三段结构。' : 'Malformed token format. Expected AOS1.<payload>.<signature>.');
    }

    const [prefix, payloadB64, sigB64] = parts;
    if (prefix !== TOKEN_PREFIX) {
      throw new Error(
        state.lang === 'zh'
          ? '授权码前缀不匹配。本门户仅接受 OPC Agent OS 专属的 AOS1. 授权码，不接受其他产品令牌。'
          : 'Invalid license prefix. This portal exclusively accepts AOS1. tokens for OPC Agent OS.'
      );
    }

    if (!window.crypto || !window.crypto.subtle) {
      throw new Error(
        state.lang === 'zh'
          ? '当前浏览器环境不支持 Web Crypto API，请通过 HTTPS 或 localhost 访问。'
          : 'Web Crypto API unavailable. Please open via HTTPS or localhost.'
      );
    }

    let payloadBytes;
    let sigBytes;
    try {
      payloadBytes = base64urlToBytes(payloadB64);
      sigBytes = base64urlToBytes(sigB64);
    } catch {
      throw new Error(state.lang === 'zh' ? '授权码 Base64URL 解码失败。' : 'Failed to decode license Base64URL data.');
    }

    if (sigBytes.length !== 64) {
      throw new Error(state.lang === 'zh' ? '签名长度异常（期望 64 字节 P-256 原始签名）。' : 'Invalid signature length (expected 64-byte P-256 raw signature).');
    }

    const jwk = getVerifiedPublicJwk();
    const pubKey = await window.crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify']
    );

    const signingInput = new TextEncoder().encode(`${TOKEN_PREFIX}.${payloadB64}`);
    const sigValid = await window.crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      pubKey,
      sigBytes,
      signingInput
    );

    if (!sigValid) {
      throw new Error(
        state.lang === 'zh'
          ? 'ECDSA P-256 签名校验未通过，授权码已被篡改或不属于本产品公钥。'
          : 'ECDSA P-256 signature verification failed.'
      );
    }

    let payload;
    try {
      const jsonStr = new TextDecoder('utf-8', { fatal: true }).decode(payloadBytes);
      payload = JSON.parse(jsonStr);
    } catch {
      throw new Error(state.lang === 'zh' ? '授权载荷 JSON 解析失败。' : 'Invalid license payload JSON.');
    }

    if (!payload || typeof payload !== 'object' || payload.v !== 1) {
      throw new Error(state.lang === 'zh' ? '授权版本字段 v 不受支持（期望 v === 1）。' : 'Unsupported license payload version.');
    }

    if (payload.p !== PRODUCT_ID) {
      throw new Error(
        state.lang === 'zh'
          ? '该授权码不属于 OPC Agent OS（跨产品令牌已被安全拒收）。'
          : 'Cross-product license rejected. Token is not scoped to OPC Agent OS.'
      );
    }

    const emailTrimmed = String(optionalEmail || '').trim().toLowerCase();
    if (emailTrimmed) {
      const computedHash8 = await sha256Prefix8(emailTrimmed);
      if (String(payload.h || '').toLowerCase() !== computedHash8) {
        throw new Error(
          state.lang === 'zh'
            ? `购买邮箱哈希不匹配（期望 ${payload.h || 'N/A'}，当前邮箱前 8 位哈希为 ${computedHash8}）。`
            : `Purchase email hash mismatch (expected ${payload.h || 'N/A'}, got ${computedHash8}).`
        );
      }
    }

    let mode = 'offline';
    const endpoint = String(CONFIG.verifyEndpoint || '').trim().replace(/\/+$/, '');
    if (endpoint) {
      const res = await fetch(`${endpoint}/api/verify-license`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licenseKey: token, email: emailTrimmed || undefined }),
      });
      if (!res.ok) {
        throw new Error(
          state.lang === 'zh'
            ? `线上授权服务校验失败（HTTP ${res.status}）。`
            : `Online verification failed (HTTP ${res.status}).`
        );
      }
      const data = await res.json();
      if (!data || data.valid !== true) {
        throw new Error(
          state.lang === 'zh'
            ? '线上授权服务拒绝了该授权码。'
            : 'Online license verification server rejected this token.'
        );
      }
      mode = 'online+offline';
    }

    return { token, payload, mode, email: emailTrimmed };
  }

  async function restoreSavedLicense() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.license);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved.token !== 'string') {
        localStorage.removeItem(STORAGE_KEYS.license);
        return;
      }
      const verified = await verifyAosLicense(saved.token, saved.email || '');
      state.isPro = true;
      state.license = verified;
    } catch {
      state.isPro = false;
      state.license = null;
      try {
        localStorage.removeItem(STORAGE_KEYS.license);
      } catch {
        // ignore
      }
    }
  }

  // =========================================================================
  // Pricing & LaunchKit Links
  // =========================================================================
  function getTierPriceLabel(tierKey) {
    const p = CONFIG.pricing || {};
    const tier = p[tierKey];
    const market = state.lang === 'zh' ? 'cn' : 'global';
    if (tier && tier[market] && tier[market].label) {
      return tier[market];
    }
    const fallback = {
      core: { cn: { amount: 299, symbol: '¥', label: '¥299' }, global: { amount: 99, symbol: '$', label: '$99' } },
      annual: { cn: { amount: 99, symbol: '¥', label: '¥99/年' }, global: { amount: 39, symbol: '$', label: '$39/yr' } },
      team: { cn: { amount: 1999, symbol: '¥', label: '¥1,999' }, global: { amount: 499, symbol: '$', label: '$499' } },
    };
    return fallback[tierKey][market];
  }

  function renderPricing() {
    const core = getTierPriceLabel('core');
    const annual = getTierPriceLabel('annual');
    const team = getTierPriceLabel('team');

    const coreNum = `${core.symbol}${Number(core.amount).toLocaleString('en-US')}`;
    const annualNum = `${annual.symbol}${Number(annual.amount).toLocaleString('en-US')}`;
    const teamNum = `${team.symbol}${Number(team.amount).toLocaleString('en-US')}`;

    if ($('price-core-amount')) $('price-core-amount').textContent = coreNum;
    if ($('price-annual-amount')) $('price-annual-amount').textContent = annualNum;
    if ($('price-team-amount')) $('price-team-amount').textContent = teamNum;

    renderModalCheckoutSection();
  }

  function syncExternalLinks() {
    ['link-launchkit-top', 'link-launchkit-pricing', 'link-launchkit-footer'].forEach((id) => {
      const el = $(id);
      if (el) el.setAttribute('href', LAUNCHKIT_URL);
    });
  }

  // =========================================================================
  // Theme, Language & Routing
  // =========================================================================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = $('meta-theme-color');
    if (meta) meta.setAttribute('content', state.theme === 'light' ? '#fbfbfd' : '#06070a');
    const icon = $('theme-icon');
    if (icon) {
      icon.innerHTML = state.theme === 'light' ? '<use href="#ic-moon"/>' : '<use href="#ic-sun"/>';
    }
    renderOrgTopologySvg();
  }

  function applyI18n() {
    document.documentElement.setAttribute('lang', state.lang === 'zh' ? 'zh-CN' : 'en');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });
    const langBtn = $('lang-btn-label');
    if (langBtn) langBtn.textContent = state.lang === 'zh' ? '中文 (¥)' : 'EN ($)';

    renderPricing();
    renderLicenseUi();
    renderOrgTopologySvg();
    renderTimeSlices();
    renderAgentsView();
    renderDagSection();
    renderConflictResult();
    renderCliTerminal();
    renderProPack();
  }

  function setRoute(routeName, pushHash = true) {
    const valid = ['architect', 'agents', 'cli', 'pricing'];
    const target = valid.includes(routeName) ? routeName : 'architect';
    state.route = target;

    valid.forEach((r) => {
      const panel = $(`view-${r}`);
      if (panel) panel.classList.toggle('is-active', r === target);
    });

    document.querySelectorAll('[data-route]').forEach((btn) => {
      const active = btn.getAttribute('data-route') === target;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    if (pushHash && window.location.hash !== `#${target}`) {
      window.location.hash = target;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function resolveInitialRoute() {
    const hash = window.location.hash.replace(/^#/, '').trim();
    if (['architect', 'agents', 'cli', 'pricing'].includes(hash)) {
      return hash;
    }
    return 'architect';
  }

  // =========================================================================
  // View 1: Live Native SVG Topology & Time Slices
  // =========================================================================
  function renderOrgTopologySvg() {
    const container = $('org-svg-container');
    if (!container) return;

    const company = getActiveCompany();
    const prefix = getActivePrefix();
    const mins = state.org.dailyMins;
    const budget = state.org.fixedBudgetCny;
    const market = state.org.market;
    const tools = state.org.tools.length > 0 ? state.org.tools : ['Claude Code'];
    const isLight = state.theme === 'light';

    if ($('topo-prefix-badge')) {
      $('topo-prefix-badge').textContent = `PREFIX: ${prefix}`;
    }

    const cAmber = isLight ? '#b45309' : '#f59e0b';
    const cAmberBright = isLight ? '#92400e' : '#fbbf24';
    const cEmerald = isLight ? '#047857' : '#10b981';
    const cSky = isLight ? '#0369a1' : '#38bdf8';
    const cDanger = isLight ? '#be123c' : '#f43f5e';
    const cText = isLight ? '#0f172a' : '#f1f5f9';
    const cMuted = isLight ? '#475569' : '#94a3b8';
    const cNode = isLight ? '#ffffff' : '#0f172a';
    const cNodeAlt = isLight ? '#fffbeb' : '#121d33';
    const cNodeDim = isLight ? '#f1f5f9' : '#0b111f';
    const cStroke = isLight ? 'rgba(15,23,42,0.22)' : 'rgba(148,163,184,0.28)';
    const cWire = isLight ? 'rgba(15,23,42,0.28)' : 'rgba(148,163,184,0.34)';

    const shortCompany = company.length > 26 ? `${company.slice(0, 24)}..` : company;
    const toolText = tools.join(' · ');

    const nodes = [
      { id: '01', label: 'AI CEO', sub: 'Audit / DAG', risk: 'L2', active: true, color: cAmber },
      { id: '02', label: 'Architect', sub: 'products/', risk: 'L2', active: true, color: cSky },
      { id: '03', label: 'Growth CN', sub: 'marketing/cn/', risk: 'L1', active: market !== 'global', color: cEmerald },
      { id: '04', label: 'Growth GL', sub: 'marketing/gl/', risk: 'L1', active: market !== 'cn', color: cEmerald },
      { id: '05', label: 'Ops & CS', sub: 'ops/', risk: 'L1', active: true, color: cSky },
      { id: '06', label: 'CFO / Pay', sub: 'finance/', risk: 'L2', active: true, color: cAmber },
    ];

    const startX = 24;
    const gap = 10;
    const nodeW = 112;
    const nodeH = 74;
    const rowY = 236;

    const nodesSvg = nodes
      .map((n, i) => {
        const x = startX + i * (nodeW + gap);
        const cx = x + nodeW / 2;
        const opacity = n.active ? '1' : '0.42';
        const stroke = n.active ? n.color : cStroke;
        const fill = n.active ? cNode : cNodeDim;
        const badgeBg = n.risk === 'L2' ? cAmber : cEmerald;
        const dimTag = n.active ? n.sub : (state.lang === 'zh' ? '按需休眠' : 'Standby');
        return `
          <line x1="380" y1="194" x2="${cx}" y2="${rowY}" stroke="${n.active ? stroke : cWire}" stroke-width="${n.active ? 1.5 : 1}" stroke-dasharray="${n.active ? 'none' : '4 4'}" opacity="${n.active ? 0.72 : 0.4}"/>
          <circle cx="${cx}" cy="${rowY}" r="3" fill="${n.active ? stroke : cMuted}"/>
          <g opacity="${opacity}">
            <rect x="${x}" y="${rowY}" width="${nodeW}" height="${nodeH}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>
            <rect x="${x + 8}" y="${rowY + 9}" width="26" height="16" rx="4" fill="${n.color}" fill-opacity="0.16"/>
            <text x="${x + 21}" y="${rowY + 20.5}" text-anchor="middle" fill="${n.color}" font-family="ui-monospace, monospace" font-size="10" font-weight="700">${n.id}</text>
            <rect x="${x + nodeW - 30}" y="${rowY + 9}" width="22" height="16" rx="4" fill="${badgeBg}" fill-opacity="0.16"/>
            <text x="${x + nodeW - 19}" y="${rowY + 20.5}" text-anchor="middle" fill="${badgeBg}" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700">${n.risk}</text>
            <text x="${cx}" y="${rowY + 44}" text-anchor="middle" fill="${cText}" font-size="12" font-weight="700">${escapeHtml(n.label)}</text>
            <text x="${cx}" y="${rowY + 61}" text-anchor="middle" fill="${cMuted}" font-family="ui-monospace, monospace" font-size="9.5">${escapeHtml(dimTag)}</text>
          </g>
        `;
      })
      .join('');

    const svg = `
      <svg viewBox="0 0 760 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OPC Agent OS Organization Topology">
        <defs>
          <pattern id="topoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${isLight ? 'rgba(15,23,42,0.05)' : 'rgba(148,163,184,0.06)'}" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="760" height="400" rx="10" fill="url(#topoGrid)"/>

        <!-- Layer 1: Human Chairman -->
        <rect x="190" y="18" width="380" height="62" rx="12" fill="${cNodeAlt}" stroke="${cAmber}" stroke-width="1.8"/>
        <text x="380" y="42" text-anchor="middle" fill="${cAmberBright}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700">LAYER 1 · HUMAN CHAIRMAN (${mins} min/day · CAP CNY ${budget}/mo)</text>
        <text x="380" y="64" text-anchor="middle" fill="${cText}" font-size="15" font-weight="800">${escapeHtml(shortCompany)} (${escapeHtml(prefix)}-XXX)</text>

        <!-- Vertical link L1 -> L2 -->
        <line x1="380" y1="80" x2="380" y2="118" stroke="${cAmber}" stroke-width="1.8"/>
        <polygon points="375,112 385,112 380,120" fill="${cAmber}"/>
        <text x="394" y="103" fill="${cMuted}" font-family="ui-monospace, monospace" font-size="9.5">Intent / L3 Sign-off</text>

        <!-- Layer 2: AI CEO Control Plane -->
        <rect x="112" y="120" width="536" height="74" rx="12" fill="${cNode}" stroke="${cEmerald}" stroke-width="1.6"/>
        <text x="380" y="143" text-anchor="middle" fill="${cEmerald}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700">LAYER 2 · CONTROL PLANE (7-State DAG · Conflict Lock · Anti-Bloat &lt;=200L)</text>
        <text x="380" y="164" text-anchor="middle" fill="${cText}" font-size="13.5" font-weight="750">01 AI CEO &amp; Chief of Staff — Independent Evidence Auditor</text>
        <text x="380" y="182" text-anchor="middle" fill="${cMuted}" font-family="ui-monospace, monospace" font-size="10">Stack: ${escapeHtml(toolText)}</text>

        <!-- Layer 3: 6 Isolated Worker Nodes -->
        ${nodesSvg}

        <!-- Convergence lines to L3 Gate -->
        <line x1="380" y1="310" x2="380" y2="334" stroke="${cDanger}" stroke-width="1.4" stroke-dasharray="4 3"/>
        <rect x="120" y="334" width="520" height="46" rx="10" fill="${cDanger}" fill-opacity="0.10" stroke="${cDanger}" stroke-width="1.4"/>
        <text x="380" y="354" text-anchor="middle" fill="${cDanger}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700">L3 HARDWARE APPROVAL GATE · change-plan.md + HUMAN SIGNATURE</text>
        <text x="380" y="370" text-anchor="middle" fill="${cMuted}" font-size="11">${state.lang === 'zh' ? '公网部署 · 真实社媒外发 · 开户绑卡 · 预算超支 · 不可逆删改（严禁 AI 代签）' : 'Live deploy · External posting · Banking/KYC · Spend override · Destructive ops (Human Only)'}</text>
      </svg>
    `;

    container.innerHTML = svg;
  }

  function renderTimeSlices() {
    const total = state.org.dailyMins;
    const badge = $('slice-total-badge');
    if (badge) badge.textContent = `${total} min / day`;

    // Exact deterministic splits for 60 / 90 / 120
    const buckets = [
      { id: 'gate', pct: 22, color: '#f59e0b', zh: '晨检与 L3 门禁', en: 'Brief & L3 Gate' },
      { id: 'audit', pct: 28, color: '#10b981', zh: 'L2 抽查复核', en: 'L2 Audit & Review' },
      { id: 'publish', pct: 33, color: '#38bdf8', zh: '对外发布互动', en: 'Publish & Engage' },
      { id: 'retro', pct: 17, color: '#94a3b8', zh: '战略复盘', en: 'Strategy & Retro' },
    ];

    // Ensure integer minutes sum exactly to total
    const mins = buckets.map((b) => Math.round((total * b.pct) / 100));
    const diff = total - mins.reduce((a, b) => a + b, 0);
    mins[1] += diff;

    buckets.forEach((b, i) => {
      const seg = $(`seg-${b.id}`);
      if (seg) seg.style.width = `${b.pct}%`;
      b.min = mins[i];
    });

    const legend = $('slice-legend');
    if (!legend) return;
    legend.innerHTML = buckets
      .map(
        (b) => `
        <div class="slice-item">
          <div class="slice-item__head">
            <span class="slice-dot" style="background:${b.color};"></span>
            <span>${escapeHtml(state.lang === 'zh' ? b.zh : b.en)}</span>
          </div>
          <div class="slice-item__val tabular">${b.min} min</div>
          <div class="slice-item__pct tabular">${b.pct}%</div>
        </div>
      `
      )
      .join('');
  }

  // =========================================================================
  // View 2: 6 AI Roles, 7-State DAG & Boundary Conflict Lock Simulator
  // =========================================================================
  function buildSampleReceipt(role) {
    const prefix = getActivePrefix();
    return JSON.stringify(
      {
        task_id: `${prefix}-00${role.id}`,
        risk_tier: role.risk,
        event: 'ready_for_review',
        artifact_fingerprint: `${prefix.toLowerCase()}-r${role.id}-v1.0.0`,
        automated_checks: {
          boundary_isolation: 'pass',
          opc_validate_strict: 'pass',
        },
        delta_summary: `Completed scoped deliverable for ${role.shortEn} within ${state.org.dailyMins}m/day budget.`,
        evidence_paths: [`tasks/${prefix}-00${role.id}/validation.md`],
        open_risks: [],
        next_action: 'Await 01 AI CEO independent audit.',
      },
      null,
      2
    );
  }

  function renderAgentsView() {
    const tabs = $('role-tabs');
    if (tabs) {
      tabs.innerHTML = ROLES.map((r) => {
        const active = r.id === state.selectedRole;
        return `
          <button type="button" role="tab" aria-selected="${active}" class="role-tab ${active ? 'is-active' : ''}" data-role-id="${r.id}">
            <span class="role-tab__num">${r.id} · ${r.risk}</span>
            <span class="role-tab__name">${escapeHtml(state.lang === 'zh' ? r.shortZh : r.shortEn)}</span>
          </button>
        `;
      }).join('');

      tabs.querySelectorAll('[data-role-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedRole = btn.getAttribute('data-role-id');
          renderAgentsView();
        });
      });
    }

    // Export strip state
    const strip = $('agents-export-strip');
    const titleEl = $('agents-export-title');
    const subEl = $('agents-export-sub');
    const btnLabel = $('btn-export-agents-label');
    const btnEl = $('btn-export-agents-pack');
    if (strip && titleEl && subEl && btnLabel && btnEl) {
      strip.classList.toggle('is-unlocked', state.isPro);
      titleEl.textContent = t(state.isPro ? 'agents_export_unlocked_title' : 'agents_export_locked_title');
      subEl.textContent = t(state.isPro ? 'agents_export_unlocked_sub' : 'agents_export_locked_sub');
      btnLabel.textContent = t(state.isPro ? 'btn_download_agents' : 'btn_unlock_agents');
      btnEl.classList.toggle('btn--emerald', state.isPro);
      btnEl.classList.toggle('btn--primary', !state.isPro);
      const iconUse = btnEl.querySelector('use');
      if (iconUse) iconUse.setAttribute('href', state.isPro ? '#ic-download' : '#ic-lock');
    }

    const role = ROLES.find((r) => r.id === state.selectedRole) || ROLES[0];
    const dossier = $('role-dossier');
    if (!dossier) return;

    const riskBadgeClass = role.risk === 'L2' ? 'badge--amber' : 'badge--emerald';
    const receiptJson = buildSampleReceipt(role);
    const company = getActiveCompany();
    const prefix = getActivePrefix();

    dossier.innerHTML = `
      <div class="card card--elevated">
        <div class="card__head">
          <div>
            <h3 class="card__title" style="font-size:16.5px;">${escapeHtml(state.lang === 'zh' ? role.titleZh : role.titleEn)}</h3>
            <p class="card__sub mono">${escapeHtml(company)} · Prefix ${escapeHtml(prefix)} · agents/${role.file}</p>
          </div>
          <span class="badge ${riskBadgeClass}">${escapeHtml(state.lang === 'zh' ? role.riskNoteZh : role.riskNoteEn)}</span>
        </div>
        <p style="margin:0 0 12px;font-size:13.5px;color:var(--text-secondary);">${escapeHtml(state.lang === 'zh' ? role.missionZh : role.missionEn)}</p>
        <table class="acl-table" aria-label="Directory ACL whitelist">
          <thead>
            <tr>
              <th>${state.lang === 'zh' ? '权限' : 'Access'}</th>
              <th>${state.lang === 'zh' ? '路径白名单' : 'Paths'}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="badge badge--sky">${state.lang === 'zh' ? '只读' : 'READ'}</span></td>
              <td class="mono">${role.readPaths.map(escapeHtml).join(', ')}</td>
            </tr>
            <tr>
              <td><span class="badge badge--emerald">${state.lang === 'zh' ? '可写' : 'WRITE'}</span></td>
              <td class="mono">${role.writePaths.map(escapeHtml).join(', ')}</td>
            </tr>
            <tr>
              <td><span class="badge badge--danger">${state.lang === 'zh' ? '严禁' : 'DENY'}</span></td>
              <td>${role.denyPaths.map(escapeHtml).join(', ')}</td>
            </tr>
          </tbody>
        </table>
        <div style="margin-top:14px;">
          <strong style="font-size:12.5px;color:var(--text);">${state.lang === 'zh' ? '不可妥协红线' : 'Non-Negotiable Redlines'}</strong>
          <ul class="redline-list">
            ${(state.lang === 'zh' ? role.redlinesZh : role.redlinesEn).map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="card card--elevated" style="display:flex;flex-direction:column;gap:10px;">
        <div class="card__head" style="margin-bottom:2px;">
          <div>
            <h3 class="card__title">receipt.json</h3>
            <p class="card__sub">${state.lang === 'zh' ? '标准精简回执契约示例' : 'Standard compact handoff receipt'}</p>
          </div>
          <button type="button" class="btn btn--secondary btn--sm" id="btn-copy-receipt">
            <svg class="icon icon-sm"><use href="#ic-copy"/></svg>
            <span>${t('btn_copy')}</span>
          </button>
        </div>
        <pre class="code-block" style="flex:1;">${escapeHtml(receiptJson)}</pre>
      </div>
    `;

    const copyRec = $('btn-copy-receipt');
    if (copyRec) {
      copyRec.addEventListener('click', () => copyText(receiptJson));
    }
  }

  function renderDagSection() {
    const flow = $('state-flow');
    const detail = $('state-detail');
    if (!flow || !detail) return;

    const mainLine = DAG_STATES.slice(0, 5);
    const branchLine = DAG_STATES.slice(5);

    const nodeHtml = (s) => {
      const cls = ['state-node'];
      if (s.tone === 'emerald') cls.push('state-node--done');
      if (s.tone === 'danger') cls.push('state-node--blocked');
      if (s.id === state.selectedState) cls.push('is-active');
      const label = state.lang === 'zh' ? s.id : s.labelEn;
      return `<button type="button" class="${cls.join(' ')}" data-dag-state="${s.id}">${escapeHtml(label)}</button>`;
    };

    flow.innerHTML =
      mainLine.map((s, i) => `${nodeHtml(s)}${i < mainLine.length - 1 ? '<span class="state-arrow" aria-hidden="true"><svg class="icon icon-sm"><use href="#ic-arrow-right"/></svg></span>' : ''}`).join('') +
      `<span style="flex-basis:100%;height:0;"></span>` +
      `<span class="field__hint mono" style="margin-right:4px;">${state.lang === 'zh' ? '异常/冷冻分支:' : 'Branches:'}</span>` +
      branchLine.map(nodeHtml).join('');

    flow.querySelectorAll('[data-dag-state]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedState = btn.getAttribute('data-dag-state');
        renderDagSection();
      });
    });

    const cur = DAG_STATES.find((s) => s.id === state.selectedState) || DAG_STATES[0];
    detail.innerHTML = `
      <div style="font-weight:750;color:var(--text);margin-bottom:4px;">${escapeHtml(cur.id)} · <span class="mono" style="color:var(--accent-text);">${escapeHtml(cur.labelEn)}</span></div>
      <p style="margin:0 0 8px;">${escapeHtml(state.lang === 'zh' ? cur.ruleZh : cur.ruleEn)}</p>
      <div style="font-size:12px;color:var(--emerald-text);font-family:var(--font-mono);">${escapeHtml(state.lang === 'zh' ? cur.gateZh : cur.gateEn)}</div>
    `;
  }

  // Exact path normalization & conflict check mirrored from kit/opc.py
  function normalizeBoundaryPath(raw) {
    let p = String(raw || '').trim().replace(/\\/g, '/').replace(/^\.\//, '');
    const isDir = p.endsWith('/') || p.endsWith('/*') || p.endsWith('/**');
    p = p.replace(/\/\*+$/, '').replace(/\/+$/, '');
    return { clean: p, isDir, display: raw };
  }

  function renderConflictResult() {
    const selA = $('conflict-a');
    const selB = $('conflict-b');
    const box = $('conflict-result');
    if (!selA || !selB || !box) return;

    const a = normalizeBoundaryPath(selA.value);
    const b = normalizeBoundaryPath(selB.value);
    const overlap =
      a.clean === b.clean ||
      (a.isDir && b.clean.startsWith(`${a.clean}/`)) ||
      (b.isDir && a.clean.startsWith(`${b.clean}/`));

    const prefix = getActivePrefix();
    box.className = `conflict-result ${overlap ? 'is-conflict' : 'is-pass'}`;
    if (overlap) {
      box.innerHTML = `
        <div class="conflict-result__head">
          <svg class="icon icon-sm"><use href="#ic-alert"/></svg>
          <span>[CONFLICT] EXIT CODE 2</span>
        </div>
        <div class="mono" style="font-size:11.5px;margin-bottom:4px;">${escapeHtml(prefix)}-002 (${escapeHtml(a.display)}) &lt;-&gt; ${escapeHtml(prefix)}-003 (${escapeHtml(b.display)})</div>
        <div>${state.lang === 'zh' ? '检测到精确相等或严格目录前缀覆盖。并行派单已被硬锁阻断，请先拆分目录边界或改为串行依赖。' : 'Exact or directory-prefix overlap detected. Parallel dispatch is blocked — split paths or add a serial dependency.'}</div>
      `;
    } else {
      box.innerHTML = `
        <div class="conflict-result__head">
          <svg class="icon icon-sm"><use href="#ic-check"/></svg>
          <span>[PASS] EXIT CODE 0</span>
        </div>
        <div class="mono" style="font-size:11.5px;margin-bottom:4px;">${escapeHtml(prefix)}-002 (${escapeHtml(a.display)}) || ${escapeHtml(prefix)}-003 (${escapeHtml(b.display)})</div>
        <div>${state.lang === 'zh' ? '两条边界严格正交（前缀感知校验避免 site/ 与 site-docs/ 误报），允许安全并行执行。' : 'Boundaries are strictly disjoint (prefix-aware check avoids false positives like site/ vs site-docs/). Safe to run in parallel.'}</div>
      `;
    }
  }

  // =========================================================================
  // View 3: opc.py Command Workbench & Pro Custom Pack Generator
  // =========================================================================
  function calcChannelMetrics(ch, priceGross) {
    const channelFee = priceGross * ch.feeRate + ch.fixedFee;
    const afterMor = Math.max(0, priceGross - channelFee);
    const fxFee = ch.currency === 'USD' ? afterMor * ch.fxRate : 0;
    const net = afterMor - fxFee;
    const netRate = priceGross > 0 ? (net / priceGross) * 100 : 0;
    return { channelFee, fxFee, net, netRate };
  }

  function buildCliPayload(cmdKey) {
    const company = getActiveCompany();
    const prefix = getActivePrefix();
    const presetKey = state.org.preset;
    const market = state.org.market;
    const mins = state.org.dailyMins;
    const budget = state.org.fixedBudgetCny;
    const slug = prefix.toLowerCase();
    const preset = PRESETS[presetKey] || PRESETS['micro-saas'];
    const priceCn = preset.samplePriceCn || 299;
    const priceUs = preset.samplePriceUs || 99;

    if (cmdKey === 'init') {
      const cmd = `python3 opc.py init --target ./${slug}-hq --company "${company}" --prefix ${prefix} --preset ${presetKey} --market ${market} --daily-mins ${mins} --fixed-budget-cny ${budget}`;
      const lines = [
        `<span class="t-cmd">$ ${escapeHtml(cmd)}</span>`,
        `<span class="t-ok">[CREATED]</span> ./${slug}-hq/company.json`,
        `<span class="t-ok">[CREATED]</span> ./${slug}-hq/00-项目任务总控.md`,
        `<span class="t-ok">[CREATED]</span> ./${slug}-hq/AGENTS.md`,
        `<span class="t-ok">[CREATED]</span> ./${slug}-hq/CLAUDE.md`,
        `<span class="t-ok">[CREATED]</span> ./${slug}-hq/.cursor/rules/opc-governance.mdc`,
        `<span class="t-ok">[CREATED]</span> ./${slug}-hq/agents/01..06 + README.md (0 leftover placeholders)`,
        `<span class="t-ok">[CREATED]</span> ./${slug}-hq/tasks/${prefix}-001/task.json`,
        `<span class="t-dim">----------------------------------------------------------</span>`,
        `<span class="t-sky">Workspace ready: ${escapeHtml(company)} (${prefix}) · ${mins}m/day cap · FX ${FX_RATE.toFixed(2)}</span>`,
      ];
      return { cmd, title: `opc.py init — ${prefix} workspace`, html: lines.join('\n') };
    }

    if (cmdKey === 'task') {
      const cmd = `python3 scripts/opc.py task new --id ${prefix}-002 --title "Production Launch Gate" --phase "P5 发布与观察" --risk L3 --boundary "deploy/" --scope "Public release and webhook switchover" --depends "${prefix}-001"`;
      const lines = [
        `<span class="t-cmd">$ ${escapeHtml(cmd)}</span>`,
        `<span class="t-ok">[CREATED]</span> tasks/${prefix}-002/task.json (risk_tier=L3)`,
        `<span class="t-ok">[CREATED]</span> tasks/${prefix}-002/progress.md`,
        `<span class="t-warn">[L3 GATE]</span> tasks/${prefix}-002/change-plan.md (rollback &amp; human sign-off required)`,
        `<span class="t-dim">Tip: Workers must never self-approve L3 or mark status as Done.</span>`,
      ];
      return { cmd, title: `opc.py task new — L3 auto change-plan`, html: lines.join('\n') };
    }

    if (cmdKey === 'validate') {
      const cmd = `python3 scripts/opc.py validate --check --strict`;
      const lines = [
        `<span class="t-cmd">$ ${escapeHtml(cmd)}</span>`,
        `<span class="t-ok">[PASS]</span> DAG integrity: 0 missing deps, 0 cycles`,
        `<span class="t-ok">[PASS]</span> Anti-bloat: overview 42/200 lines, task.json &lt;16 KB`,
        `<span class="t-ok">[PASS]</span> Parallel boundary check: 0 conflicts among In Progress tasks`,
        `<span class="t-ok">[PASS]</span> Deprecated-term scan: Lemon Squeezy recommendations blocked`,
        `<span class="t-ok">Exit code: 0 (read-only mode, board untouched)</span>`,
      ];
      return { cmd, title: `opc.py validate --check --strict`, html: lines.join('\n') };
    }

    if (cmdKey === 'brief') {
      const cmd = `python3 scripts/opc.py brief`;
      const lines = [
        `<span class="t-cmd">$ ${escapeHtml(cmd)}</span>`,
        `<span class="t-sky"># ${escapeHtml(company)} Chairman Daily Brief (<= ${mins} min)</span>`,
        `<span class="t-dim">==========================================================</span>`,
        `<span class="t-err">[L3 HUMAN SIGN-OFF]</span> 1 item (est. 15 min): ${prefix}-002 Production Launch Gate`,
        `<span class="t-warn">[L2/L1 REVIEW]</span>     2 items (est. 16 min): ${prefix}-003 Copy Pack, ${prefix}-004 Tests`,
        `<span class="t-ok">[READY QUEUE]</span>      1 item: ${prefix}-005 Post-launch KPI baseline`,
        `<span class="t-dim">Total estimated review load: 31 / ${mins} min daily cap (PASS)</span>`,
      ];
      return { cmd, title: `opc.py brief — <=${mins}m cockpit`, html: lines.join('\n') };
    }

    if (cmdKey === 'finance') {
      const cmd = `python3 scripts/opc.py finance --price-cn ${priceCn} --price-us ${priceUs} --fixed-cny ${budget}`;
      const header = `<span class="t-cmd">$ ${escapeHtml(cmd)}</span>\n<span class="t-warn">[ALERT] Lemon Squeezy closed new sellers 2026-11-16; shutdown 2027-03-31.</span>\n<span class="t-dim">FX_RATE = 1 USD = ${FX_RATE.toFixed(2)} CNY | Monthly Fixed Cap = CNY ${budget.toFixed(2)}</span>\n`;
      const rows = CHANNELS.map((ch) => {
        const gross = ch.currency === 'CNY' ? priceCn : priceUs;
        const m = calcChannelMetrics(ch, gross);
        const sym = ch.currency === 'CNY' ? 'CNY ' : '$';
        const netCny = ch.currency === 'CNY' ? m.net : m.net * FX_RATE;
        return `${ch.id.padEnd(16)} ${sym}${gross.toFixed(2).padStart(7)} -> Net ${sym}${m.net.toFixed(2).padStart(7)} (${m.netRate.toFixed(1)}%) | ~CNY ${netCny.toFixed(2)}`;
      });
      return { cmd, title: `opc.py finance — 2026 8-channel exact parity`, html: `${header}\n${rows.map(escapeHtml).join('\n')}` };
    }

    const cmd = `python3 scripts/opc.py archive --task ${prefix}-001 --month 2026-12`;
    const lines = [
      `<span class="t-cmd">$ ${escapeHtml(cmd)}</span>`,
      `<span class="t-ok">[CREATED]</span> tasks/${prefix}-001/history/2026-12.md`,
      `<span class="t-ok">[CREATED]</span> logs/2026-12.md`,
      `<span class="t-dim">Idempotent anti-bloat roll-over ready. Move stale entries to keep progress.md &lt;=25 KB.</span>`,
    ];
    return { cmd, title: `opc.py archive — monthly roll-over`, html: lines.join('\n') };
  }

  function renderCliTerminal() {
    const payload = buildCliPayload(state.selectedCli);
    if ($('terminal-title')) $('terminal-title').textContent = payload.title;
    if ($('terminal-body')) $('terminal-body').innerHTML = payload.html;

    document.querySelectorAll('#cli-tabs [data-cmd]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-cmd') === state.selectedCli);
    });
  }

  function renderManifestList() {
    const ul = $('manifest-list');
    if (!ul) return;
    ul.innerHTML = RELEASE_MANIFEST.contents.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  }

  // =========================================================================
  // Pro Parameterized Artifact Generators
  // =========================================================================
  function generateCustomizedFiles() {
    const company = getActiveCompany();
    const prefix = getActivePrefix();
    const presetKey = state.org.preset;
    const preset = PRESETS[presetKey] || PRESETS['micro-saas'];
    const market = state.org.market;
    const marketScope = MARKET_LABELS[market].zh;
    const mins = state.org.dailyMins;
    const budget = state.org.fixedBudgetCny;
    const today = new Date().toISOString().slice(0, 10);

    const companyJson = JSON.stringify(
      {
        company_name: company,
        task_prefix: prefix,
        preset: presetKey,
        business_model: preset.zh.model,
        market,
        market_scope: marketScope,
        daily_human_mins: mins,
        fixed_budget_cny: budget,
        fx_rate: FX_RATE,
        lang: state.lang === 'en' ? 'en' : 'bi',
        primary_tools: state.org.tools,
        default_channels: preset.channels,
        init_date: today,
        publisher: 'SoloForge Labs',
        engine_version: '1.0.0',
      },
      null,
      2
    );

    const agentsMd = `# ${company} — 多 Agent 协作治理红线（AGENTS.md）

> 由 OPC Agent OS v1.0.0 定制生成（Published by SoloForge Labs）。适用工具：${state.org.tools.join(' / ')}。

## 1. 唯一主口径
- 公司名称：**${company}**（任务前缀：\`${prefix}\`）
- 市场范围：${marketScope}｜统一汇率：\`1 USD = ${FX_RATE.toFixed(2)} CNY\`
- 硬红线：人类董事长每日投入 <= **${mins} 分钟**｜月固定成本上限 **¥${budget}/月**
- 2026 支付避坑：Lemon Squeezy 已于 2026-11-16 停止新卖家注册，并将于 2027-03-31 彻底停服清退；出海建议使用 Polar.sh / Creem / Paddle。
- 唯一机器口径源：根目录 \`company.json\`

## 2. 三层权责
- **人类董事长**：目标取舍、口径/预算拍板、**所有 L3 不可逆动作的显式签字授权**。
- **主管 Agent（01 AI CEO）**：拆卡、维护 DAG、独立审计交付证据、刷新看板；**严禁代签 L3**。
- **员工 Agent（02–06）**：仅在任务卡 \`change_boundary\` 内交付；**严禁自批 \`已完成\`**。

## 3. 并发与校验硬锁
- 员工收尾必跑只读校验：\`python3 scripts/opc.py validate --check --strict\`（退出码 \`0\` 才可交付）。
- 并发期间严禁执行不带 \`--check\` 的看板刷新，严禁两张 \`进行中\` 任务重叠 \`change_boundary\`。
- 提交时落盘 \`tasks/<ID>/receipt.json\`，将 \`task.json\` 置为 \`待主管复核\`。
`;

    const claudeMd = `# ${company} — Claude Code 工作区指引（CLAUDE.md）

> 由 OPC Agent OS v1.0.0 定制生成（Published by SoloForge Labs）。

## 快速上手
- 开始任何任务前，请先阅读 \`AGENTS.md\`、\`company.json\` 以及分配给你的 \`tasks/${prefix}-XXX/task.json\`。
- 角色模板位于 \`agents/01-ceo-chief-of-staff.md\` ~ \`agents/06-cfo-compliance.md\`。

## 常用治理命令
\`\`\`bash
python3 scripts/opc.py validate --check --strict
python3 scripts/opc.py brief
python3 scripts/opc.py finance --price-cn ${preset.samplePriceCn} --price-us ${preset.samplePriceUs} --fixed-cny ${budget}
python3 scripts/opc.py task new --id ${prefix}-002 --title "New Task" --phase "P3 核心执行" --risk L2 --boundary "src/" --scope "Clear scope"
\`\`\`

## 红线
- 仅修改 \`change_boundary\` 允许的路径；严禁跳过 \`change-plan.md\` 与人类签字执行 L3 动作。
- 提交前必须落盘 \`evidence\` 与 \`receipt.json\`，置为 \`待主管复核\`。
`;

    const cursorMdc = `---
description: "${company} OPC Agent OS multi-agent governance, boundary isolation, and validation rules"
alwaysApply: true
---

# ${company} 任务治理规则

- 唯一主口径来源：\`company.json\`（前缀 \`${prefix}\`，汇率 \`1 USD = ${FX_RATE.toFixed(2)} CNY\`，每日人工上限 \`${mins}\` 分钟，月固定成本上限 \`¥${budget}\`）。
- 仅允许修改当前任务卡 \`change_boundary\` 声明的路径；禁止并发踩踏同一目录。
- 交付前必须运行：\`python3 scripts/opc.py validate --check --strict\`，确认无 [ERROR] 与 [CONFLICT]。
- 禁止自批 \`已完成\`，禁止跳过 \`change-plan.md\` 与人类签字直接执行 L3 发布/外发/开户/删改。
- Lemon Squeezy 已于 2026-11-16 停新，2027-03-31 停服；严禁作为推荐新开收款通道。
`;

    const slug = prefix.toLowerCase();
    const bootstrapSh = `#!/usr/bin/env bash
set -euo pipefail

# OPC Agent OS v1.0.0 — Custom Workspace Bootstrap Script
# Company: ${company} | Prefix: ${prefix} | Preset: ${presetKey}

TARGET_DIR="./${slug}-hq"
OPC_CLI="./opc.py"

if [ ! -f "$OPC_CLI" ]; then
  echo "Error: Please run this script from the extracted opc-agent-os-v1.0.0/ directory." >&2
  exit 1
fi

python3 "$OPC_CLI" init \\
  --target "$TARGET_DIR" \\
  --company "${company.replace(/"/g, '\\"')}" \\
  --prefix "${prefix}" \\
  --preset "${presetKey}" \\
  --market "${market}" \\
  --daily-mins ${mins} \\
  --fixed-budget-cny ${budget}

cd "$TARGET_DIR"
python3 scripts/opc.py validate --check --strict
python3 scripts/opc.py brief

echo "Workspace initialized cleanly at $TARGET_DIR"
`;

    return {
      'company.json': companyJson,
      'AGENTS.md': agentsMd.trim() + '\n',
      'CLAUDE.md': claudeMd.trim() + '\n',
      'opc-governance.mdc': cursorMdc.trim() + '\n',
      'bootstrap.sh': bootstrapSh.trim() + '\n',
    };
  }

  function generateAgentsMarkdownPack() {
    const company = getActiveCompany();
    const prefix = getActivePrefix();
    const mins = state.org.dailyMins;
    const budget = state.org.fixedBudgetCny;
    const market = MARKET_LABELS[state.org.market].zh;
    const header = [
      `# ${company} — 6 大参数化 AI 员工提示词合集`,
      '',
      `- 任务前缀：\`${prefix}\``,
      `- 市场范围：${market}`,
      `- 每日董事长投入上限：${mins} min`,
      `- 月固定成本上限：¥${budget}/月`,
      `- 统一汇率：1 USD = ${FX_RATE.toFixed(2)} CNY`,
      '- 2026 支付避坑：Lemon Squeezy 已于 2026-11-16 停新、2027-03-31 停服；推荐 Polar.sh / Creem / Paddle。',
      '',
      '---',
      '',
    ].join('\n');

    const body = ROLES.map((r) => {
      return [
        `## ${r.titleZh}`,
        '',
        `- **风险上限**：${r.riskNoteZh}`,
        `- **只读白名单**：${r.readPaths.map((p) => `\`${p}\``).join(', ')}`,
        `- **可写白名单**：${r.writePaths.map((p) => `\`${p}\``).join(', ')}`,
        `- **严禁触碰**：${r.denyPaths.join(', ')}`,
        '',
        '### System Prompt',
        '```text',
        `你是 ${company}（前缀 ${prefix}）的「${r.titleZh}」。`,
        `经营红线：每日人工投入 <= ${mins} 分钟，月固定成本 <= ¥${budget}，市场范围：${market}，统一汇率 1 USD = ${FX_RATE.toFixed(2)} CNY。`,
        `职责核心：${r.missionZh}`,
        '严禁推荐已停新的 Lemon Squeezy（2027-03-31 停服）。',
        '收尾动作：落盘 tasks/<ID>/receipt.json，将 task.json 置为「待主管复核」，运行 python3 scripts/opc.py validate --check --strict 确认退出码为 0。',
        '```',
        '',
        '### 不可妥协红线',
        ...r.redlinesZh.map((x) => `- ${x}`),
        '',
        '---',
        '',
      ].join('\n');
    }).join('\n');

    return header + body;
  }

  function renderProPack() {
    const locked = $('pro-pack-locked');
    const unlocked = $('pro-pack-unlocked');
    const badge = $('pack-status-badge');
    const preview = $('pack-preview');
    const dlLabel = $('dl-current-label');

    if (!locked || !unlocked || !badge) return;

    if (!state.isPro) {
      locked.classList.remove('hidden');
      unlocked.classList.add('hidden');
      badge.className = 'badge badge--amber';
      badge.textContent = t('badge_pro_locked');
      return;
    }

    locked.classList.add('hidden');
    unlocked.classList.remove('hidden');
    badge.className = 'badge badge--emerald';
    badge.textContent = t('badge_pro_unlocked');

    const files = generateCustomizedFiles();
    const current = files[state.selectedPackFile] || files['company.json'];
    if (preview) preview.textContent = current;
    if (dlLabel) {
      dlLabel.textContent = (state.lang === 'zh' ? '下载 ' : 'Download ') + state.selectedPackFile;
    }

    document.querySelectorAll('#pack-tabs [data-file]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-file') === state.selectedPackFile);
    });
  }

  // =========================================================================
  // License Modal & Checkout Logic
  // =========================================================================
  function renderLicenseUi() {
    const btn = $('btn-open-license');
    const label = $('license-btn-label');
    if (btn && label) {
      btn.classList.toggle('is-pro', state.isPro);
      label.textContent = t(state.isPro ? 'btn_license_pro' : 'btn_license_activate');
    }

    const form = $('license-form');
    const cert = $('license-cert-view');
    if (form && cert) {
      if (state.isPro && state.license && state.license.payload) {
        const p = state.license.payload;
        form.classList.add('hidden');
        cert.classList.remove('hidden');
        if ($('cert-mode-badge')) $('cert-mode-badge').textContent = state.license.mode || 'offline';
        if ($('cert-tier')) $('cert-tier').textContent = p.t || 'pro';
        if ($('cert-order')) $('cert-order').textContent = p.o || '—';
        if ($('cert-channel')) $('cert-channel').textContent = p.c || '—';
        if ($('cert-issued')) $('cert-issued').textContent = p.iat || '—';
        if ($('cert-hash')) $('cert-hash').textContent = p.h || '—';
      } else {
        form.classList.remove('hidden');
        cert.classList.add('hidden');
      }
    }
  }

  function renderModalCheckoutSection() {
    const tierNames = { core: 'Solo Core', annual: 'Annual Pass', team: 'Micro-Team / Advisory' };
    const priceInfo = getTierPriceLabel(state.modalTier);
    const tierLabel = `${tierNames[state.modalTier]} · ${priceInfo.label}`;
    if ($('modal-tier-summary')) $('modal-tier-summary').textContent = tierLabel;

    document.querySelectorAll('#modal-tier-group [data-modal-tier]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-modal-tier') === state.modalTier);
    });
    document.querySelectorAll('#modal-route-pills [data-route-pay]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-route-pay') === state.modalRail);
    });

    const box = $('modal-checkout-action');
    if (!box) return;

    const checkoutUrls = CONFIG.checkoutUrls || {};
    const url = String(checkoutUrls[state.modalRail] || '').trim();

    if (url && /^https?:\/\//i.test(url)) {
      box.innerHTML = `
        <a class="btn btn--primary btn--block" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
          <svg class="icon"><use href="#ic-ext"/></svg>
          <span>${state.lang === 'zh' ? '前往合规收银台完成支付' : 'Proceed to Compliant Checkout'} (${escapeHtml(priceInfo.label)})</span>
        </a>
        <div style="font-size:12px;color:var(--text-muted);margin-top:8px;">
          ${state.lang === 'zh' ? '支付完成后，系统将通过订单邮箱发放 AOS1. 授权码与发行包下载指引。' : 'Your AOS1. license token and download link will be delivered to your purchase email.'}
        </div>
      `;
    } else {
      const emailSubject = `[OPC Agent OS Order] ${tierNames[state.modalTier]} (${state.modalRail})`;
      const emailBody = [
        `Product: OPC Agent OS v1.0.0`,
        `Selected Tier: ${tierNames[state.modalTier]} (${priceInfo.label})`,
        `Preferred Rail: ${state.modalRail}`,
        `Company / Prefix: ${getActiveCompany()} (${getActivePrefix()})`,
        `Purchase Email: <your email>`,
      ].join('\n');

      box.innerHTML = `
        <div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:10px;">
          <strong style="color:var(--text);">${state.lang === 'zh' ? '订单开通与即时发码指引：' : 'Direct Order & Instant Issuance Guide:'}</strong>
          ${
            state.lang === 'zh'
              ? `当前渠道（<code>${escapeHtml(state.modalRail)}</code>）启用人工快速通道，请点击下方复制登记模板发送至 <strong>${escapeHtml(SUPPORT_EMAIL)}</strong>，核验后将向您的邮箱签发专属 <code>AOS1.</code> 授权码及发行包。`
              : `Direct issuance is active for <code>${escapeHtml(state.modalRail)}</code>. Copy the order template below and email <strong>${escapeHtml(SUPPORT_EMAIL)}</strong> to receive your signed <code>AOS1.</code> token and zip bundle.`
          }
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn--primary btn--sm" id="btn-copy-order-mail">
            <svg class="icon icon-sm"><use href="#ic-copy"/></svg>
            <span>${state.lang === 'zh' ? '复制订单登记邮件' : 'Copy Order Email Template'}</span>
          </button>
          <a class="btn btn--secondary btn--sm" href="mailto:${encodeURIComponent(SUPPORT_EMAIL)}?subject=${encodeURIComponent(emailSubject)}">
            <span>${escapeHtml(SUPPORT_EMAIL)}</span>
          </a>
        </div>
      `;

      const copyMailBtn = $('btn-copy-order-mail');
      if (copyMailBtn) {
        copyMailBtn.addEventListener('click', () => copyText(`To: ${SUPPORT_EMAIL}\nSubject: ${emailSubject}\n\n${emailBody}`));
      }
    }
  }

  function openModal(presetTier) {
    if (presetTier && ['core', 'annual', 'team'].includes(presetTier)) {
      state.modalTier = presetTier;
    }
    const feedback = $('license-feedback');
    if (feedback) feedback.classList.add('hidden');
    renderModalCheckoutSection();
    renderLicenseUi();
    const modal = $('license-modal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeModal() {
    const modal = $('license-modal');
    if (modal) modal.classList.add('hidden');
  }

  // =========================================================================
  // Bind Events
  // =========================================================================
  function syncFormInputsFromState() {
    if ($('cfg-company')) $('cfg-company').value = state.org.company;
    if ($('cfg-prefix')) $('cfg-prefix').value = state.org.prefix;
    if ($('cfg-preset')) $('cfg-preset').value = state.org.preset;
    if ($('cfg-budget')) $('cfg-budget').value = String(state.org.fixedBudgetCny);
    if ($('cfg-mins-range')) $('cfg-mins-range').value = String(state.org.dailyMins);
    if ($('cfg-mins-display')) $('cfg-mins-display').textContent = `${state.org.dailyMins} min`;

    document.querySelectorAll('[data-market]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-market') === state.org.market);
    });
    document.querySelectorAll('[data-mins]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-mins')) === state.org.dailyMins);
    });
    document.querySelectorAll('#cfg-tools-group input[type="checkbox"]').forEach((cb) => {
      const checked = state.org.tools.includes(cb.value);
      cb.checked = checked;
      cb.closest('.chip-check')?.classList.toggle('is-checked', checked);
    });
  }

  function refreshAllOrgOutputs() {
    savePreferences();
    renderOrgTopologySvg();
    renderTimeSlices();
    renderAgentsView();
    renderConflictResult();
    renderCliTerminal();
    renderProPack();
    renderModalCheckoutSection();
  }

  function bindEvents() {
    // Route navigation
    document.querySelectorAll('[data-route]').forEach((btn) => {
      btn.addEventListener('click', () => setRoute(btn.getAttribute('data-route')));
    });
    document.querySelectorAll('[data-route-jump]').forEach((btn) => {
      btn.addEventListener('click', () => setRoute(btn.getAttribute('data-route-jump')));
    });
    window.addEventListener('hashchange', () => {
      const r = resolveInitialRoute();
      if (r !== state.route) setRoute(r, false);
    });

    // Theme & Language toggles
    $('btn-theme-toggle')?.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      savePreferences();
      applyTheme();
    });
    $('btn-lang-toggle')?.addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      savePreferences();
      applyI18n();
    });

    // Quick jumps
    $('btn-jump-agents')?.addEventListener('click', () => setRoute('agents'));
    $('btn-jump-cli')?.addEventListener('click', () => setRoute('cli'));

    // Modal triggers
    $('btn-open-license')?.addEventListener('click', () => openModal());
    $('btn-hero-buy')?.addEventListener('click', () => openModal('core'));
    $('btn-pack-unlock')?.addEventListener('click', () => openModal('core'));
    $('btn-close-modal')?.addEventListener('click', closeModal);
    $('license-modal')?.addEventListener('click', (e) => {
      if (e.target === $('license-modal')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
    $('btn-cert-goto-pack')?.addEventListener('click', () => {
      closeModal();
      setRoute('cli');
      $('pro-pack-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Pricing tier buttons
    document.querySelectorAll('[data-buy-tier]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.getAttribute('data-buy-tier')));
    });
    document.querySelectorAll('#modal-tier-group [data-modal-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.modalTier = btn.getAttribute('data-modal-tier');
        renderModalCheckoutSection();
      });
    });
    document.querySelectorAll('#modal-route-pills [data-route-pay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.modalRail = btn.getAttribute('data-route-pay');
        renderModalCheckoutSection();
      });
    });

    // Org Config inputs
    $('cfg-company')?.addEventListener('input', (e) => {
      state.org.company = e.target.value;
      refreshAllOrgOutputs();
    });
    $('cfg-prefix')?.addEventListener('input', (e) => {
      const cleaned = sanitizePrefix(e.target.value);
      e.target.value = cleaned;
      state.org.prefix = cleaned;
      const valid = isValidPrefix(cleaned);
      e.target.classList.toggle('is-invalid', !valid);
      $('cfg-prefix-error')?.classList.toggle('hidden', valid);
      if ($('cfg-prefix-state')) {
        $('cfg-prefix-state').textContent = valid ? 'OK' : 'INVALID';
        $('cfg-prefix-state').style.color = valid ? 'var(--emerald-text)' : 'var(--danger-text)';
      }
      refreshAllOrgOutputs();
    });
    $('cfg-budget')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      if (Number.isFinite(v) && v >= 0) {
        state.org.fixedBudgetCny = Math.min(50000, v);
        refreshAllOrgOutputs();
      }
    });
    $('cfg-preset')?.addEventListener('change', (e) => {
      if (PRESETS[e.target.value]) {
        state.org.preset = e.target.value;
        refreshAllOrgOutputs();
      }
    });
    document.querySelectorAll('[data-market]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.org.market = btn.getAttribute('data-market');
        syncFormInputsFromState();
        refreshAllOrgOutputs();
      });
    });
    document.querySelectorAll('[data-mins]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.org.dailyMins = Number(btn.getAttribute('data-mins'));
        syncFormInputsFromState();
        refreshAllOrgOutputs();
      });
    });
    $('cfg-mins-range')?.addEventListener('input', (e) => {
      state.org.dailyMins = Number(e.target.value);
      syncFormInputsFromState();
      refreshAllOrgOutputs();
    });
    document.querySelectorAll('#cfg-tools-group input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const selected = Array.from(document.querySelectorAll('#cfg-tools-group input[type="checkbox"]:checked')).map((x) => x.value);
        if (selected.length === 0) {
          cb.checked = true;
          showToast(state.lang === 'zh' ? '请至少保留一个 AI 工具栈' : 'Select at least one AI tool');
          return;
        }
        state.org.tools = selected;
        syncFormInputsFromState();
        refreshAllOrgOutputs();
      });
    });

    // Agents view export button
    $('btn-export-agents-pack')?.addEventListener('click', () => {
      if (!state.isPro) {
        openModal('core');
        return;
      }
      const prefix = getActivePrefix().toLowerCase();
      downloadFile(`${prefix}-agents-01-to-06.md`, generateAgentsMarkdownPack(), 'text/markdown;charset=utf-8');
    });

    // Conflict lock simulator
    $('conflict-a')?.addEventListener('change', renderConflictResult);
    $('conflict-b')?.addEventListener('change', renderConflictResult);
    document.querySelectorAll('.preset-pill[data-pair]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [pa, pb] = btn.getAttribute('data-pair').split('|');
        if ($('conflict-a')) $('conflict-a').value = pa;
        if ($('conflict-b')) $('conflict-b').value = pb;
        renderConflictResult();
      });
    });

    // CLI tabs & copy buttons
    document.querySelectorAll('#cli-tabs [data-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedCli = btn.getAttribute('data-cmd');
        renderCliTerminal();
      });
    });
    $('btn-copy-cli')?.addEventListener('click', () => {
      copyText(buildCliPayload(state.selectedCli).cmd);
    });
    $('btn-copy-sha')?.addEventListener('click', () => copyText(RELEASE_MANIFEST.sha256));
    $('btn-copy-verify-cmd')?.addEventListener('click', () => copyText('shasum -a 256 -c SHA256SUMS.txt'));

    // Pro Pack tabs & downloads
    document.querySelectorAll('#pack-tabs [data-file]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedPackFile = btn.getAttribute('data-file');
        renderProPack();
      });
    });
    $('btn-dl-current-file')?.addEventListener('click', () => {
      if (!state.isPro) return openModal('core');
      const files = generateCustomizedFiles();
      const content = files[state.selectedPackFile] || '';
      const mime = state.selectedPackFile.endsWith('.json')
        ? 'application/json;charset=utf-8'
        : state.selectedPackFile.endsWith('.sh')
        ? 'text/x-shellscript;charset=utf-8'
        : 'text/markdown;charset=utf-8';
      downloadFile(state.selectedPackFile, content, mime);
    });
    $('btn-copy-current-file')?.addEventListener('click', () => {
      if (!state.isPro) return openModal('core');
      const files = generateCustomizedFiles();
      copyText(files[state.selectedPackFile] || '');
    });
    $('btn-dl-bundle-json')?.addEventListener('click', () => {
      if (!state.isPro) return openModal('core');
      const files = generateCustomizedFiles();
      const bundle = {
        product: PRODUCT_ID,
        version: '1.0.0',
        generated_at: new Date().toISOString(),
        company: getActiveCompany(),
        task_prefix: getActivePrefix(),
        files: {
          ...files,
          'agents/01-to-06-combined.md': generateAgentsMarkdownPack(),
        },
      };
      downloadFile(`${getActivePrefix().toLowerCase()}-opc-bundle.json`, JSON.stringify(bundle, null, 2) + '\n', 'application/json;charset=utf-8');
    });

    // License activation form
    $('license-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const token = $('input-license-token')?.value || '';
      const email = $('input-license-email')?.value || '';
      const feedback = $('license-feedback');
      const submitBtn = $('btn-verify-license');

      if (feedback) feedback.classList.add('hidden');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const verified = await verifyAosLicense(token, email);
        state.isPro = true;
        state.license = verified;
        try {
          localStorage.setItem(
            STORAGE_KEYS.license,
            JSON.stringify({ token: verified.token, email: verified.email })
          );
        } catch {
          // ignore storage failure
        }
        renderLicenseUi();
        renderAgentsView();
        renderProPack();
        showToast(state.lang === 'zh' ? 'AOS1. 授权校验通过，已解锁全部 Pro 交付能力。' : 'AOS1. license verified. All Pro generators unlocked.');
      } catch (err) {
        state.isPro = false;
        state.license = null;
        if (feedback) {
          feedback.className = 'inline-feedback is-error';
          feedback.textContent = err instanceof Error ? err.message : String(err);
          feedback.classList.remove('hidden');
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    $('btn-deactivate-license')?.addEventListener('click', () => {
      state.isPro = false;
      state.license = null;
      try {
        localStorage.removeItem(STORAGE_KEYS.license);
      } catch {
        // ignore
      }
      if ($('input-license-token')) $('input-license-token').value = '';
      renderLicenseUi();
      renderAgentsView();
      renderProPack();
      showToast(state.lang === 'zh' ? '已解除本机授权绑定' : 'License deactivated on this device');
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent fail when SW unavailable
      });
    });
  }

  // =========================================================================
  // Boot
  // =========================================================================
  async function boot() {
    loadPreferences();
    syncExternalLinks();
    syncFormInputsFromState();
    renderManifestList();
    bindEvents();
    applyTheme();
    setRoute(resolveInitialRoute(), false);
    applyI18n();
    await restoreSavedLicense();
    renderLicenseUi();
    renderAgentsView();
    renderProPack();
    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
