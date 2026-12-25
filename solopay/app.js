/* SoloPay & LaunchKit v1.0 — Commercial Zero-Dependency ES6+ Workbench
 * SoloForge Labs (https://solopay.soloforgelabs.com)
 * IMPORTANT: Lemon Squeezy stopped new seller signups on 2026-11-16
 * and will shut down existing stores & renewals on 2027-03-31.
 */

'use strict';

const APP_CONFIG = (typeof window !== 'undefined' && window.SOLOPAY_CONFIG)
  ? window.SOLOPAY_CONFIG
  : Object.freeze({
    productId: 'solopay-launchkit',
    productName: 'SoloPay & LaunchKit',
    version: '1.0.0',
    companyName: 'SoloForge Labs',
    supportEmail: 'support@soloforgelabs.com',
    siteUrl: 'https://solopay.soloforgelabs.com',
    fxRateUsdToCny: 7.20,
    verifyEndpoint: '',
    checkoutUrls: Object.freeze({
      mianbaoduo: '',
      wechat_merchant: '',
      polar: '',
      creem: '',
    }),
    pricing: Object.freeze({
      cn: Object.freeze({ amount: 69, currency: 'CNY', symbol: '¥', label: '¥69' }),
      global: Object.freeze({ amount: 29, currency: 'USD', symbol: '$', label: '$29' }),
    }),
    publicKeyJwk: null,
  });

const FX_RATE_USD_TO_CNY = 7.20;

const PAYMENT_CHANNELS = [
  {
    id: 'mianbaoduo',
    market: 'cn',
    currency: 'CNY',
    name: '面包多',
    nameEn: 'Mianbaoduo',
    feeRate: 0.07,
    fixedFee: 0,
    fxRate: 0,
    recommended: true,
    stageBadge: '冷启动推荐',
    stageBadgeEn: 'Cold Start Pick',
    feeBreakdown: '平台 6.0% + 提现 1.0%',
    feeBreakdownEn: '6.0% platform + 1.0% payout',
  },
  {
    id: 'xiaobot',
    market: 'cn',
    currency: 'CNY',
    name: '小报童',
    nameEn: 'Xiaobot',
    feeRate: 0.156,
    fixedFee: 0,
    fxRate: 0,
    recommended: false,
    stageBadge: '专栏内容库',
    stageBadgeEn: 'Column Vault',
    feeBreakdown: '平台 15.0% + 通道 0.6%',
    feeBreakdownEn: '15.0% platform + 0.6% rail',
  },
  {
    id: 'isv_pay',
    market: 'cn',
    currency: 'CNY',
    name: '合规官方 ISV 直清',
    nameEn: 'Official ISV Direct',
    feeRate: 0.01,
    fixedFee: 0,
    fxRate: 0,
    recommended: false,
    stageBadge: '进阶独立站',
    stageBadgeEn: 'Indie Site Step-up',
    feeBreakdown: '官方直清约 1.0%（需域名备案）',
    feeBreakdownEn: '1.0% official clearing (ICP required)',
  },
  {
    id: 'wechat_merchant',
    market: 'cn',
    currency: 'CNY',
    name: '个体户 + 微信/支付宝特约商户',
    nameEn: 'Sole Prop + WeChat/Alipay Direct',
    feeRate: 0.006,
    fixedFee: 0,
    fxRate: 0,
    recommended: true,
    stageBadge: '成熟终态推荐',
    stageBadgeEn: 'Mature Optimal',
    feeBreakdown: '官方特约费率 0.6%（月销≤10万免VAT）',
    feeBreakdownEn: '0.6% direct merchant (VAT exempt ≤¥100k/mo)',
  },
  {
    id: 'polar',
    market: 'gl',
    currency: 'USD',
    name: 'Polar.sh (MoR)',
    nameEn: 'Polar.sh (MoR)',
    feeRate: 0.055,
    fixedFee: 0.40,
    fxRate: 0.003,
    recommended: true,
    stageBadge: '开发者首选 MoR',
    stageBadgeEn: 'Dev First MoR',
    feeBreakdown: '基础 4.0% + 国际卡/税务缓冲 1.5% + $0.40 + 0.3% 结汇',
    feeBreakdownEn: '4.0% base + 1.5% intl/tax + $0.40 + 0.3% FX',
  },
  {
    id: 'creem',
    market: 'gl',
    currency: 'USD',
    name: 'Creem (MoR)',
    nameEn: 'Creem (MoR)',
    feeRate: 0.049,
    fixedFee: 0.40,
    fxRate: 0.003,
    recommended: true,
    stageBadge: '轻量平价 MoR',
    stageBadgeEn: 'Low-Fee MoR',
    feeBreakdown: '综合扣率 4.9% + $0.40 + 0.3% 结汇',
    feeBreakdownEn: '4.9% effective + $0.40 + 0.3% FX',
  },
  {
    id: 'paddle',
    market: 'gl',
    currency: 'USD',
    name: 'Paddle (MoR)',
    nameEn: 'Paddle (MoR)',
    feeRate: 0.050,
    fixedFee: 0.50,
    fxRate: 0.003,
    recommended: false,
    stageBadge: 'B2B 强发票',
    stageBadgeEn: 'B2B Invoicing',
    feeBreakdown: '全包 5.0% + $0.50 + 0.3% 结汇',
    feeBreakdownEn: '5.0% all-in + $0.50 + 0.3% FX',
  },
  {
    id: 'stripe_llc',
    market: 'gl',
    currency: 'USD',
    name: '美国 LLC + Mercury + Stripe',
    nameEn: 'US LLC + Mercury + Stripe + Tax',
    feeRate: 0.049,
    fixedFee: 0.30,
    fxRate: 0.003,
    annualMaintenanceUsd: 400,
    recommended: false,
    stageBadge: '高流水进阶',
    stageBadgeEn: 'MRR > $5k Scale',
    feeBreakdown: '2.9% + 国际卡 1.5% + Tax 0.5% + $0.30 + 0.3% 结汇',
    feeBreakdownEn: '2.9% + 1.5% intl + 0.5% Tax + $0.30 + 0.3% FX',
  },
];

const PRESETS = {
  l1: { priceCn: 69, priceGl: 29, label: 'L1' },
  l2: { priceCn: 299, priceGl: 99, label: 'L2' },
  l3: { priceCn: 1999, priceGl: 499, label: 'L3' },
};

const CHECKLIST_GROUPS = [
  {
    id: 'product',
    title: '产品与定价准备',
    titleEn: 'Product & Pricing',
    items: [
      { id: 'p1', priority: 'P0', scope: 'ALL', title: '明确免费引流层与 Pro 买断层的价值边界', titleEn: 'Define clear Free hook vs Pro one-time value boundary', hint: '免费版解决算账与评估，Pro 版交付审计报告与独立法务页', hintEn: 'Free calculates & checks; Pro delivers legal HTML & audit exports' },
      { id: 'p2', priority: 'P0', scope: 'ALL', title: '核验双轨 PPP 定价（如国内 ¥69 / 出海 $29）', titleEn: 'Verify dual-track PPP pricing (e.g. ¥69 CN / $29 Global)', hint: '避免直接汇率硬折算损伤国内付费转化率', hintEn: 'Avoid raw FX conversion hurting domestic conversion' },
      { id: 'p3', priority: 'P0', scope: 'ALL', title: '验证零外部 CDN 硬依赖与离线 PWA 正常加载', titleEn: 'Verify zero external CDN deps & offline PWA load', hint: '断网或弱网环境下核心界面与测算功能仍立即可用', hintEn: 'Core workbench renders cleanly offline with zero third-party CDNs' },
      { id: 'p4', priority: 'P1', scope: 'ALL', title: '完成 375px 移动端与桌面端响应式视觉回归', titleEn: 'Audit responsive layout across 375px mobile & desktop', hint: '确保表格可流畅横向滑动、弹窗不溢出视口', hintEn: 'Tables scroll smoothly and modals fit comfortably' },
      { id: 'p5', priority: 'P1', scope: 'ALL', title: '核验 BYOK Key 仅留客户端、零服务器中转', titleEn: 'Verify BYOK API keys stay client-side only', hint: '默认仅存当前内存，用户勾选后才写入 localStorage', hintEn: 'Default memory-only unless user opts in locally' },
      { id: 'p6', priority: 'P1', scope: 'ALL', title: '准备 3 张高对比度产品截图与 OG 分享卡片', titleEn: 'Prepare 3 crisp product screenshots & OG social card', hint: '覆盖测算台、现金流交叉图与独立法务页生成界面', hintEn: 'Highlight calculator, cashflow chart, and legal HTML builder' },
    ],
  },
  {
    id: 'payment',
    title: '双轨收款与回款接入',
    titleEn: 'Dual-Track Payment Rails',
    items: [
      { id: 'r1', priority: 'P0', scope: 'GL', title: '避坑核查：确认未接入 Lemon Squeezy 新开户', titleEn: 'Compliance check: zero Lemon Squeezy new onboarding', hint: '2026-11-16 已停新，2027-03-31 彻底停服清退', hintEn: 'Closed signups 2026-11-16; sunset scheduled 2027-03-31' },
      { id: 'r2', priority: 'P0', scope: 'CN', title: '国内冷启动配置面包多商品页（费率 7.0%）', titleEn: 'Configure Mianbaoduo digital listing (7.0% fee)', hint: '支持个人快速开卖，写明授权码发送时效', hintEn: 'Day-1 domestic sales with clear license delivery note' },
      { id: 'r3', priority: 'P0', scope: 'GL', title: '出海开通 Polar.sh 或 Creem MoR 商品与 Webhook', titleEn: 'Set up Polar.sh or Creem MoR product & webhooks', hint: '启用全球 VAT 自动代征代缴及签名授权码发放', hintEn: 'Enable global VAT handling and signed key issuance' },
      { id: 'r4', priority: 'P0', scope: 'GL', title: '绑定万里汇 / 派安盈 USD 提现账户（核对 0.3% 结汇）', titleEn: 'Link WorldFirst/Payoneer USD payout (0.3% FX)', hint: '提前确认收款主体实名与提现路径一致', hintEn: 'Confirm beneficiary name matches merchant account' },
      { id: 'r5', priority: 'P1', scope: 'CN', title: '规划流水稳定后升级个体户 + 微信/支付宝特约商户', titleEn: 'Plan upgrade to Sole Prop + direct WeChat/Alipay', hint: '将国内综合费率从 7.0% 降至 0.6%', hintEn: 'Cut domestic rail fees from 7.0% down to 0.6%' },
      { id: 'r6', priority: 'P1', scope: 'ALL', title: '双轨各完成 1 笔真实订单、发码与退款演练', titleEn: 'Execute 1 real test order, activation & refund per rail', hint: '确保账单描述清晰、发票收据与客服回信完整闭环', hintEn: 'Verify receipt descriptor, invoice, and key activation' },
    ],
  },
  {
    id: 'compliance',
    title: 'MoR KYC 合规与法务',
    titleEn: 'MoR KYC Compliance & Legal',
    items: [
      { id: 'c1', priority: 'P0', scope: 'GL', title: '上线独立可访问 Privacy Policy 页面（含 BYOK 说明）', titleEn: 'Publish standalone Privacy Policy (local & BYOK terms)', hint: 'MoR KYC 审核必查项，需含有效联系邮箱', hintEn: 'Mandatory for MoR review with valid support email' },
      { id: 'c2', priority: 'P0', scope: 'GL', title: '上线独立可访问 Terms of Service 页面（含许可范围）', titleEn: 'Publish standalone Terms of Service (license scope)', hint: '明确买断授权边界、禁倒卖与估算免责条款', hintEn: 'State personal/business license bounds & disclaimers' },
      { id: 'c3', priority: 'P0', scope: 'GL', title: '上线清晰 Refund Policy 页面（例如 14 天公平退款）', titleEn: 'Publish clear Refund Policy (e.g. 14-day fair guarantee)', hint: '有效降低国际卡拒付率，加速 MoR 审核通过', hintEn: 'Reduces chargebacks and speeds up MoR approval' },
      { id: 'c4', priority: 'P0', scope: 'CN', title: '确认国内域名 ICP 备案状态（接官方 ISV 必需）', titleEn: 'Verify ICP filing status before CN ISV direct pay', hint: '未备案域名优先使用面包多托管结算页', hintEn: 'Use hosted checkout until ICP filing completes' },
      { id: 'c5', priority: 'P1', scope: 'GL', title: '排查文案不含夸大收益或风控敏感承诺', titleEn: 'Audit copy for exaggerated revenue or risky claims', hint: '避免“稳赚不赔 / guaranteed profit”等触发拒审词汇', hintEn: 'Remove guaranteed-income language flagged by MoR' },
      { id: 'c6', priority: 'P1', scope: 'ALL', title: '测试 support@ 支持邮箱收发与标准回复模板', titleEn: 'Verify support@ inbox & canned reply workflows', hint: '保障 48 小时内响应退款与授权码咨询', hintEn: 'Ensure <48h SLA for billing and license inquiries' },
    ],
  },
  {
    id: 'launch',
    title: '国内外首发增长渠道',
    titleEn: 'Dual-Market Launch Channels',
    items: [
      { id: 'l1', priority: 'P0', scope: 'CN', title: '定稿小红书图文分镜（避坑痛点 + 费率对比首图）', titleEn: 'Finalize Xiaohongshu carousel (fee chart cover)', hint: '突出 2026 Lemon Squeezy 关停与真实净到手差额', hintEn: 'Lead with 2026 Lemon Squeezy warning & net math' },
      { id: 'l2', priority: 'P0', scope: 'CN', title: '定稿即刻 / V2EX / 公众号深度算账分享内容', titleEn: 'Finalize Jike / V2EX / WeChat deep-dive launch post', hint: '公开透明计算公式与零服务器负债静态架构', hintEn: 'Share transparent formulas and $0 hosting design' },
      { id: 'l3', priority: 'P0', scope: 'GL', title: '备好 Product Hunt Tagline、Gallery 5 图与首评', titleEn: 'Prepare Product Hunt tagline, 5 slides & Maker Comment', hint: 'Tagline ≤ 60 字符，首评讲清楚为何坚持买断制', hintEn: 'Tagline ≤ 60 chars; explain no-subscription ethos' },
      { id: 'l4', priority: 'P1', scope: 'GL', title: '撰写 Hacker News Show HN 纯技术分享帖', titleEn: 'Draft technical Hacker News Show HN post', hint: '聚焦 Web Crypto 离线验签与零外部依赖工程实践', hintEn: 'Highlight Web Crypto offline verification & zero deps' },
      { id: 'l5', priority: 'P1', scope: 'GL', title: '排期 Reddit r/SideProject 9:1 故事与 X 5-Tweet Thread', titleEn: 'Schedule Reddit 9:1 story & X 5-Tweet thread', hint: '附真实净率对比图，控制每条推文 ≤ 280 字符', hintEn: 'Attach net-rate visual and enforce 280-char limit' },
      { id: 'l6', priority: 'P0', scope: 'ALL', title: '完成最终发布复核与人工放行确认后对外上线', titleEn: 'Complete final launch sign-off before going live', hint: '确认收银外链、法务页 HTTP 200 与授权码实测全通', hintEn: 'Confirm live checkout, legal HTTP 200 & key verify pass' },
    ],
  },
];

const ALLOWED_CHANNELS = new Set([
  'polar', 'creem', 'paddle', 'mianbaoduo', 'wechat_merchant',
  'isv_pay', 'xiaobot', 'stripe_llc', 'direct',
]);
const ALLOWED_TIERS = new Set(['pro', 'bundle', 'team']);
const ROUTE_LABELS = {
  mianbaoduo: { zh: '面包多收银台 (¥69)', en: 'Mianbaoduo Checkout (¥69)', price: '¥69' },
  wechat_merchant: { zh: '微信特约商户 (¥69)', en: 'WeChat Direct Merchant (¥69)', price: '¥69' },
  polar: { zh: 'Polar.sh MoR ($29)', en: 'Polar.sh MoR ($29)', price: '$29' },
  creem: { zh: 'Creem MoR ($29)', en: 'Creem MoR ($29)', price: '$29' },
};

const STORAGE_KEYS = {
  theme: 'solopay_launchkit_theme_v1',
  lang: 'solopay_launchkit_lang_v1',
  workspaces: 'solopay_launchkit_workspaces_v1',
  legacyChecklist: 'solopay_launchkit_checklist_v1',
  license: 'solopay_launchkit_license_v2',
  byok: 'solopay_launchkit_byok_v1',
};

const I18N = {
  zh: {
    skipToContent: '跳至主内容',
    navCalculator: '收款测算',
    navChecklist: '首发工作区',
    navGenerator: '文案与法务',
    navPricing: '定价与问答',
    upgradePill: '升级 Pro · ¥69',
    proPill: 'PRO',
    lsAlertTitle: '2026 行业收款避坑公告：Lemon Squeezy 停止新开户并排期关停',
    lsAlertBody: 'Lemon Squeezy 已于 2026-11-16 关闭新卖家注册，并将于 2027-03-31 彻底停止旧店铺交易与订阅续费。请出海开发者优先选用 Polar.sh、Creem 或 Paddle。',
    lsAlertTag: '停止接入 · 建议迁移',
    heroBadge: 'v1.0 正式版 · 100% 离线精确测算',
    calcTitle: '2026 双轨收款净到手与现金流模拟台',
    calcSubtitle: '横向拆解国内 4 大通道与出海 4 大通道的交易扣费、单笔固定费、0.3% 结汇损耗与退款拒付压力，模拟 12 个月累计净现金流与主体维护临界交叉点。',
    presetLabel: '快捷加载 PPP 定价阶梯',
    kpiBestCn: '国内最优净到手率',
    kpiBestGl: '出海 MoR 最优净到手',
    kpiBreakeven: '固定成本回本单数',
    kpiRetention: '预期实际留存 / 红线',
    labelSales: '预期月销量 (单)',
    unitOrders: '单',
    labelMarket: '通道筛选',
    filterAll: '全部 (8)',
    filterCn: '国内 (4)',
    filterGl: '出海 (4)',
    refundSliderLabel: '退款 / 拒付压力测试滑块',
    syncFxBtn: '按 7.20 同步对标价',
    shareCalcBtn: '复制测算分享链接',
    cashflowTitle: '12 个月累计净现金流与美国 LLC ($400/年) 临界交叉图',
    cashflowSub: '直观对比 Polar.sh、Creem 与「美国 LLC + Stripe (含 $400/年主体维护摊销)」在当前客单价与销量下的 12 个月累计净留存',
    chartTitle: '8 大通道基准净到手率横向对比',
    chartSub: '标准单笔口径（不含退款滑块）：已计入平台费率、国际卡/税务缓冲、单笔固定费及 0.3% 跨境结汇损耗',
    chartUnit: '基准越高越优',
    tableTitle: '8 大收款通道全量费用拆解表',
    tableSub: '参数与 SoloForge Labs 2026 官方财务口径精确一致；基础费率列不受退款压力滑块影响，确保对账基准不变',
    exportCsv: '导出 CSV',
    exportCfoLocked: 'CFO 审计报告 (.md) · Pro',
    exportCfoUnlocked: 'CFO 审计报告 (.md)',
    printPdf: '打印 / PDF',
    thChannel: '通道与阶段推荐',
    thGross: '客单价',
    thChannelFee: '交易扣费',
    thFixedFee: '单笔固定',
    thFxFee: '结汇损耗',
    thNet: '基准净到手',
    thNetRate: '净到手率',
    thRetained: '含退款预期实留',
    thMonthlyNet: '预期月净回款',
    thBreakeven: '回本单数',
    llcFootnote: '说明：stripe_llc（美国 LLC + Mercury + Stripe + Tax）严禁个人裸连，通常建议月流水超过 $5,000 后再考虑迁移；「预期月净回款」副行已扣减 $33.33/月（$400/年）主体维护成本摊销。',
    checkBadge: '多项目工作区 · 浏览器本地持久化',
    checkTitle: '独立产品双轨首发准备度工作区',
    checkSubtitle: '按项目独立管理 4 大阶段 24 项双轨上线检查单，内置 P0 阻断门禁加权评分、行内备注与 Pro 专属 JSON 备份恢复。',
    exportCheckMd: '导出报告 (.md)',
    exportWorkspaceJsonLocked: '备份工作区 (.json) · Pro',
    exportWorkspaceJsonUnlocked: '备份工作区 (.json)',
    importWorkspaceJsonLocked: '导入恢复 · Pro',
    importWorkspaceJsonUnlocked: '导入恢复 (.json)',
    activeProjectLabel: '当前项目',
    projNew: '+ 新建项目',
    projRename: '重命名',
    projDelete: '删除',
    resetChecklist: '重置当前',
    btnSave: '保存',
    btnCancel: '取消',
    overallProgress: '上线门禁加权就绪度（P0 权重 ×3，P1 权重 ×1）',
    cFilterAll: '全部',
    cFilterTodo: '未完成',
    cFilterDone: '已完成',
    cFilterP0: '仅 P0',
    genBadge: '3 种调性 × 8 大渠道 + 独立法务网页',
    byokChip: '可选 BYOK 直连增强',
    genTitle: '多平台首发文案与 MoR 独立法务生成器',
    genSubtitle: '一次录入产品参数，按三种高转化调性裂变 8 大国内外渠道文案；Pro 专属一键生成并下载 3 个独立可用的 MoR KYC 过审法务 HTML 网页。',
    exportBundleLocked: '导出全部 Bundle (.md/.json) · Pro',
    exportBundleUnlocked: '导出全部 Bundle (.md/.json)',
    genInputTitle: '产品与法务参数',
    fillSample: '恢复默认值',
    toneLabel: '文案切入调性',
    toneData: '数据算账',
    toneStory: '踩坑故事',
    toneGeek: '极客架构',
    fProdName: '产品名称',
    fEntity: '主体 / 品牌名 (法务页用)',
    fTagline: '一句话卖点 (Pitch)',
    fAudience: '目标人群',
    fPriceCn: '国内定价',
    fPriceGl: '出海定价',
    fDomain: '产品域名 / 网址',
    fRefundDays: '退款天数',
    fProof: '差异化证据 / 避坑亮点',
    fEmail: '支持邮箱 (法务页与收款用)',
    btnGenerate: '重新生成全部文案与法务页',
    byokTitle: 'BYOK AI 直连润色（可选 · OpenAI 兼容）',
    byokNotice: '浏览器直连你自己的 API Endpoint，SoloForge Labs 不经手、不存储任何 Key，默认仅保留于当前内存会话。',
    byokPersist: '仅在本机浏览器 localStorage 记住 Key',
    btnByokRun: '用 BYOK AI 润色当前渠道文案',
    outLegalPages: '独立法务网页',
    btnCopy: '复制当前',
    btnDownloadMd: '下载 .md',
    gateTitle: '解锁 MoR 过审独立法务网页生成器',
    gateBody: '升级至 LaunchKit Pro（¥69 买断 / $29 One-time），一键将你的产品名、主体名、域名、支持邮箱与退款天数注入生成 3 份独立 HTML 合规网页（privacy.html / terms.html / refund.html）及全量 Bundle 导出。',
    gateBtn: '查看购买选项 / 激活 Pro',
    pricingBadge: '透明买断制 · 拒绝无限订阅税',
    pricingTitle: '一次买断，永久赋能你的独立商业化闭环',
    pricingSubtitle: '按购买力平价（PPP）提供国内 ¥69 与出海 $29 双轨买断定价，无隐藏续费、无账号锁定，ECDSA P-256 离线公钥永久可用。',
    tierFreeName: '社区基础版',
    tierFreeDesc: '适合正在算账评估、规划首个产品的独立开发者。',
    tierFreeCycle: '永久免费 · 无需注册',
    freeF1: '8 大国内外收款通道精确测算与 CSV 导出',
    freeF2: '退款/拒付滑块与 12 个月现金流动态 SVG 折线图',
    freeF3: '多项目首发检查单（24 项）与 .md 自检报告',
    freeF4: '3 调性 × 8 渠道首发文案单篇复制与下载',
    freeF5: '可选 BYOK 直连 AI 润色（零服务器中转）',
    btnUseFree: '立即使用免费工作台',
    recommendedTag: '独立创客首选',
    tierProName: 'LaunchKit Pro',
    tierProDesc: '直接交付可用于 MoR KYC 审核与商业发布的全套资产。',
    tierProCycle: '一次性买断 · 终身 v1.x 更新',
    proF1: '包含社区基础版全部能力与离线 PWA',
    proF2: 'MoR 过审独立法务网页生成器（privacy / terms / refund.html）',
    proF3: 'CFO 单笔经济与回款审计报告导出（.md + 打印 PDF）',
    proF4: '多项目工作区全量 JSON 备份导出与一键恢复',
    proF5: '8 渠道全量 Launch Bundle 一键打包导出（.md + .json）',
    proF6: 'ECDSA P-256 离线签名 License Key，14 天公平退款保障',
    btnBuyPro: '立即获取 LaunchKit Pro',
    trust1Title: '为什么坚持一次性买断制？',
    trust1Body: '零后端数据库、零 Token 转售成本、零服务器负债。我们无需靠月费绑架你，省下的运维成本全部让利为极简买断价。',
    trust2Title: '14 天公平退款保障',
    trust2Body: '购后 14 天内若功能不符合预期或存在严重兼容问题，发送订单号至 support@soloforgelabs.com 即可申请人工复核并原路退回。',
    trust3Title: 'ECDSA 非对称离线永久可用',
    trust3Body: '授权码采用浏览器原生 Web Crypto ECDSA P-256 公钥验签，即便未来断网或停止任何云服务，已签发的授权仍永久有效。',
    matrixTitle: '完整权益对比矩阵',
    matrixSub: '清晰透明的功能边界，所见即所得',
    matColFeature: '功能模块',
    faqTitle: '常见问题 (FAQ)',
    footerMission: '用确定性的 AI 系统与零边际成本微工具武装一人公司。',
    linkPrivacy: '隐私政策',
    linkTerms: '服务条款',
    linkRefund: '退款保障',
    footerNote: 'SoloPay & LaunchKit v1.0 · FX 1 USD = 7.20 CNY · 离线可用 · 数据仅存本地浏览器',
    modalTag: '双轨 PPP 买断制 · 终身 v1.x 更新',
    modalTitle: '升级 SoloPay & LaunchKit Pro',
    routeCnTitle: '国内买断轨道 (CNY)',
    oneTimeCn: '一次性',
    routeCnDesc: '解锁独立法务网页生成器、CFO 审计报告、工作区备份与全部 Bundle 导出。',
    routeGlTitle: '出海买断轨道 (USD)',
    routeGlDesc: '全球 MoR 自动处理 VAT/销售税并签发官方 ECDSA P-256 授权码。',
    modalLsNote: '注：因 Lemon Squeezy 已于 2026-11-16 关闭新卖家注册并将于 2027-03-31 停服，本产品出海收银仅支持 Polar.sh 与 Creem 等合规 MoR 通道。',
    licBoxTitle: '已有正式授权码？验证并激活 Pro',
    licInputLabel: '授权码 (License Key)',
    licEmailLabel: '购买邮箱（可选，用于绑定校验）',
    btnActivate: '验证并激活 Pro',
    btnDeactivate: '解除本机绑定',
  },
  en: {
    skipToContent: 'Skip to main content',
    navCalculator: 'Calculator',
    navChecklist: 'Workspace',
    navGenerator: 'Copy & Legal',
    navPricing: 'Pricing',
    upgradePill: 'Upgrade · $29',
    proPill: 'PRO',
    lsAlertTitle: '2026 Payment Notice: Lemon Squeezy Closed Signups & Sunset Scheduled',
    lsAlertBody: 'Lemon Squeezy closed new seller signups on 2026-11-16 and will discontinue existing store transactions & renewals on 2027-03-31. Please migrate to Polar.sh, Creem, or Paddle.',
    lsAlertTag: 'Sunset · Migrate',
    heroBadge: 'v1.0 Production · 100% Offline Engine',
    calcTitle: '2026 Dual-Track Net Payout & Cashflow Simulator',
    calcSubtitle: 'Break down 4 China & 4 Global payment rails with FX fees (0.3%), refund/chargeback stress testing, 12-month cumulative cashflow, and US LLC crossover modeling.',
    presetLabel: 'Load PPP Pricing Tier',
    kpiBestCn: 'Best CN Net Rate',
    kpiBestGl: 'Best Global MoR Net',
    kpiBreakeven: 'Break-Even Orders',
    kpiRetention: 'Expected Net / Cap',
    labelSales: 'Est. Monthly Sales',
    unitOrders: 'orders',
    labelMarket: 'Market Filter',
    filterAll: 'All (8)',
    filterCn: 'China (4)',
    filterGl: 'Global (4)',
    refundSliderLabel: 'Refund / Chargeback Stress Slider',
    syncFxBtn: 'Sync @ 7.20 FX',
    shareCalcBtn: 'Copy Share Link',
    cashflowTitle: '12-Month Cumulative Net Cashflow: MoR vs US LLC ($400/yr)',
    cashflowSub: 'Compare Polar.sh, Creem, and US LLC + Stripe (after $400/yr entity upkeep amortization) across months 1–12',
    chartTitle: 'Baseline Net Take-Home Rate (8 Rails)',
    chartSub: 'Standard per-order baseline (excluding refund stress slider): base rate, intl/tax buffer, fixed fee, and 0.3% FX settlement fee',
    chartUnit: 'Higher is better',
    tableTitle: 'Full 8-Channel Fee Breakdown',
    tableSub: 'Aligned precisely with SoloForge Labs 2026 financial specifications; baseline fee columns stay invariant for reconciliation',
    exportCsv: 'Export CSV',
    exportCfoLocked: 'CFO Audit Report (.md) · Pro',
    exportCfoUnlocked: 'CFO Audit Report (.md)',
    printPdf: 'Print / PDF',
    thChannel: 'Channel & Stage',
    thGross: 'Price',
    thChannelFee: 'Rail Fee',
    thFixedFee: 'Fixed',
    thFxFee: 'FX Fee',
    thNet: 'Baseline Net',
    thNetRate: 'Net Rate',
    thRetained: 'Post-Refund Net',
    thMonthlyNet: 'Monthly Net',
    thBreakeven: 'Break-Even',
    llcFootnote: 'Note: stripe_llc (US LLC + Mercury + Stripe + Tax) is NOT for personal accounts and generally recommended above $5,000 MRR. Monthly net sub-line deducts $33.33/mo ($400/yr) entity upkeep.',
    checkBadge: 'Multi-Project · Local Persistence',
    checkTitle: 'Dual-Track Launch Readiness Workspace',
    checkSubtitle: 'Manage 24 weighted launch checks per project with P0 release gate scoring, inline notes, and Pro JSON backup/restore.',
    exportCheckMd: 'Export (.md)',
    exportWorkspaceJsonLocked: 'Backup (.json) · Pro',
    exportWorkspaceJsonUnlocked: 'Backup (.json)',
    importWorkspaceJsonLocked: 'Restore · Pro',
    importWorkspaceJsonUnlocked: 'Restore (.json)',
    activeProjectLabel: 'Project',
    projNew: '+ New Project',
    projRename: 'Rename',
    projDelete: 'Delete',
    resetChecklist: 'Reset',
    btnSave: 'Save',
    btnCancel: 'Cancel',
    overallProgress: 'Weighted Gate Readiness (P0 ×3, P1 ×1)',
    cFilterAll: 'All',
    cFilterTodo: 'Todo',
    cFilterDone: 'Done',
    cFilterP0: 'P0 Only',
    genBadge: '3 Tones × 8 Channels + Legal HTML',
    byokChip: 'Optional BYOK AI',
    genTitle: '8-Channel Launch Copy & MoR Legal HTML Generator',
    genSubtitle: 'Generate platform-native launch assets across 3 tones and 8 channels. Pro unlocks 3 standalone KYC-ready HTML legal pages.',
    exportBundleLocked: 'Export Full Bundle (.md/.json) · Pro',
    exportBundleUnlocked: 'Export Full Bundle (.md/.json)',
    genInputTitle: 'Product & Legal Inputs',
    fillSample: 'Load Defaults',
    toneLabel: 'Copywriting Tone',
    toneData: 'Data & Math',
    toneStory: 'Builder Story',
    toneGeek: 'Tech Arch',
    fProdName: 'Product Name',
    fEntity: 'Legal Entity / Brand',
    fTagline: 'One-Line Pitch',
    fAudience: 'Target Audience',
    fPriceCn: 'China Price',
    fPriceGl: 'Global Price',
    fDomain: 'Domain / URL',
    fRefundDays: 'Refund Days',
    fProof: 'Proof Point / Edge',
    fEmail: 'Support Email',
    btnGenerate: 'Regenerate Copy & Legal Pages',
    byokTitle: 'BYOK AI Polish (Optional · OpenAI-compatible)',
    byokNotice: 'Connects directly from your browser to your endpoint. SoloForge Labs never handles or stores your API key.',
    byokPersist: 'Remember key locally in browser localStorage',
    btnByokRun: 'Polish Active Channel with BYOK AI',
    outLegalPages: 'Legal HTML Pages',
    btnCopy: 'Copy',
    btnDownloadMd: 'Download .md',
    gateTitle: 'Unlock Standalone MoR Legal HTML Generator',
    gateBody: 'Upgrade to LaunchKit Pro ($29 one-time / ¥69) to generate and download standalone privacy.html, terms.html, and refund.html customized to your brand plus full Launch Bundles.',
    gateBtn: 'View Checkout / Activate Pro',
    pricingBadge: 'Transparent One-Time Pricing',
    pricingTitle: 'Pay once, own your solo launch toolkit forever',
    pricingSubtitle: 'Fair PPP pricing (¥69 CN / $29 Global), zero recurring subscriptions, offline ECDSA P-256 license verification.',
    tierFreeName: 'Community Free',
    tierFreeDesc: 'For solo founders modeling rails and planning their next launch.',
    tierFreeCycle: 'Free forever · No signup',
    freeF1: '8 CN & Global payment rail calculator + CSV export',
    freeF2: 'Refund stress slider & 12-month SVG cashflow chart',
    freeF3: 'Multi-project 24-item launch checklist + .md report',
    freeF4: '3 tones × 8 channels copy generator & single download',
    freeF5: 'Optional zero-server BYOK AI polishing',
    btnUseFree: 'Open Free Workbench',
    recommendedTag: 'Best Value',
    tierProName: 'LaunchKit Pro',
    tierProDesc: 'Everything needed for MoR KYC approval & commercial launch.',
    tierProCycle: 'One-time payment · Lifetime v1.x updates',
    proF1: 'Everything in Community Free + Offline PWA',
    proF2: 'Standalone MoR Legal HTML Generator (3 files)',
    proF3: 'CFO Unit Economics Audit Report (.md + Print PDF)',
    proF4: 'Multi-project Workspace JSON Backup & Restore',
    proF5: 'Full 8-Channel Launch Bundle (.md + .json)',
    proF6: 'ECDSA P-256 offline license key & 14-day refund policy',
    btnBuyPro: 'Get LaunchKit Pro',
    trust1Title: 'Why One-Time Pricing?',
    trust1Body: 'Zero backend database, zero token resale overhead, zero server debt. Those savings go straight back to you.',
    trust2Title: '14-Day Fair Refund Policy',
    trust2Body: 'If Pro falls short within 14 days, email your order ID to support@soloforgelabs.com for review and refund.',
    trust3Title: 'Offline ECDSA P-256 Permanence',
    trust3Body: 'Licenses verify locally via Web Crypto P-256 public key signatures — valid offline forever with zero vendor lock-in.',
    matrixTitle: 'Feature Comparison Matrix',
    matrixSub: 'Transparent boundaries between Free and Pro',
    matColFeature: 'Capability',
    faqTitle: 'Frequently Asked Questions',
    footerMission: 'Arming solo builders with deterministic AI systems & zero-overhead tools.',
    linkPrivacy: 'Privacy',
    linkTerms: 'Terms',
    linkRefund: 'Refunds',
    footerNote: 'SoloPay & LaunchKit v1.0 · FX 1 USD = 7.20 CNY · Offline Ready · Local-First Storage',
    modalTag: 'Dual-Track PPP One-Time · Lifetime v1.x Updates',
    modalTitle: 'Upgrade to SoloPay & LaunchKit Pro',
    routeCnTitle: 'China Track (CNY)',
    oneTimeCn: 'one-time',
    routeCnDesc: 'Unlocks legal HTML generator, CFO audit reports, workspace JSON backup & full bundles.',
    routeGlTitle: 'Global Track (USD)',
    routeGlDesc: 'Global MoR handles VAT/sales tax and issues official ECDSA P-256 license keys.',
    modalLsNote: 'Note: Lemon Squeezy stopped new signups on 2026-11-16 and shuts down on 2027-03-31. Checkout supports compliant MoR alternatives Polar.sh & Creem only.',
    licBoxTitle: 'Have a License Key? Verify & Activate Pro',
    licInputLabel: 'License Key',
    licEmailLabel: 'Purchase Email (optional binding check)',
    btnActivate: 'Verify & Activate Pro',
    btnDeactivate: 'Unbind Device',
  },
};

/* ---------- Application State ---------- */
const state = {
  theme: 'dark',
  lang: 'zh',
  tab: 'calculator',
  marketFilter: 'all',
  checkFilter: 'all',
  outTab: 'xiaohongshu',
  tone: 'data',
  legalDoc: 'privacy',
  priceCn: 69,
  priceGl: 29,
  sales: 100,
  fixedCostCn: 120,
  fixedCostGl: 16,
  refundRatePct: 0,
  workspaces: [],
  activeProjectId: '',
  collapsedGroups: {},
  expandedNotes: {},
  drawerMode: null,
  licenseKey: '',
  licenseEmail: '',
  licensePayload: null,
  licenseVerifyMode: '',
  isPro: false,
  outputs: {},
  tweetItems: [],
  legalHtmlMap: {},
  selectedOrderRoute: 'polar',
  cashflowData: null,
};

/* ---------- Utilities ---------- */
function $(id) {
  return document.getElementById(id);
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtMoney(val, currency = 'CNY') {
  const num = Number.isFinite(val) ? val : 0;
  const symbol = currency === 'CNY' ? '¥' : '$';
  return `${symbol}${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function fmtCompactMoney(val, currency = 'USD') {
  const num = Number.isFinite(val) ? val : 0;
  const symbol = currency === 'CNY' ? '¥' : '$';
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';
  if (abs >= 1000000) return `${sign}${symbol}${(abs / 1000000).toFixed(1)}M`;
  if (abs >= 1000) return `${sign}${symbol}${(abs / 1000).toFixed(1)}k`;
  return `${sign}${symbol}${Math.round(abs)}`;
}

function fmtPct(rate) {
  return `${(rate * 100).toFixed(2)}%`;
}

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
}

function showToast(message, type = 'info') {
  const stack = $('toast-stack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    setTimeout(() => el.remove(), 220);
  }, 3000);
}

function downloadFile(filename, content, mime = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(successMsg || (state.lang === 'zh' ? '已复制到剪贴板' : 'Copied to clipboard'), 'success');
  } catch {
    showToast(state.lang === 'zh' ? '复制失败，请手动选中复制' : 'Copy failed; please copy manually', 'error');
  }
}

/* ---------- ECDSA P-256 SLK1 License Verification ---------- */
function base64urlToBytes(str) {
  if (typeof str !== 'string' || !str.length || !/^[A-Za-z0-9_-]+$/.test(str)) {
    throw new Error('INVALID_BASE64URL');
  }
  const mod = str.length % 4;
  if (mod === 1) throw new Error('INVALID_BASE64URL_LENGTH');
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + (mod === 0 ? '' : '='.repeat(4 - mod));
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

async function sha256HexPrefix8(text) {
  const bytes = new TextEncoder().encode(String(text).trim().toLowerCase());
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('').slice(0, 8);
}

async function verifyLicenseOffline(rawKey, rawEmail) {
  const licenseKey = String(rawKey || '').trim();
  const email = String(rawEmail || '').trim().toLowerCase();

  if (!window.crypto || !window.crypto.subtle) {
    return { valid: false, reason: 'WEB_CRYPTO_UNAVAILABLE' };
  }
  const jwk = APP_CONFIG.publicKeyJwk;
  if (!jwk || typeof jwk !== 'object' || jwk.kty !== 'EC' || jwk.crv !== 'P-256' || !jwk.x || !jwk.y) {
    return { valid: false, reason: 'MISSING_PUBLIC_KEY' };
  }
  if (Object.prototype.hasOwnProperty.call(jwk, 'd')) {
    return { valid: false, reason: 'INVALID_PUBLIC_KEY_CONFIG' };
  }

  const parts = licenseKey.split('.');
  if (parts.length !== 3 || parts[0] !== 'SLK1') {
    return { valid: false, reason: 'INVALID_TOKEN_FORMAT' };
  }

  let payloadBytes;
  let sigBytes;
  try {
    payloadBytes = base64urlToBytes(parts[1]);
    sigBytes = base64urlToBytes(parts[2]);
  } catch {
    return { valid: false, reason: 'INVALID_BASE64URL' };
  }

  if (sigBytes.byteLength !== 64) {
    return { valid: false, reason: 'INVALID_SIGNATURE_LENGTH' };
  }

  const signingInput = new TextEncoder().encode(`SLK1.${parts[1]}`);
  let pubKey;
  try {
    pubKey = await crypto.subtle.importKey(
      'jwk',
      { kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y },
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify']
    );
  } catch {
    return { valid: false, reason: 'KEY_IMPORT_FAILED' };
  }

  const sigOk = await crypto.subtle.verify(
    { name: 'ECDSA', hash: 'SHA-256' },
    pubKey,
    sigBytes,
    signingInput
  );
  if (!sigOk) {
    return { valid: false, reason: 'SIGNATURE_INVALID' };
  }

  let payload;
  try {
    const jsonStr = new TextDecoder('utf-8', { fatal: true }).decode(payloadBytes);
    payload = JSON.parse(jsonStr);
  } catch {
    return { valid: false, reason: 'INVALID_PAYLOAD_JSON' };
  }

  if (!payload || typeof payload !== 'object' || payload.v !== 1) {
    return { valid: false, reason: 'UNSUPPORTED_TOKEN_VERSION' };
  }
  if (payload.p !== APP_CONFIG.productId) {
    return { valid: false, reason: 'PRODUCT_ID_MISMATCH' };
  }
  if (!ALLOWED_TIERS.has(payload.t) || !ALLOWED_CHANNELS.has(payload.c)) {
    return { valid: false, reason: 'INVALID_PAYLOAD_CLAIMS' };
  }
  if (typeof payload.o !== 'string' || !payload.o.trim()) {
    return { valid: false, reason: 'INVALID_ORDER_ID' };
  }
  if (typeof payload.h !== 'string' || !/^[0-9a-f]{8}$/.test(payload.h)) {
    return { valid: false, reason: 'INVALID_EMAIL_HASH' };
  }
  if (typeof payload.iat !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(payload.iat)) {
    return { valid: false, reason: 'INVALID_IAT' };
  }

  if (email) {
    const hash8 = await sha256HexPrefix8(email);
    if (hash8 !== payload.h) {
      return { valid: false, reason: 'EMAIL_MISMATCH' };
    }
  }

  return { valid: true, payload, mode: 'offline' };
}

async function verifyLicense(rawKey, rawEmail) {
  const localRes = await verifyLicenseOffline(rawKey, rawEmail);
  if (!localRes.valid) return localRes;

  const endpoint = String(APP_CONFIG.verifyEndpoint || '').trim().replace(/\/+$/, '');
  if (!endpoint) return localRes;

  try {
    const res = await fetch(`${endpoint}/api/verify-license`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        licenseKey: String(rawKey || '').trim(),
        email: String(rawEmail || '').trim(),
      }),
    });
    if (!res.ok) {
      return { valid: false, reason: `REMOTE_HTTP_${res.status}` };
    }
    const data = await res.json();
    if (!data || data.valid !== true) {
      return { valid: false, reason: data?.reason || 'REMOTE_REJECTED' };
    }
    return { valid: true, payload: data.payload || localRes.payload, mode: 'dual' };
  } catch {
    // When offline or endpoint temporarily unreachable, fall back to verified local signature
    return { valid: true, payload: localRes.payload, mode: 'offline_fallback' };
  }
}

function mapLicenseError(reason) {
  const mapZh = {
    INVALID_TOKEN_FORMAT: '授权码格式无效，应以 SLK1. 开头并包含三段编码。',
    INVALID_BASE64URL: '授权码编码已损坏，请完整复制粘贴。',
    INVALID_SIGNATURE_LENGTH: '签名长度不合法，可能粘贴不完整。',
    SIGNATURE_INVALID: 'ECDSA P-256 签名校验未通过，该授权码无效或已被篡改。',
    PRODUCT_ID_MISMATCH: '该授权码不属于 SoloPay & LaunchKit 产品。',
    EMAIL_MISMATCH: '填写的购买邮箱与该授权码绑定记录不一致。',
    UNSUPPORTED_TOKEN_VERSION: '不支持的授权码版本。',
    WEB_CRYPTO_UNAVAILABLE: '当前浏览器环境不支持 Web Crypto 安全验签。',
    REMOTE_REJECTED: '云端验签未通过，请核对订单状态或联系 support@soloforgelabs.com。',
  };
  const mapEn = {
    INVALID_TOKEN_FORMAT: 'Invalid license format. Must start with SLK1. and contain 3 segments.',
    INVALID_BASE64URL: 'License encoding is corrupted. Please paste the full key.',
    INVALID_SIGNATURE_LENGTH: 'Invalid signature length. Check for missing characters.',
    SIGNATURE_INVALID: 'ECDSA P-256 signature verification failed. Invalid or altered key.',
    PRODUCT_ID_MISMATCH: 'This license key does not belong to SoloPay & LaunchKit.',
    EMAIL_MISMATCH: 'The purchase email does not match this license binding.',
    UNSUPPORTED_TOKEN_VERSION: 'Unsupported license version.',
    WEB_CRYPTO_UNAVAILABLE: 'Web Crypto API is unavailable in this browser context.',
    REMOTE_REJECTED: 'Remote license verification rejected this key.',
  };
  return (state.lang === 'zh' ? mapZh[reason] : mapEn[reason]) || `${state.lang === 'zh' ? '验签失败：' : 'Verification failed: '}${reason}`;
}

/* ---------- Payment Formulas (Exact Match with Financial Spec) ---------- */
function calculateChannel(ch, opts = {}) {
  const priceCn = Number(opts.priceCn ?? state.priceCn);
  const priceGl = Number(opts.priceGl ?? state.priceGl);
  const sales = Math.max(1, Number(opts.sales ?? state.sales));
  const fixedCostCn = Math.max(0, Number(opts.fixedCostCn ?? state.fixedCostCn));
  const fixedCostGl = Math.max(0, Number(opts.fixedCostGl ?? state.fixedCostGl));
  const refundRate = Math.max(0, Math.min(0.1, Number(opts.refundRate ?? state.refundRatePct / 100)));

  let gross = 0;
  let channelFee = 0;
  const fixedFee = ch.fixedFee;
  let fxFee = 0;
  let net = 0;
  let netRate = 0;
  let fixedBudget = 0;
  let monthlyMaintenance = 0;

  if (ch.market === 'cn') {
    gross = Math.max(0, priceCn);
    channelFee = gross * ch.feeRate + ch.fixedFee;
    fxFee = 0;
    net = Math.max(0, gross - channelFee);
    netRate = gross > 0 ? net / gross : 0;
    fixedBudget = fixedCostCn;
  } else {
    gross = Math.max(0, priceGl);
    channelFee = gross * ch.feeRate + ch.fixedFee;
    const afterMor = Math.max(0, gross - channelFee);
    fxFee = afterMor * ch.fxRate;
    net = Math.max(0, afterMor - fxFee);
    netRate = gross > 0 ? net / gross : 0;
    fixedBudget = fixedCostGl;
    if (ch.annualMaintenanceUsd) {
      monthlyMaintenance = ch.annualMaintenanceUsd / 12;
    }
  }

  // Refund stress retention is strictly additive and does NOT alter baseline net/netRate
  const retainedUnitNet = net * (1 - refundRate);
  const variableRateFee = gross * ch.feeRate;
  const monthlyNet = net * sales;
  const monthlyRetainedNet = retainedUnitNet * sales;
  const monthlyNetAfterMaint = monthlyRetainedNet - monthlyMaintenance;
  const breakEvenUnits = retainedUnitNet > 0 ? Math.ceil(fixedBudget / retainedUnitNet) : Infinity;
  const breakEvenWithMaint = retainedUnitNet > 0 ? Math.ceil((fixedBudget + monthlyMaintenance) / retainedUnitNet) : Infinity;

  return {
    channel: ch,
    gross,
    variableRateFee,
    channelFee,
    fixedFee,
    fxFee,
    net,
    netRate,
    refundRate,
    retainedUnitNet,
    monthlyNet,
    monthlyRetainedNet,
    monthlyMaintenance,
    monthlyNetAfterMaint,
    breakEvenUnits,
    breakEvenWithMaint,
    netDual: ch.market === 'cn' ? net / FX_RATE_USD_TO_CNY : net * FX_RATE_USD_TO_CNY,
  };
}

/* ---------- Theme, Language & Persistence ---------- */
function applyTheme(theme) {
  const clean = theme === 'light' ? 'light' : 'dark';
  state.theme = clean;
  document.documentElement.setAttribute('data-theme', clean);
  const meta = $('meta-theme-color');
  if (meta) meta.setAttribute('content', clean === 'light' ? '#fbfbfd' : '#06070a');
  const btn = $('btn-theme-toggle');
  if (btn) btn.setAttribute('aria-pressed', String(clean === 'light'));
  try { localStorage.setItem(STORAGE_KEYS.theme, clean); } catch { /* ignore */ }
}

function defaultProject(name) {
  return {
    id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: name || (state.lang === 'zh' ? '默认首发项目' : 'Default Launch'),
    done: {},
    notes: {},
    createdAt: new Date().toISOString().slice(0, 10),
  };
}

function getActiveProject() {
  let found = state.workspaces.find((p) => p.id === state.activeProjectId);
  if (!found) {
    if (!state.workspaces.length) {
      state.workspaces = [defaultProject('SoloPay & LaunchKit v1.0')];
    }
    found = state.workspaces[0];
    state.activeProjectId = found.id;
  }
  if (!found.done) found.done = {};
  if (!found.notes) found.notes = {};
  return found;
}

function saveWorkspaces() {
  try {
    localStorage.setItem(STORAGE_KEYS.workspaces, JSON.stringify({
      activeProjectId: state.activeProjectId,
      workspaces: state.workspaces,
    }));
  } catch { /* ignore */ }
}

async function loadState() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme === 'light' || savedTheme === 'dark') state.theme = savedTheme;

    const savedLang = localStorage.getItem(STORAGE_KEYS.lang);
    if (savedLang === 'zh' || savedLang === 'en') state.lang = savedLang;

    // Multi-project workspaces (with graceful migration from legacy single checklist)
    const rawWs = localStorage.getItem(STORAGE_KEYS.workspaces);
    if (rawWs) {
      const parsed = JSON.parse(rawWs);
      if (parsed && Array.isArray(parsed.workspaces) && parsed.workspaces.length) {
        state.workspaces = parsed.workspaces;
        state.activeProjectId = parsed.activeProjectId || parsed.workspaces[0].id;
      }
    } else {
      const proj = defaultProject('SoloPay & LaunchKit v1.0');
      const legacy = localStorage.getItem(STORAGE_KEYS.legacyChecklist);
      if (legacy) {
        const legacyDone = JSON.parse(legacy);
        if (legacyDone && typeof legacyDone === 'object') proj.done = legacyDone;
      }
      state.workspaces = [proj];
      state.activeProjectId = proj.id;
    }

    // BYOK local restore (only when explicitly opted in)
    const savedByok = JSON.parse(localStorage.getItem(STORAGE_KEYS.byok) || 'null');
    if (savedByok && savedByok.persist) {
      if ($('byok-base-url') && savedByok.baseUrl) $('byok-base-url').value = savedByok.baseUrl;
      if ($('byok-model') && savedByok.model) $('byok-model').value = savedByok.model;
      if ($('byok-api-key') && savedByok.apiKey) $('byok-api-key').value = savedByok.apiKey;
      if ($('byok-persist')) $('byok-persist').checked = true;
    }

    // Re-verify persisted ECDSA license cryptographically on load
    const savedLic = JSON.parse(localStorage.getItem(STORAGE_KEYS.license) || 'null');
    if (savedLic && savedLic.key) {
      const res = await verifyLicenseOffline(savedLic.key, savedLic.email || '');
      if (res.valid) {
        state.isPro = true;
        state.licenseKey = savedLic.key;
        state.licenseEmail = savedLic.email || '';
        state.licensePayload = res.payload;
        state.licenseVerifyMode = res.mode;
      } else {
        localStorage.removeItem(STORAGE_KEYS.license);
      }
    }
  } catch { /* ignore storage errors */ }
}

/* ---------- URL Hash Deep Routing & Calculator Param Sync ---------- */
function parseHashRoute() {
  const raw = (window.location.hash || '').replace(/^#/, '');
  if (!raw) return;
  const [routePart, queryPart] = raw.split('?');
  const allowedTabs = new Set(['calculator', 'checklist', 'generator', 'pricing']);
  if (allowedTabs.has(routePart)) {
    state.tab = routePart;
  }
  if (queryPart && routePart === 'calculator') {
    const params = new URLSearchParams(queryPart);
    if (params.get('lang') === 'zh' || params.get('lang') === 'en') state.lang = params.get('lang');
    const pCn = Number(params.get('pCn'));
    const pGl = Number(params.get('pGl'));
    const sales = Number(params.get('sales'));
    const fxCn = Number(params.get('fxCn'));
    const fxGl = Number(params.get('fxGl'));
    const refund = Number(params.get('refund'));
    const mkt = params.get('mkt');
    if (Number.isFinite(pCn) && pCn > 0) state.priceCn = pCn;
    if (Number.isFinite(pGl) && pGl > 0) state.priceGl = pGl;
    if (Number.isFinite(sales) && sales >= 1) state.sales = Math.min(100000, Math.round(sales));
    if (Number.isFinite(fxCn) && fxCn >= 0) state.fixedCostCn = fxCn;
    if (Number.isFinite(fxGl) && fxGl >= 0) state.fixedCostGl = fxGl;
    if (Number.isFinite(refund) && refund >= 0 && refund <= 10) state.refundRatePct = refund;
    if (mkt === 'all' || mkt === 'cn' || mkt === 'gl') state.marketFilter = mkt;
  }
}

function switchTab(tabName, updateHash = true) {
  const allowed = new Set(['calculator', 'checklist', 'generator', 'pricing']);
  if (!allowed.has(tabName)) tabName = 'calculator';
  state.tab = tabName;

  document.querySelectorAll('.tab').forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.panel-view').forEach((panel) => {
    const active = panel.id === `view-${tabName}`;
    panel.classList.toggle('is-active', active);
    panel.hidden = !active;
  });

  if (updateHash && window.location.hash !== `#${tabName}`) {
    history.replaceState(null, '', `#${tabName}`);
  }
}

function buildShareUrl() {
  const params = new URLSearchParams({
    lang: state.lang,
    pCn: String(state.priceCn),
    pGl: String(state.priceGl),
    sales: String(state.sales),
    fxCn: String(state.fixedCostCn),
    fxGl: String(state.fixedCostGl),
    refund: state.refundRatePct.toFixed(1),
    mkt: state.marketFilter,
  });
  const base = window.location.href.split('#')[0];
  return `${base}#calculator?${params.toString()}`;
}

/* ---------- Language & License UI Sync ---------- */
function applyLanguage() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  $('btn-lang-zh').classList.toggle('is-active', state.lang === 'zh');
  $('btn-lang-en').classList.toggle('is-active', state.lang === 'en');

  if (state.lang === 'zh') {
    $('label-price').textContent = '客单价 (CNY ¥)';
    $('prefix-price').textContent = '¥';
    $('input-price').value = state.priceCn;
    $('label-fixed-cost').textContent = '月固定成本 (CNY ¥)';
    $('prefix-fixed').textContent = '¥';
    $('input-fixed-cost').value = state.fixedCostCn;
    $('tier-free-price').textContent = '¥0';
    $('tier-pro-price').textContent = '¥69';
    $('tier-pro-alt').textContent = '出海 $29 One-time';
  } else {
    $('label-price').textContent = 'Unit Price (USD $)';
    $('prefix-price').textContent = '$';
    $('input-price').value = state.priceGl;
    $('label-fixed-cost').textContent = 'Monthly Fixed Cost (USD $)';
    $('prefix-fixed').textContent = '$';
    $('input-fixed-cost').value = state.fixedCostGl;
    $('tier-free-price').textContent = '$0';
    $('tier-pro-price').textContent = '$29';
    $('tier-pro-alt').textContent = 'China ¥69 one-time';
  }

  $('input-sales').value = state.sales;
  $('input-refund-rate').value = state.refundRatePct;
  document.querySelectorAll('[data-market]').forEach((b) => b.classList.toggle('is-active', b.dataset.market === state.marketFilter));

  const verifyNote = $('verify-mode-note');
  if (verifyNote) {
    const hasEndpoint = Boolean(String(APP_CONFIG.verifyEndpoint || '').trim());
    verifyNote.textContent = state.lang === 'zh'
      ? (hasEndpoint ? '云端接口 + Web Crypto 离线公钥双验' : '浏览器 Web Crypto 离线公钥验签')
      : (hasEndpoint ? 'Cloud endpoint + offline Web Crypto dual verify' : 'Offline Web Crypto public-key verification');
  }

  updateLicenseUI();
  renderCalculator();
  renderChecklist();
  generateOutputs();
}

function updateLicenseUI() {
  const pill = $('btn-open-checkout');
  const badgeText = $('license-badge-text');
  const legalLockTag = $('legal-lock-tag');
  const bundleLabel = $('bundle-btn-label');
  const cfoLabel = $('cfo-md-btn-label');
  const wsBackupBtn = $('btn-export-workspace-json');
  const wsImportBtn = $('btn-import-workspace-json');
  const legalGate = $('legal-gate');
  const formView = $('license-form-view');
  const activeCard = $('license-active-card');

  if (state.isPro && state.licensePayload) {
    pill.classList.remove('is-free');
    pill.classList.add('is-pro');
    badgeText.textContent = t('proPill');
    legalLockTag.textContent = 'PRO ✓';
    legalLockTag.classList.add('is-unlocked');
    bundleLabel.textContent = t('exportBundleUnlocked');
    cfoLabel.textContent = t('exportCfoUnlocked');
    wsBackupBtn.textContent = t('exportWorkspaceJsonUnlocked');
    wsImportBtn.textContent = t('importWorkspaceJsonUnlocked');
    legalGate.hidden = true;
    formView.hidden = true;
    activeCard.hidden = false;

    $('lic-detail-tier').textContent = state.licensePayload.t;
    $('lic-detail-order').textContent = state.licensePayload.o;
    $('lic-detail-channel').textContent = state.licensePayload.c;
    $('lic-detail-iat').textContent = state.licensePayload.iat;
    $('lic-detail-mode').textContent = state.licenseVerifyMode === 'dual'
      ? (state.lang === 'zh' ? '云端 + 离线双验' : 'Dual Verified')
      : (state.lang === 'zh' ? '离线公钥签名验证' : 'Offline P-256 Verified');
  } else {
    pill.classList.add('is-free');
    pill.classList.remove('is-pro');
    badgeText.textContent = t('upgradePill');
    legalLockTag.textContent = 'PRO';
    legalLockTag.classList.remove('is-unlocked');
    bundleLabel.textContent = t('exportBundleLocked');
    cfoLabel.textContent = t('exportCfoLocked');
    wsBackupBtn.textContent = t('exportWorkspaceJsonLocked');
    wsImportBtn.textContent = t('importWorkspaceJsonLocked');
    legalGate.hidden = state.outTab !== 'legal_pages';
    formView.hidden = false;
    activeCard.hidden = true;
  }
}

/* ---------- VIEW 1: Calculator + 12-Month Cashflow SVG ---------- */
function renderCalculator() {
  const allResults = PAYMENT_CHANNELS.map((ch) => calculateChannel(ch));
  const filtered = allResults.filter((r) => state.marketFilter === 'all' || r.channel.market === state.marketFilter);

  const cnResults = allResults.filter((r) => r.channel.market === 'cn');
  const bestCn = cnResults.reduce((a, b) => (b.netRate > a.netRate ? b : a));
  const glMorResults = allResults.filter((r) => r.channel.market === 'gl' && r.channel.id !== 'stripe_llc');
  const bestGlMor = glMorResults.reduce((a, b) => (b.netRate > a.netRate ? b : a));

  $('kpi-best-cn-rate').textContent = fmtPct(bestCn.netRate);
  $('kpi-best-cn-sub').textContent = `${state.lang === 'zh' ? bestCn.channel.name : bestCn.channel.nameEn} · ${fmtMoney(bestCn.net, 'CNY')}`;

  $('kpi-best-gl-rate').textContent = fmtPct(bestGlMor.netRate);
  $('kpi-best-gl-sub').textContent = `${state.lang === 'zh' ? bestGlMor.channel.name : bestGlMor.channel.nameEn} · ${fmtMoney(bestGlMor.net, 'USD')} (≈ ${fmtMoney(bestGlMor.netDual, 'CNY')})`;

  const primary = state.lang === 'zh' ? bestCn : bestGlMor;
  const fixedLimit = state.lang === 'zh' ? state.fixedCostCn : state.fixedCostGl;
  const primaryCurr = state.lang === 'zh' ? 'CNY' : 'USD';
  $('kpi-breakeven').textContent = Number.isFinite(primary.breakEvenUnits)
    ? `${primary.breakEvenUnits} ${state.lang === 'zh' ? '单' : 'orders'}`
    : '∞';
  $('kpi-breakeven-sub').textContent = state.lang === 'zh'
    ? `按 ${bestCn.channel.name} · ${state.refundRatePct > 0 ? `含 ${state.refundRatePct.toFixed(1)}% 退款` : '标准基准'}`
    : `via ${bestGlMor.channel.nameEn} · ${state.refundRatePct > 0 ? `${state.refundRatePct.toFixed(1)}% refund` : 'baseline'}`;

  const retained = primary.monthlyRetainedNet;
  const surplus = retained - fixedLimit;
  const retValEl = $('kpi-retention-val');
  retValEl.textContent = fmtMoney(retained, primaryCurr);
  retValEl.className = `kpi-card__value ${surplus >= 0 ? 'text-emerald' : 'text-rose'}`;
  $('kpi-retention-sub').textContent = state.lang === 'zh'
    ? `固定红线 ${fmtMoney(fixedLimit, primaryCurr)} · ${surplus >= 0 ? `盈余 +${fmtMoney(surplus, primaryCurr)}` : `缺口 ${fmtMoney(surplus, primaryCurr)}`}`
    : `Fixed cap ${fmtMoney(fixedLimit, primaryCurr)} · ${surplus >= 0 ? `surplus +${fmtMoney(surplus, primaryCurr)}` : `deficit ${fmtMoney(surplus, primaryCurr)}`}`;

  // Refund slider indicator & risk threshold (> 0.75%)
  const refBadge = $('refund-rate-display');
  refBadge.textContent = `${state.refundRatePct.toFixed(1)}%`;
  refBadge.classList.toggle('is-warn', state.refundRatePct > 0.75 && state.refundRatePct <= 2.0);
  refBadge.classList.toggle('is-danger', state.refundRatePct > 2.0);
  const riskAlert = $('refund-risk-alert');
  if (state.refundRatePct > 0.75) {
    riskAlert.hidden = false;
    $('refund-risk-text').textContent = state.lang === 'zh'
      ? `退款/拒付率已达 ${state.refundRatePct.toFixed(1)}%（超过 0.75% 国际卡风控警戒线）。高拒付率可能触发 MoR 审核或结算预留，建议强化售前说明与 14 天主动退款流程。`
      : `Refund/chargeback rate is ${state.refundRatePct.toFixed(1)}% (above the 0.75% card-network risk threshold). High disputes may trigger MoR reviews or payout reserves.`;
  } else {
    riskAlert.hidden = true;
  }

  // PPP Dual-price smart suggestion
  const ratio = state.priceGl > 0 ? (state.priceGl * FX_RATE_USD_TO_CNY) / Math.max(1, state.priceCn) : 1;
  const pppHint = state.lang === 'zh'
    ? (ratio >= 2.1 && ratio <= 3.6
      ? 'PPP 区间健康（海外约国内 2.1×–3.6×）'
      : ratio < 2.1
        ? '提示：出海定价比偏保守，建议海外略上浮至国内 2.5×–3.0×'
        : '提示：国内外价差较大，可留意跨区套利风险')
    : (ratio >= 2.1 && ratio <= 3.6
      ? 'Healthy PPP spread (Global ≈ 2.1×–3.6× CN)'
      : ratio < 2.1
        ? 'Tip: Global price is conservative; consider 2.5×–3.0× CN'
        : 'Tip: Wide PPP gap; watch for regional arbitrage');

  $('dual-price-hint').innerHTML = state.lang === 'zh'
    ? `当前口径：国内 <strong>${fmtMoney(state.priceCn, 'CNY')}</strong> · 出海 <strong>${fmtMoney(state.priceGl, 'USD')}</strong>（≈ ${fmtMoney(state.priceGl * FX_RATE_USD_TO_CNY, 'CNY')}） · <span class="text-sky">${esc(pppHint)}</span>`
    : `Active: CN <strong>${fmtMoney(state.priceCn, 'CNY')}</strong> · Global <strong>${fmtMoney(state.priceGl, 'USD')}</strong> (≈ ${fmtMoney(state.priceGl * FX_RATE_USD_TO_CNY, 'CNY')}) · <span class="text-sky">${esc(pppHint)}</span>`;

  // Print header meta
  $('print-report-meta').textContent = `SoloForge Labs · ${new Date().toISOString().slice(0, 10)} · CN ${fmtMoney(state.priceCn, 'CNY')} / GL ${fmtMoney(state.priceGl, 'USD')} · ${state.sales} orders/mo · Refund ${state.refundRatePct.toFixed(1)}% · FX 1 USD = 7.20 CNY`;

  renderCashflowSvg(allResults);

  // Horizontal Baseline Net Rate Bar Chart
  const chart = $('rate-chart');
  const sortedForChart = [...filtered].sort((a, b) => b.netRate - a.netRate);
  chart.innerHTML = sortedForChart.map((r) => {
    const ch = r.channel;
    const width = Math.max(0, Math.min(100, r.netRate * 100));
    const colorClass = ch.market === 'cn' ? 'bar-fill--emerald' : (ch.id === 'stripe_llc' ? 'bar-fill--amber' : 'bar-fill--sky');
    const title = state.lang === 'zh' ? ch.name : ch.nameEn;
    return `
      <div class="rate-row" title="${esc(title)}: ${fmtPct(r.netRate)} | ${fmtMoney(r.net, ch.currency)}">
        <div class="rate-row__meta">
          <span class="market-dot market-dot--${ch.market}"></span>
          <span class="rate-row__name">${esc(title)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${colorClass}" style="width:${width.toFixed(2)}%"></div>
        </div>
        <div class="rate-row__val">${fmtPct(r.netRate)}</div>
      </div>
    `;
  }).join('');

  // Full 8-Channel Table
  const tbody = $('channel-table-body');
  tbody.innerHTML = filtered.map((r) => {
    const ch = r.channel;
    const displayName = state.lang === 'zh' ? ch.name : ch.nameEn;
    const badge = state.lang === 'zh' ? ch.stageBadge : ch.stageBadgeEn;
    const breakdown = state.lang === 'zh' ? ch.feeBreakdown : ch.feeBreakdownEn;
    const badgeClass = ch.id === 'stripe_llc' ? 'chip--amber' : (ch.recommended ? (ch.market === 'cn' ? 'chip--emerald' : 'chip--sky') : 'chip--muted');
    const barClass = ch.market === 'cn' ? 'bar-fill--emerald' : (ch.id === 'stripe_llc' ? 'bar-fill--amber' : 'bar-fill--sky');
    const dualCurrency = ch.currency === 'CNY' ? 'USD' : 'CNY';

    const retainedSub = state.refundRatePct > 0
      ? `<span class="mini-net mini-net--rose">-${fmtMoney(r.net - r.retainedUnitNet, ch.currency)}</span>`
      : `<span class="mini-net">${state.lang === 'zh' ? '零退款损耗' : '0% loss'}</span>`;

    const monthlyHtml = ch.monthlyMaintenance > 0
      ? `<div>${fmtMoney(r.monthlyRetainedNet, ch.currency)}</div>
         <span class="mini-net mini-net--amber">${state.lang === 'zh' ? '扣主体维护后 ' : 'After $33.33 LLC '}${fmtMoney(r.monthlyNetAfterMaint, ch.currency)}</span>`
      : `<div>${fmtMoney(r.monthlyRetainedNet, ch.currency)}</div>
         <span class="mini-net">≈ ${fmtMoney(ch.market === 'cn' ? r.monthlyRetainedNet / FX_RATE_USD_TO_CNY : r.monthlyRetainedNet * FX_RATE_USD_TO_CNY, dualCurrency)}</span>`;

    const beHtml = ch.monthlyMaintenance > 0
      ? `<div>${r.breakEvenUnits}</div><span class="mini-net mini-net--amber">${state.lang === 'zh' ? '含LLC摊销 ' : 'incl LLC '}${r.breakEvenWithMaint}</span>`
      : `${r.breakEvenUnits}`;

    return `
      <tr>
        <td>
          <div class="ch-cell">
            <div class="ch-cell__top">
              <span class="market-dot market-dot--${ch.market}"></span>
              <span class="ch-cell__name">${esc(displayName)}</span>
              <span class="chip ${badgeClass}">${esc(badge)}</span>
              <span class="ch-cell__id">${esc(ch.id)}</span>
            </div>
            <div class="ch-cell__desc">${esc(breakdown)}</div>
          </div>
        </td>
        <td class="num">${fmtMoney(r.gross, ch.currency)}</td>
        <td class="num text-rose">-${fmtMoney(r.variableRateFee, ch.currency)}<span class="mini-net">${(ch.feeRate * 100).toFixed(1)}%</span></td>
        <td class="num">${r.fixedFee > 0 ? `-${fmtMoney(r.fixedFee, ch.currency)}` : '—'}</td>
        <td class="num">${r.fxFee > 0 ? `-${fmtMoney(r.fxFee, ch.currency)}<span class="mini-net">0.3%</span>` : '0%'}</td>
        <td class="num text-emerald">
          <strong>${fmtMoney(r.net, ch.currency)}</strong>
          <span class="mini-net">≈ ${fmtMoney(r.netDual, dualCurrency)}</span>
        </td>
        <td>
          <div class="rate-pill-cell">
            <span>${fmtPct(r.netRate)}</span>
            <div class="bar-track">
              <div class="bar-fill ${barClass}" style="width:${Math.max(0, Math.min(100, r.netRate * 100)).toFixed(2)}%"></div>
            </div>
          </div>
        </td>
        <td class="num">
          <strong>${fmtMoney(r.retainedUnitNet, ch.currency)}</strong>
          ${retainedSub}
        </td>
        <td class="num">${monthlyHtml}</td>
        <td class="num">${beHtml}</td>
      </tr>
    `;
  }).join('');
}

function renderCashflowSvg(allResults) {
  const svg = $('cashflow-svg');
  if (!svg) return;
  const polar = allResults.find((r) => r.channel.id === 'polar');
  const creem = allResults.find((r) => r.channel.id === 'creem');
  const llc = allResults.find((r) => r.channel.id === 'stripe_llc');
  if (!polar || !creem || !llc) return;

  const months = Array.from({ length: 12 }, (_, idx) => idx + 1);
  const polarSeries = months.map((m) => polar.monthlyRetainedNet * m);
  const creemSeries = months.map((m) => creem.monthlyRetainedNet * m);
  // Upfront $400 annual LLC maintenance hit modeled evenly or upfront? Amortized monthly gives linear comparison,
  // while noting annual upfront $400 makes crossover visually obvious in real startup cashflow!
  const llcSeries = months.map((m) => llc.monthlyRetainedNet * m - 400);

  state.cashflowData = { months, polarSeries, creemSeries, llcSeries };

  const W = 860;
  const H = 310;
  const pad = { top: 26, right: 28, bottom: 40, left: 68 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const allVals = [...polarSeries, ...creemSeries, ...llcSeries, 0];
  const minVal = Math.min(...allVals);
  const maxVal = Math.max(100, ...allVals);
  const span = Math.max(100, maxVal - minVal);
  const yPadMin = minVal < 0 ? minVal - span * 0.08 : 0;
  const yPadMax = maxVal + span * 0.1;

  const xOf = (idx) => pad.left + (idx / 11) * plotW;
  const yOf = (val) => pad.top + ((yPadMax - val) / (yPadMax - yPadMin)) * plotH;

  const linePath = (arr) => arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');

  // Crossover calculation: LLC ($400/yr fixed) vs Creem per-order delta
  const deltaCreem = llc.retainedUnitNet - creem.retainedUnitNet;
  const deltaPolar = llc.retainedUnitNet - polar.retainedUnitNet;
  const ordersPerMoVsCreem = deltaCreem > 0 ? Math.ceil((400 / 12) / deltaCreem) : Infinity;
  const mrrThresholdVsCreem = Number.isFinite(ordersPerMoVsCreem) ? ordersPerMoVsCreem * state.priceGl : Infinity;

  // Crossover month on 12-month upfront $400 basis vs Creem
  let crossMonth = null;
  for (let i = 0; i < 12; i += 1) {
    if (llcSeries[i] >= creemSeries[i]) {
      crossMonth = i + 1;
      break;
    }
  }

  const chip = $('crossover-summary-chip');
  const insight = $('cashflow-insight');
  if (crossMonth) {
    chip.className = 'chip chip--amber';
    chip.textContent = state.lang === 'zh' ? `第 ${crossMonth} 个月反超 Creem` : `US LLC passes Creem at M${crossMonth}`;
  } else if (deltaCreem > 0) {
    chip.className = 'chip chip--emerald';
    chip.textContent = state.lang === 'zh' ? `前 12 个月 MoR 更省钱` : `MoR wins all 12 months`;
  } else {
    chip.className = 'chip chip--emerald';
    chip.textContent = state.lang === 'zh' ? `当前客单价 Creem 占优` : `Creem cheaper per order`;
  }

  const m12Creem = creemSeries[11];
  const m12Polar = polarSeries[11];
  const m12Llc = llcSeries[11];
  insight.innerHTML = state.lang === 'zh'
    ? `12 个月累计净留存预测：Polar.sh <strong>${fmtMoney(m12Polar, 'USD')}</strong> · Creem <strong>${fmtMoney(m12Creem, 'USD')}</strong> · 美国 LLC（扣 $400/年）<strong>${fmtMoney(m12Llc, 'USD')}</strong>。${Number.isFinite(ordersPerMoVsCreem) ? `要抹平美国 LLC 维护费，月销量需至少 <strong>${ordersPerMoVsCreem} 单</strong>（≈ MRR <strong>${fmtMoney(mrrThresholdVsCreem, 'USD')}</strong>）才能优于 Creem（优于 Polar.sh 需 ${deltaPolar > 0 ? Math.ceil((400 / 12) / deltaPolar) : '∞'} 单/月）。` : ''}`
    : `12-Month cumulative net: Polar.sh <strong>${fmtMoney(m12Polar, 'USD')}</strong> · Creem <strong>${fmtMoney(m12Creem, 'USD')}</strong> · US LLC (after $400/yr) <strong>${fmtMoney(m12Llc, 'USD')}</strong>. ${Number.isFinite(ordersPerMoVsCreem) ? `Break-even vs Creem requires <strong>${ordersPerMoVsCreem} orders/mo</strong> (≈ <strong>${fmtMoney(mrrThresholdVsCreem, 'USD')}</strong> MRR).` : ''}`;

  const ticks = 5;
  let gridHtml = '';
  for (let i = 0; i <= ticks; i += 1) {
    const val = yPadMin + ((yPadMax - yPadMin) * i) / ticks;
    const y = yOf(val);
    gridHtml += `
      <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="4 4"/>
      <text x="${pad.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="currentColor" fill-opacity="0.62">${esc(fmtCompactMoney(val, 'USD'))}</text>
    `;
  }

  let zeroLineHtml = '';
  if (yPadMin < 0 && yPadMax > 0) {
    const zy = yOf(0);
    zeroLineHtml = `<line x1="${pad.left}" y1="${zy.toFixed(1)}" x2="${W - pad.right}" y2="${zy.toFixed(1)}" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/>`;
  }

  let xLabelsHtml = '';
  months.forEach((m, i) => {
    const x = xOf(i);
    xLabelsHtml += `<text x="${x.toFixed(1)}" y="${H - 14}" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.62">M${m}</text>`;
  });

  // Crossover marker dot
  let crossHtml = '';
  if (crossMonth) {
    const ci = crossMonth - 1;
    const cx = xOf(ci);
    const cy = yOf(llcSeries[ci]);
    crossHtml = `
      <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="var(--amber)" stroke="var(--bg-surface)" stroke-width="2"/>
      <text x="${cx.toFixed(1)}" y="${Math.max(18, cy - 12).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber-text)">${state.lang === 'zh' ? `交叉 M${crossMonth}` : `Cross M${crossMonth}`}</text>
    `;
  }

  // Interactive invisible hover bands per month
  let hitBands = '';
  const bandW = plotW / 11;
  months.forEach((m, i) => {
    const bx = Math.max(pad.left, xOf(i) - bandW / 2);
    hitBands += `<rect class="chart-hit" data-month-idx="${i}" x="${bx.toFixed(1)}" y="${pad.top}" width="${bandW.toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:crosshair"/>`;
  });

  svg.setAttribute('aria-label', state.lang === 'zh'
    ? `12 个月累计净现金流折线图：第 12 月 Polar.sh ${fmtMoney(m12Polar, 'USD')}，Creem ${fmtMoney(m12Creem, 'USD')}，美国 LLC ${fmtMoney(m12Llc, 'USD')}`
    : `12-month cumulative net cashflow chart: Month 12 Polar.sh ${fmtMoney(m12Polar, 'USD')}, Creem ${fmtMoney(m12Creem, 'USD')}, US LLC ${fmtMoney(m12Llc, 'USD')}`);

  svg.innerHTML = `
    <g style="color: var(--text-secondary)">
      ${gridHtml}
      ${zeroLineHtml}
      ${xLabelsHtml}
    </g>
    <path d="${linePath(polarSeries)}" fill="none" stroke="var(--sky)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${linePath(creemSeries)}" fill="none" stroke="var(--emerald)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${linePath(llcSeries)}" fill="none" stroke="var(--amber)" stroke-width="2.4" stroke-dasharray="6 4" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${xOf(11).toFixed(1)}" cy="${yOf(polarSeries[11]).toFixed(1)}" r="4" fill="var(--sky)"/>
    <circle cx="${xOf(11).toFixed(1)}" cy="${yOf(creemSeries[11]).toFixed(1)}" r="4" fill="var(--emerald)"/>
    <circle cx="${xOf(11).toFixed(1)}" cy="${yOf(llcSeries[11]).toFixed(1)}" r="4" fill="var(--amber)"/>
    ${crossHtml}
    <g id="cashflow-hover-guide"></g>
    ${hitBands}
  `;

  svg.querySelectorAll('.chart-hit').forEach((rect) => {
    rect.addEventListener('mouseenter', (ev) => {
      const idx = Number(ev.currentTarget.dataset.monthIdx);
      showCashflowTooltip(idx);
    });
  });
  svg.addEventListener('mouseleave', () => {
    const tip = $('cashflow-tooltip');
    if (tip) tip.hidden = true;
    const guide = svg.querySelector('#cashflow-hover-guide');
    if (guide) guide.innerHTML = '';
  });
}

function showCashflowTooltip(idx) {
  const tip = $('cashflow-tooltip');
  const svg = $('cashflow-svg');
  const wrap = $('cashflow-chart-wrap');
  const data = state.cashflowData;
  if (!tip || !svg || !wrap || !data) return;

  const p = data.polarSeries[idx];
  const c = data.creemSeries[idx];
  const l = data.llcSeries[idx];
  const xPct = (68 + (idx / 11) * (860 - 96)) / 860;
  const guide = svg.querySelector('#cashflow-hover-guide');
  if (guide) {
    const gx = 68 + (idx / 11) * (860 - 96);
    guide.innerHTML = `<line x1="${gx.toFixed(1)}" y1="26" x2="${gx.toFixed(1)}" y2="270" stroke="var(--text-muted)" stroke-opacity="0.45" stroke-width="1"/>`;
  }
  tip.innerHTML = `
    <div style="font-weight:700;margin-bottom:4px">Month ${idx + 1} (${(idx + 1) * state.sales} orders)</div>
    <div style="color:var(--sky-text)">Polar.sh: ${fmtMoney(p, 'USD')}</div>
    <div style="color:var(--emerald-text)">Creem: ${fmtMoney(c, 'USD')}</div>
    <div style="color:var(--amber-text)">US LLC: ${fmtMoney(l, 'USD')}</div>
  `;
  tip.hidden = false;
  const leftPx = Math.min(Math.max(12, xPct * wrap.clientWidth - 95), Math.max(12, wrap.clientWidth - 205));
  tip.style.left = `${leftPx}px`;
  tip.style.top = '14px';
}

function exportCalculatorCsv() {
  const rows = [
    ['channel_id', 'market', 'currency', 'gross', 'fee_rate', 'variable_fee', 'fixed_fee', 'fx_fee', 'baseline_net', 'baseline_net_rate', 'refund_rate', 'retained_unit_net', 'monthly_sales', 'monthly_retained_net', 'llc_monthly_upkeep_usd', 'breakeven_orders'],
  ];
  PAYMENT_CHANNELS.forEach((ch) => {
    const r = calculateChannel(ch);
    rows.push([
      ch.id, ch.market, ch.currency, r.gross.toFixed(2), ch.feeRate.toFixed(4),
      r.variableRateFee.toFixed(4), r.fixedFee.toFixed(2), r.fxFee.toFixed(4),
      r.net.toFixed(4), `${(r.netRate * 100).toFixed(2)}%`,
      `${state.refundRatePct.toFixed(1)}%`, r.retainedUnitNet.toFixed(4),
      state.sales, r.monthlyRetainedNet.toFixed(2), r.monthlyMaintenance.toFixed(2), r.breakEvenUnits,
    ]);
  });
  downloadFile(`solopay-channels-v1-${new Date().toISOString().slice(0, 10)}.csv`, rows.map((r) => r.join(',')).join('\n'), 'text/csv;charset=utf-8');
  showToast(state.lang === 'zh' ? '已导出 8 通道 CSV 费用明细表' : 'Exported 8-channel CSV breakdown', 'success');
}

function exportCfoAuditReport() {
  if (!state.isPro) {
    openCheckoutModal();
    showToast(state.lang === 'zh' ? 'CFO 审计报告 (.md) 为 Pro 专属能力' : 'CFO Audit Report requires LaunchKit Pro', 'warn');
    return;
  }
  const dateStr = new Date().toISOString().slice(0, 10);
  const lines = [
    `# SoloPay & LaunchKit — CFO 单笔经济与回款审计报告`,
    ``,
    `- 生成日期：${dateStr}`,
    `- 汇率基准：1 USD = 7.20 CNY`,
    `- 客单价口径：国内 ¥${state.priceCn.toFixed(2)} / 出海 $${state.priceGl.toFixed(2)}`,
    `- 预期月销量：${state.sales} 单`,
    `- 月固定预算：国内 ¥${state.fixedCostCn.toFixed(2)} / 出海 $${state.fixedCostGl.toFixed(2)}`,
    `- 退款/拒付压力测试：${state.refundRatePct.toFixed(1)}%`,
    ``,
    `## 1. 八大通道全量拆解表`,
    ``,
    `| 通道 | 市场 | 客单价 | 交易扣费 | 固定费 | 结汇损耗 | 基准净到手 | 净率 | 含退款实留 | 月净回款 | 回本单数 |`,
    `|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|`,
  ];
  PAYMENT_CHANNELS.forEach((ch) => {
    const r = calculateChannel(ch);
    lines.push(`| ${ch.name} (\`${ch.id}\`) | ${ch.market.toUpperCase()} | ${fmtMoney(r.gross, ch.currency)} | -${fmtMoney(r.variableRateFee, ch.currency)} | -${fmtMoney(r.fixedFee, ch.currency)} | -${fmtMoney(r.fxFee, ch.currency)} | ${fmtMoney(r.net, ch.currency)} | ${fmtPct(r.netRate)} | ${fmtMoney(r.retainedUnitNet, ch.currency)} | ${fmtMoney(r.monthlyRetainedNet, ch.currency)} | ${r.breakEvenUnits} |`);
  });
  lines.push(
    ``,
    `## 2. 关键风控与迁移结论`,
    ``,
    `- **Lemon Squeezy 关停避坑**：已于 2026-11-16 关闭新卖家注册，将于 2027-03-31 彻底停止旧店铺交易与续费；推荐迁移至 Polar.sh、Creem 或 Paddle。`,
    `- **美国 LLC 维护成本**：\`stripe_llc\` 计入 $400/年（≈ $33.33/月）主体维护摊销，建议月流水稳定超过 $5,000 后再考虑切换。`,
    `- **拒付风控红线**：${state.refundRatePct > 0.75 ? `当前模拟退款/拒付率 ${state.refundRatePct.toFixed(1)}% 已超 0.75% 警戒线，须立刻优化售前说明与主动退款流程。` : `当前模拟退款/拒付率 ${state.refundRatePct.toFixed(1)}% 处于安全区间。`}`,
    ``,
    `---`,
    `*Generated by SoloPay & LaunchKit v1.0 · SoloForge Labs*`
  );
  downloadFile(`solopay-cfo-audit-${dateStr}.md`, lines.join('\n'));
  showToast(state.lang === 'zh' ? '已下载 CFO 审计报告 (.md)' : 'Downloaded CFO Audit Report (.md)', 'success');
}

/* ---------- VIEW 2: Multi-Project Launch Readiness Workspace ---------- */
function renderProjectSelect() {
  const sel = $('project-select');
  if (!sel) return;
  const active = getActiveProject();
  sel.innerHTML = state.workspaces.map((p) => `<option value="${esc(p.id)}" ${p.id === active.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('');
  const delBtn = $('btn-proj-delete');
  if (delBtn) delBtn.disabled = state.workspaces.length <= 1;
}

function openProjectDrawer(mode) {
  state.drawerMode = mode;
  const drawer = $('project-drawer');
  const input = $('project-drawer-input');
  const label = $('project-drawer-label');
  drawer.hidden = false;
  if (mode === 'new') {
    label.textContent = state.lang === 'zh' ? '新建项目名称' : 'New Project Name';
    input.value = '';
    input.placeholder = state.lang === 'zh' ? '例如：AI 工具站出海 v1' : 'e.g., AI Micro-SaaS Launch';
  } else {
    label.textContent = state.lang === 'zh' ? '重命名当前项目' : 'Rename Active Project';
    input.value = getActiveProject().name;
  }
  setTimeout(() => input.focus(), 40);
}

function saveProjectDrawer() {
  const val = ($('project-drawer-input').value || '').trim();
  if (!val) {
    showToast(state.lang === 'zh' ? '请输入项目名称' : 'Please enter a project name', 'warn');
    return;
  }
  if (state.drawerMode === 'new') {
    const proj = defaultProject(val);
    state.workspaces.push(proj);
    state.activeProjectId = proj.id;
    showToast(state.lang === 'zh' ? `已创建项目：${val}` : `Created project: ${val}`, 'success');
  } else {
    const proj = getActiveProject();
    proj.name = val;
    showToast(state.lang === 'zh' ? `已重命名为：${val}` : `Renamed to: ${val}`, 'success');
  }
  saveWorkspaces();
  $('project-drawer').hidden = true;
  state.drawerMode = null;
  renderChecklist();
}

function renderChecklist() {
  const proj = getActiveProject();
  renderProjectSelect();

  const allItems = CHECKLIST_GROUPS.flatMap((g) => g.items);
  const totalCount = allItems.length;
  const doneCount = allItems.filter((it) => proj.done[it.id]).length;
  const p0Items = allItems.filter((it) => it.priority === 'P0');
  const p0Done = p0Items.filter((it) => proj.done[it.id]).length;
  const p0Remaining = p0Items.length - p0Done;

  // Weighted readiness score: P0 = 3 pts, P1 = 1 pt
  let maxScore = 0;
  let earnedScore = 0;
  allItems.forEach((it) => {
    const w = it.priority === 'P0' ? 3 : 1;
    maxScore += w;
    if (proj.done[it.id]) earnedScore += w;
  });
  const score100 = maxScore > 0 ? Math.round((earnedScore / maxScore) * 100) : 0;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  $('nav-checklist-badge').textContent = `${doneCount}/${totalCount}`;
  $('checklist-score').textContent = String(score100);
  $('checklist-percent').textContent = `${pct}%`;
  $('checklist-count-label').textContent = state.lang === 'zh'
    ? `已完成 ${doneCount} / ${totalCount} 项`
    : `${doneCount} / ${totalCount} completed`;

  const p0Chip = $('checklist-p0-chip');
  p0Chip.textContent = `P0: ${p0Done}/${p0Items.length}`;
  p0Chip.className = `chip ${p0Remaining === 0 ? 'chip--emerald' : 'chip--rose'}`;

  // SVG Ring (circumference 2 * pi * 46 = 289.03)
  const circle = $('score-ring-circle');
  const offset = 289.03 * (1 - score100 / 100);
  circle.style.strokeDashoffset = offset.toFixed(2);
  circle.classList.toggle('is-ready', p0Remaining === 0);

  // Release Gate Status Banner
  const gateBanner = $('gate-status-banner');
  const gateText = $('gate-status-text');
  if (p0Remaining === 0) {
    gateBanner.className = 'gate-status-banner is-ready';
    gateText.textContent = state.lang === 'zh'
      ? `门禁已就绪（${score100}/100）：全部 ${p0Items.length} 项 P0 阻断项已清零，可进入正式发布评审！`
      : `Gate Ready (${score100}/100): All ${p0Items.length} P0 blockers cleared for launch review!`;
  } else if (p0Remaining >= 7) {
    gateBanner.className = 'gate-status-banner is-critical';
    gateText.textContent = state.lang === 'zh'
      ? `门禁未放行：仍有 ${p0Remaining} 项 P0 阻断项未完成，暂不建议对外收款或公网发布。`
      : `Gate Blocked: ${p0Remaining} P0 critical blockers remain before public launch.`;
  } else {
    gateBanner.className = 'gate-status-banner is-blocked';
    gateText.textContent = state.lang === 'zh'
      ? `门禁收尾中：仅剩 ${p0Remaining} 项 P0 阻断项待清零，完成后即可放行上线。`
      : `Almost Ready: ${p0Remaining} P0 blocker(s) left before release gate clears.`;
  }

  // Group Summary Pills
  $('checklist-group-summary').innerHTML = CHECKLIST_GROUPS.map((g) => {
    const gDone = g.items.filter((i) => proj.done[i.id]).length;
    return `<span class="group-pill">${esc(state.lang === 'zh' ? g.title : g.titleEn)} · ${gDone}/${g.items.length}</span>`;
  }).join('');

  // Render Groups
  const groupsWrap = $('checklist-groups');
  groupsWrap.innerHTML = CHECKLIST_GROUPS.map((g) => {
    const gDone = g.items.filter((i) => proj.done[i.id]).length;
    const isCollapsed = Boolean(state.collapsedGroups[g.id]);
    const visibleItems = g.items.filter((it) => {
      if (state.checkFilter === 'todo') return !proj.done[it.id];
      if (state.checkFilter === 'done') return Boolean(proj.done[it.id]);
      if (state.checkFilter === 'p0') return it.priority === 'P0';
      return true;
    });

    const listHtml = visibleItems.map((it) => {
      const checked = Boolean(proj.done[it.id]);
      const note = proj.notes[it.id] || '';
      const noteOpen = Boolean(state.expandedNotes[it.id]);
      const pChip = it.priority === 'P0' ? 'chip--rose' : 'chip--muted';
      const scopeChip = it.scope === 'GL' ? 'chip--sky' : (it.scope === 'CN' ? 'chip--emerald' : 'chip--muted');
      return `
        <div class="check-item ${checked ? 'is-done' : ''}">
          <div class="check-item__row">
            <label class="check-item__main">
              <input type="checkbox" data-check-id="${it.id}" ${checked ? 'checked' : ''} />
              <div>
                <div class="check-item__title">${esc(state.lang === 'zh' ? it.title : it.titleEn)}</div>
                <div class="check-item__hint">${esc(state.lang === 'zh' ? it.hint : it.hintEn)}</div>
              </div>
            </label>
            <div class="check-item__meta">
              <span class="chip ${pChip}">${it.priority}</span>
              <span class="chip ${scopeChip}">${it.scope}</span>
              <button class="note-toggle-btn ${note ? 'has-note' : ''}" data-note-toggle="${it.id}" type="button" title="${state.lang === 'zh' ? '添加/编辑备注' : 'Add/edit note'}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                <span>${note ? (state.lang === 'zh' ? '已注' : 'Note') : ''}</span>
              </button>
            </div>
          </div>
          ${noteOpen ? `
            <div class="check-item__note-wrap">
              <input type="text" data-note-input="${it.id}" value="${esc(note)}" placeholder="${state.lang === 'zh' ? '输入本项目执行备注、链接或负责人...' : 'Add project-specific notes, links, or owner...'}" />
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="check-group ${isCollapsed ? 'is-collapsed' : ''}" data-group-id="${g.id}">
        <button class="check-group__head" type="button" data-toggle-group="${g.id}">
          <div class="check-group__title-wrap">
            <span class="check-group__title">${esc(state.lang === 'zh' ? g.title : g.titleEn)}</span>
            <span class="check-group__count">${gDone}/${g.items.length}</span>
          </div>
          <svg class="check-group__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="check-group__list">${listHtml || `<div class="muted" style="padding:10px;font-size:12.5px">${state.lang === 'zh' ? '当前筛选下无匹配项' : 'No matching items'}</div>`}</div>
      </div>
    `;
  }).join('');

  groupsWrap.querySelectorAll('[data-toggle-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const gid = btn.dataset.toggleGroup;
      state.collapsedGroups[gid] = !state.collapsedGroups[gid];
      renderChecklist();
    });
  });

  groupsWrap.querySelectorAll('[data-check-id]').forEach((cb) => {
    cb.addEventListener('change', () => {
      proj.done[cb.dataset.checkId] = cb.checked;
      saveWorkspaces();
      renderChecklist();
    });
  });

  groupsWrap.querySelectorAll('[data-note-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.noteToggle;
      state.expandedNotes[id] = !state.expandedNotes[id];
      renderChecklist();
    });
  });

  groupsWrap.querySelectorAll('[data-note-input]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const id = inp.dataset.noteInput;
      proj.notes[id] = inp.value;
      saveWorkspaces();
    });
  });
}

function exportChecklistMarkdown() {
  const proj = getActiveProject();
  const dateStr = new Date().toISOString().slice(0, 10);
  const allItems = CHECKLIST_GROUPS.flatMap((g) => g.items);
  const doneCount = allItems.filter((it) => proj.done[it.id]).length;
  const p0Left = allItems.filter((it) => it.priority === 'P0' && !proj.done[it.id]).length;
  const lines = [
    `# 首发准备度自检报告 — ${proj.name}`,
    ``,
    `- 生成日期：${dateStr}`,
    `- 完成进度：${doneCount} / ${allItems.length}`,
    `- P0 阻断门禁状态：${p0Left === 0 ? '已就绪（0 项遗留）' : `未放行（仍剩 ${p0Left} 项 P0）`}`,
    ``,
  ];
  CHECKLIST_GROUPS.forEach((g) => {
    lines.push(`## ${g.title}`);
    g.items.forEach((it) => {
      const mark = proj.done[it.id] ? 'x' : ' ';
      const note = proj.notes[it.id] ? ` — 备注：${proj.notes[it.id]}` : '';
      lines.push(`- [${mark}] **[${it.priority} / ${it.scope}]** ${it.title}${note}`);
    });
    lines.push('');
  });
  downloadFile(`launch-readiness-${dateStr}.md`, lines.join('\n'));
  showToast(state.lang === 'zh' ? '已导出自检报告 (.md)' : 'Exported readiness report (.md)', 'success');
}

function exportWorkspaceJson() {
  if (!state.isPro) {
    openCheckoutModal();
    showToast(state.lang === 'zh' ? '工作区 JSON 备份与恢复为 Pro 专属能力' : 'JSON Backup/Restore requires LaunchKit Pro', 'warn');
    return;
  }
  const payload = {
    schema: 'solopay-workspace-v1',
    exportedAt: new Date().toISOString(),
    activeProjectId: state.activeProjectId,
    workspaces: state.workspaces,
  };
  downloadFile(`solopay-workspaces-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
  showToast(state.lang === 'zh' ? '已导出工作区备份 (.json)' : 'Exported workspace backup (.json)', 'success');
}

function importWorkspaceJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'));
      if (!parsed || !Array.isArray(parsed.workspaces) || !parsed.workspaces.length) {
        throw new Error('INVALID_SCHEMA');
      }
      state.workspaces = parsed.workspaces.map((w, idx) => ({
        id: String(w.id || `proj_imp_${idx}`),
        name: String(w.name || `Imported Project ${idx + 1}`).slice(0, 60),
        done: w.done && typeof w.done === 'object' ? w.done : {},
        notes: w.notes && typeof w.notes === 'object' ? w.notes : {},
        createdAt: String(w.createdAt || new Date().toISOString().slice(0, 10)),
      }));
      state.activeProjectId = parsed.activeProjectId && state.workspaces.some((p) => p.id === parsed.activeProjectId)
        ? parsed.activeProjectId
        : state.workspaces[0].id;
      saveWorkspaces();
      renderChecklist();
      showToast(state.lang === 'zh' ? `已恢复 ${state.workspaces.length} 个项目工作区` : `Restored ${state.workspaces.length} workspace(s)`, 'success');
    } catch {
      showToast(state.lang === 'zh' ? 'JSON 备份文件格式无效' : 'Invalid workspace JSON file', 'error');
    }
  };
  reader.readAsText(file);
}

/* ---------- VIEW 3: 3 Tones × 8 Channels + Legal HTML Generator ---------- */
function getGeneratorInputs() {
  const refundDaysRaw = Number($('gen-refund-days').value);
  const refundDays = Number.isFinite(refundDaysRaw) ? Math.max(0, Math.min(90, Math.round(refundDaysRaw))) : 14;
  return {
    name: ($('gen-name').value || 'SoloPay & LaunchKit').trim(),
    entity: ($('gen-entity').value || 'SoloForge Labs').trim(),
    tagline: ($('gen-tagline').value || '').trim(),
    audience: ($('gen-audience').value || '独立开发者 / 一人公司').trim(),
    priceCn: ($('gen-price-cn').value || '¥69 买断').trim(),
    priceGl: ($('gen-price-gl').value || '$29 One-time').trim(),
    url: ($('gen-url').value || 'https://solopay.soloforgelabs.com').trim(),
    refundDays,
    proof: ($('gen-proof').value || '').trim(),
    email: ($('gen-email').value || 'support@soloforgelabs.com').trim(),
  };
}

function buildStandaloneLegalHtml(kind, p) {
  const today = new Date().toISOString().slice(0, 10);
  const safeName = esc(p.name);
  const safeEntity = esc(p.entity);
  const safeEmail = esc(p.email);
  const safeUrl = esc(p.url);
  const refundDays = p.refundDays;

  const titles = {
    privacy: { title: `Privacy Policy / 隐私政策 — ${safeName}`, h1: 'Privacy Policy / 隐私政策' },
    terms: { title: `Terms of Service / 服务条款 — ${safeName}`, h1: 'Terms of Service / 服务条款' },
    refund: { title: `Refund Policy / 退款保障 — ${safeName}`, h1: 'Refund Policy / 退款保障政策' },
  };

  const bodySections = {
    privacy: `
      <section>
        <h2>1. Data Minimization &amp; Local Storage / 数据最小化与本地存储</h2>
        <p>${safeEntity} designs <strong>${safeName}</strong> with a local-first architecture. Your inputs, checklists, and preferences are stored directly in your browser's <code>localStorage</code> and are not uploaded to our servers.</p>
        <p>${safeEntity} 为 <strong>${safeName}</strong> 采用本地优先架构，你的测算参数、清单进度与偏好默认仅存储于本机浏览器 <code>localStorage</code>，不会上传至我方服务器。</p>
      </section>
      <section>
        <h2>2. Payment Processing / 支付与订单信息处理</h2>
        <p>Payments are securely processed by authorized Merchant of Record partners (Polar.sh, Creem, or Paddle) or domestic payment providers. ${safeEntity} never stores raw credit card numbers or banking credentials.</p>
        <p>所有交易由授权的记录商户（Polar.sh、Creem、Paddle）或国内合规收银通道安全处理，${safeEntity} 绝不保存你的银行卡号或支付密码。</p>
      </section>
      <section>
        <h2>3. BYOK &amp; Third-Party Endpoints / 自备密钥直连说明</h2>
        <p>If you choose to enter an external API key (BYOK), requests travel directly from your browser to the endpoint you specify. ${safeEntity} does not proxy, log, or retain your API key.</p>
        <p>如你主动使用 BYOK 功能，请求将从浏览器直连你指定的服务端点，${safeEntity} 不代理、不记录、不保存你的 API Key。</p>
      </section>
      <section>
        <h2>4. Contact &amp; Rights / 隐私权利与联系方式</h2>
        <p>To request access, correction, or deletion of order-related contact records, email <a href="mailto:${safeEmail}">${safeEmail}</a>.</p>
        <p>如需查询、更正或删除订单相关联系信息，请发送邮件至 <a href="mailto:${safeEmail}">${safeEmail}</a>。</p>
      </section>`,
    terms: `
      <section>
        <h2>1. License Grant / 授权许可范围</h2>
        <p>Upon purchasing a Pro license for <strong>${safeName}</strong> from ${safeEntity}, you receive a non-exclusive, non-transferable license for personal or single-business commercial launch workflows. Reselling, redistributing, or forging license keys is strictly prohibited.</p>
        <p>购买 <strong>${safeName}</strong> Pro 授权后，你将获得非独占、不可转让的个人或单一经营主体商业使用许可；严禁转售、公开分发或伪造授权码。</p>
      </section>
      <section>
        <h2>2. Financial Estimates Disclaimer / 财务与费率估算免责</h2>
        <p>Fee rates, tax buffers, and FX conversions displayed inside ${safeName} are informational planning estimates and do not constitute tax, legal, or accounting advice. Always confirm final settlement fees on your payment provider dashboard.</p>
        <p>${safeName} 中的通道费率、税费缓冲与汇率测算仅供商业决策参考，不构成税务、法律或会计意见。最终扣费以各收款服务商账单为准。</p>
      </section>
      <section>
        <h2>3. Limitation of Liability / 责任限制</h2>
        <p>To the maximum extent permitted by law, ${safeEntity}'s total aggregate liability shall not exceed the amount actually paid by you for the product within the preceding 12 months.</p>
        <p>在法律允许的最大范围内，${safeEntity} 就本产品承担的累计责任总额不超过你在过去 12 个月内实际支付的购买金额。</p>
      </section>
      <section>
        <h2>4. Contact / 联系方式</h2>
        <p>Website: <a href="${safeUrl}">${safeUrl}</a> · Support: <a href="mailto:${safeEmail}">${safeEmail}</a></p>
      </section>`,
    refund: `
      <section>
        <h2>1. ${refundDays}-Day Fair Refund Guarantee / ${refundDays} 天公平退款保障</h2>
        <p>If <strong>${safeName}</strong> fails to work as described or does not meet your reasonable expectations, you may request a refund within <strong>${refundDays} calendar days</strong> of your purchase date.</p>
        <p>若 <strong>${safeName}</strong> 未按描述正常运行或存在明显兼容问题，你可在购买后 <strong>${refundDays} 个自然日</strong>内申请公平退款。</p>
      </section>
      <section>
        <h2>2. How to Request a Refund / 退款申请步骤</h2>
        <p>Send an email to <a href="mailto:${safeEmail}">${safeEmail}</a> with your Order ID, purchase email, and a brief reason. We respond within 2 business days.</p>
        <p>请发送邮件至 <a href="mailto:${safeEmail}">${safeEmail}</a>，附上订单号、下单邮箱与简要原因，我们将在 2 个工作日内人工复核回复。</p>
      </section>
      <section>
        <h2>3. Refund Method &amp; Processing Time / 原路退回时效</h2>
        <p>Approved refunds are issued back to your original payment method through Polar.sh, Creem, Paddle, or your domestic payment rail. Typical bank posting takes 3–10 business days.</p>
        <p>审核通过后款项将原路退回至原支付方式，具体到账时间取决于发卡行或支付渠道（通常 3–10 个工作日）。</p>
      </section>
      <section>
        <h2>4. Chargebacks / 拒付沟通倡议</h2>
        <p>Please contact <a href="mailto:${safeEmail}">${safeEmail}</a> before opening a card dispute so we can resolve your request quickly and transparently.</p>
        <p>在发起信用卡争议/拒付前，欢迎优先联系 <a href="mailto:${safeEmail}">${safeEmail}</a>，我们将快速妥善协助处理。</p>
      </section>`,
  };

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${titles[kind].title}</title>
  <style>
    :root { color-scheme: light dark; --bg: #0f172a; --card: #1e293b; --text: #f8fafc; --muted: #94a3b8; --accent: #10b981; --border: rgba(148,163,184,.2); }
    @media (prefers-color-scheme: light) { :root { --bg: #f8fafc; --card: #ffffff; --text: #0f172a; --muted: #475569; --accent: #059669; --border: #e2e8f0; } }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; padding: 32px 16px; }
    main { max-width: 780px; margin: 0 auto; background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 32px 28px; }
    h1 { margin: 0 0 8px; font-size: 26px; }
    h2 { margin: 24px 0 8px; font-size: 17px; color: var(--accent); }
    p { margin: 8px 0; }
    .meta { color: var(--muted); font-size: 13px; margin-bottom: 20px; border-bottom: 1px solid var(--border); padding-bottom: 14px; }
    a { color: var(--accent); }
    code { font-family: ui-monospace, Menlo, monospace; font-size: 0.92em; padding: 1px 5px; border-radius: 4px; background: rgba(148,163,184,.16); }
    footer { margin-top: 28px; padding-top: 14px; border-top: 1px solid var(--border); font-size: 12.5px; color: var(--muted); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; }
  </style>
</head>
<body>
  <main>
    <h1>${titles[kind].h1}</h1>
    <div class="meta">Entity / 主体：<strong>${safeEntity}</strong> · Product / 产品：<strong>${safeName}</strong> · Effective Date / 生效日期：${today}</div>
    ${bodySections[kind]}
    <footer>
      <span>© ${new Date().getFullYear()} ${safeEntity}</span>
      <span><a href="./privacy.html">Privacy</a> · <a href="./terms.html">Terms</a> · <a href="./refund.html">Refunds</a></span>
    </footer>
  </main>
</body>
</html>`;
}

function generateOutputs() {
  const p = getGeneratorInputs();
  const tone = state.tone;

  const toneHookZh = tone === 'data'
    ? '算完 8 大收款通道的隐藏扣费后，我才发现单笔毛利被吃掉了近 7%–16%。'
    : tone === 'story'
      ? '踩完 Lemon Squeezy 关停通知和跨境结汇损耗的坑，我把一整套避坑表做成了零后端工作台。'
      : '用纯原生 ES6 + Web Crypto ECDSA P-256 离线公钥验签，我做了一个月服务器成本为 $0 的商业工作台。';
  const toneHookEn = tone === 'data'
    ? 'After modeling 8 CN & Global payment rails side-by-side, hidden FX & fixed fees were silently eating 6.5%–15.6%.'
    : tone === 'story'
      ? 'With Lemon Squeezy closing new signups (2026-11-16) and sunsetting (2027-03-31), I built a clean dual-track launch toolkit.'
      : 'Zero build step, zero external CDNs, offline PWA + Web Crypto ECDSA P-256 licensing: $0/mo server debt.';

  const xhs = `【封面图标题】2026 独立开发收款避坑！别再被隐性费率吞掉利润\n【适用人群】${p.audience}\n【切入调性】${tone === 'data' ? '数据算账流' : tone === 'story' ? '踩坑故事流' : '极客架构流'}\n\n---\nP1（封面钩子）：${toneHookZh}\nP2（避坑警示）：Lemon Squeezy 已于 2026-11-16 停新，2027-03-31 彻底停服！出海新项目建议切到 Polar.sh / Creem / Paddle。\nP3（国内实测）：面包多 7.0% 冷启动快 → 稳定后切微信/支付宝特约商户仅 0.6%。\nP4（出海实测）：Creem 综合 ~93.44% 净到手率、Polar.sh 原生 License Key 友好、美国 LLC 另有 $400/年维护费。\nP5（产品交付）：${p.name} — ${p.tagline}\nP6（行动指引）：${p.priceCn} / ${p.priceGl}（${p.url}）\n\n#独立开发者 #一人公司 #出海收款 #SaaS创业 #MoR`;

  const wechat = `# ${p.name} 复盘：${toneHookZh}\n\n## 一、为什么 2026 年必须重新算清双轨收款账？\n- 行业变动：Lemon Squeezy 已于 2026-11-16 关闭新卖家注册，并将于 2027-03-31 彻底停止交易与续费。\n- 核心痛点：多数 ${p.audience} 只看到表面 4%–5% 费率，忽略了国际卡缓冲、单笔固定费、0.3% 跨境结汇损耗以及美国 LLC 每年约 $400 固定维护摊销。\n\n## 二、8 大收款通道核心结论\n- 国内冷启动：面包多（7.0%），个人零执照快速跑通。\n- 国内终态：个体户 + 微信/支付宝特约商户（0.6%）。\n- 出海轻量：Polar.sh / Creem（代征全球 VAT，原生发码）。\n\n## 三、${p.name} 如何帮你在 10 分钟内备齐上线资产\n1. ${p.tagline}\n2. 证据亮点：${p.proof}\n3. 定价策略：${p.priceCn}（出海 ${p.priceGl}），${p.refundDays} 天公平退款保障。\n\n## 四、直达体验\n访问：${p.url}\n支持邮箱：${p.email}`;

  const jikeV2ex = `【分享】${p.name}：${toneHookZh}\n\n定位：面向 ${p.audience} 的离线收款测算 + 双轨首发工作台。\n\n核心解决 3 件事：\n1. 8 大国内外通道净到手率与 12 个月累计现金流交叉图（内置 0.3% 结汇与退款压力滑块）。\n2. 多项目 24 项上线门禁清单（P0 加权评分 + 本地 JSON 备份恢复）。\n3. 8 渠道文案裂变 + Pro 专属一键生成 MoR KYC 独立法务 HTML（privacy / terms / refund.html）。\n\n特别提示：Lemon Squeezy 已于 2026-11-16 停新并将于 2027-03-31 关停，出海请优先 Polar.sh / Creem。\n\n定价：${p.priceCn} / ${p.priceGl}（一次性买断，ECDSA P-256 离线公钥永久可用）\n网址：${p.url}`;

  const ph = `PRODUCT HUNT LAUNCH KIT — ${p.name}\n\nTagline (≤60 chars):\nDual-track payment calculator & MoR launch kit, offline.\n\nShort Description:\n${toneHookEn} Compare 8 CN & Global rails, simulate 12-mo cashflow vs US LLC, check 24 P0 launch gates, and export MoR-ready HTML legal pages.\n\nGallery 5-Slide Script:\nSlide 1: Hero — 8 CN & Global rails side-by-side + Lemon Squeezy 2026 sunset warning\nSlide 2: 12-Month Cumulative Cashflow SVG — Polar.sh vs Creem vs US LLC ($400/yr)\nSlide 3: Multi-Project 24-Point P0 Launch Gate Score Ring\nSlide 4: 3 Tones × 8 Channels Copy Studio + Live X Thread 280-char cards\nSlide 5: One-click standalone MoR Legal HTML Generator (privacy/terms/refund.html)\n\nFirst Maker Comment:\nHey PH! We built ${p.name} because ${p.audience} keep getting hit by hidden FX fees, fixed charges, and the 2026 Lemon Squeezy shutdown (new signups closed 2026-11-16, full sunset 2027-03-31).\n\nWhy one-time (${p.priceGl}) instead of a SaaS subscription? Zero server debt. Everything runs locally in your browser with optional BYOK AI and offline ECDSA P-256 license verification.\n\nTry the free workbench here: ${p.url}`;

  const hn = `Show HN: ${p.name} – Zero-dependency payment calculator & Web Crypto licensing\n\nURL: ${p.url}\n\nHi HN,\n\n${toneHookEn}\n\nTechnical notes:\n- Zero build pipeline, zero npm runtime deps, zero external CDNs; works offline as a PWA.\n- Asymmetric licensing using native browser Web Crypto ECDSA P-256 (SLK1.<b64url-payload>.<b64url-sig64>) so issued licenses stay verifiable offline forever.\n- Exact modeling of China domestic rails (0.6%–15.6%) and Global MoR rails (Polar.sh, Creem, Paddle) plus US LLC ($400/yr upkeep) crossover modeling.\n- Client-side BYOK (OpenAI-compatible) that connects straight from the browser to the user's endpoint.\n\nHappy to answer any questions about the payout formulas or offline Web Crypto implementation!`;

  const reddit = `Subreddit: r/SideProject\nTitle: After checking 8 payment rails post-Lemon Squeezy shutdown, I built a zero-server launch calculator\n\nHey everyone,\n\n${toneHookEn}\n\nThree lessons from putting the numbers in a spreadsheet (and turning it into a tool):\n1. Lemon Squeezy closed new sellers on 2026-11-16 and shuts down on 2027-03-31 — Polar.sh and Creem are much leaner starting points.\n2. At $29 price points, fixed fees ($0.30–$0.50) + 0.3% FX settlement add up faster than headline percentages suggest.\n3. A US LLC (~$400/yr baseline upkeep) rarely beats an MoR during your first 6–12 months.\n\nI packaged the free calculator, 24-point P0 launch checklist, and optional standalone HTML legal page generator into ${p.name} (${p.url}). Free tier covers all math & checklists; optional Pro is ${p.priceGl} one-time (${p.refundDays}-day refund). Feedback welcome!`;

  const tweets = [
    `1/5 ${toneHookEn}\n\nHere's the exact 2026 payout breakdown for ${p.audience}:`,
    `2/5 Alert: Lemon Squeezy closed new signups (2026-11-16) and sunsets 2027-03-31.\n\nFor new launches, compare Polar.sh (MoR + native keys), Creem (lean fees), and Paddle (B2B invoices).`,
    `3/5 At $29/order, fixed fees + 0.3% FX matter.\n\nWith ~$400/yr LLC upkeep, starting on MoR beats US LLC until recurring volume covers the fixed drag.`,
    `4/5 So we built ${p.name} (${p.url}):\n• 8 CN & Global rail calculator\n• 12-mo cashflow SVG\n• 24-point P0 launch gate\n• Standalone MoR legal HTML generator`,
    `5/5 Free calculator & checklist require zero signup.\n\nPro is ${p.priceGl} one-time (offline ECDSA P-256 key, ${p.refundDays}-day refund).\n\n#buildinpublic #indiehackers`,
  ];

  const emailCopy = `Subject: ${p.name} 正式发布 — 算清 2026 双轨收款净到手，10 分钟备齐 KYC 合规页\n\nHi,\n\n${toneHookZh}\n\n今天正式发布 ${p.name}：${p.tagline}\n\n你可以立即免费使用：\n• 8 大国内外收款通道拆解与退款压力滑块\n• 12 个月累计现金流与美国 LLC ($400/年) 临界交叉图\n• 多项目 24 项上线门禁检查单\n• 3 调性 × 8 渠道首发文案模板\n\n升级 LaunchKit Pro（${p.priceCn} / ${p.priceGl} 一次性买断，${p.refundDays} 天公平退款保障）即可额外解锁 CFO 审计报告、工作区 JSON 备份与 3 份独立 MoR 合规 HTML 网页生成器。\n\n直达体验：${p.url}\n有任何问题直接回复至 ${p.email}。\n\n— ${p.entity}`;

  state.tweetItems = tweets;
  state.outputs = {
    xiaohongshu: xhs,
    wechat_article: wechat,
    jike_v2ex: jikeV2ex,
    producthunt: ph,
    hackernews: hn,
    reddit,
    x_thread: tweets.join('\n\n---\n\n'),
    launch_email: emailCopy,
  };

  state.legalHtmlMap = {
    privacy: buildStandaloneLegalHtml('privacy', p),
    terms: buildStandaloneLegalHtml('terms', p),
    refund: buildStandaloneLegalHtml('refund', p),
  };

  renderActiveOutput();
}

function renderActiveOutput() {
  const preview = $('output-preview');
  const tweetCards = $('tweet-cards');
  const legalPanel = $('legal-gen-panel');
  const legalGate = $('legal-gate');
  const stdActions = $('standard-output-actions');
  const meta = $('output-meta');

  if (state.outTab === 'legal_pages') {
    preview.hidden = true;
    tweetCards.hidden = true;
    stdActions.hidden = true;
    legalPanel.hidden = false;
    legalGate.hidden = state.isPro;
    const html = state.legalHtmlMap[state.legalDoc] || '';
    $('legal-source-preview').textContent = html;
    meta.textContent = `${state.legalDoc}.html · ${html.length.toLocaleString()} bytes · ${state.lang === 'zh' ? '独立零依赖双语网页' : 'Standalone bilingual HTML'}`;
    return;
  }

  legalPanel.hidden = true;
  legalGate.hidden = true;
  stdActions.hidden = false;

  if (state.outTab === 'x_thread') {
    preview.hidden = true;
    tweetCards.hidden = false;
    meta.textContent = `X Thread · 5 tweets · ${state.lang === 'zh' ? '单条 280 字符实时计数' : 'Live 280-char counter per tweet'}`;
    tweetCards.innerHTML = state.tweetItems.map((tw, idx) => {
      const len = tw.length;
      const pct = Math.min(100, (len / 280) * 100);
      const cls = len > 280 ? 'is-over' : (len > 240 ? 'is-warn' : '');
      return `
        <div class="tweet-card">
          <div class="tweet-card__head">
            <span class="tweet-card__index">Tweet ${idx + 1} / ${state.tweetItems.length}</span>
            <button class="btn btn--ghost btn--sm" data-copy-tweet="${idx}" type="button">${state.lang === 'zh' ? '复制此条' : 'Copy'}</button>
          </div>
          <p class="tweet-card__body">${esc(tw)}</p>
          <div class="tweet-card__foot">
            <div class="tweet-meter">
              <div class="tweet-meter__track"><div class="tweet-meter__fill ${cls}" style="width:${pct.toFixed(1)}%"></div></div>
              <span class="tweet-meter__count ${len > 280 ? 'is-over' : ''}">${len}/280</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
    tweetCards.querySelectorAll('[data-copy-tweet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.copyTweet);
        copyText(state.tweetItems[idx] || '', state.lang === 'zh' ? `已复制第 ${idx + 1} 条推文` : `Copied tweet ${idx + 1}`);
      });
    });
    return;
  }

  tweetCards.hidden = true;
  preview.hidden = false;
  const content = state.outputs[state.outTab] || '';
  preview.textContent = content;
  meta.textContent = `${state.outTab} · ${state.tone} · ${content.length.toLocaleString()} ${state.lang === 'zh' ? '字符' : 'chars'}`;
}

function downloadLegalPage(kind) {
  if (!state.isPro) {
    openCheckoutModal();
    showToast(state.lang === 'zh' ? '独立法务网页生成器为 Pro 专属能力' : 'Legal HTML Generator requires LaunchKit Pro', 'warn');
    return;
  }
  const html = state.legalHtmlMap[kind];
  if (!html) return;
  downloadFile(`${kind}.html`, html, 'text/html;charset=utf-8');
  showToast(state.lang === 'zh' ? `已下载独立网页 ${kind}.html` : `Downloaded ${kind}.html`, 'success');
}

function exportFullBundle() {
  if (!state.isPro) {
    openCheckoutModal();
    showToast(state.lang === 'zh' ? '全量 Bundle 导出为 Pro 专属能力' : 'Full Bundle export requires LaunchKit Pro', 'warn');
    return;
  }
  const p = getGeneratorInputs();
  const dateStr = new Date().toISOString().slice(0, 10);
  const mdSections = Object.entries(state.outputs).map(([k, v]) => `## ${k}\n\n${v}`);
  downloadFile(`launch-bundle-${dateStr}.md`, `# ${p.name} — Launch Copy Bundle (${dateStr})\n\n` + mdSections.join('\n\n---\n\n'));
  downloadFile(`launch-bundle-${dateStr}.json`, JSON.stringify({
    exportedAt: new Date().toISOString(),
    product: p,
    tone: state.tone,
    outputs: state.outputs,
    tweets: state.tweetItems,
  }, null, 2), 'application/json;charset=utf-8');
  showToast(state.lang === 'zh' ? '已导出全量 Launch Bundle（.md + .json）' : 'Exported Launch Bundle (.md + .json)', 'success');
}

async function runByokPolish() {
  if (state.outTab === 'legal_pages') {
    showToast(state.lang === 'zh' ? '请切换到任意文案渠道标签再执行 AI 润色' : 'Switch to a copy channel tab to run BYOK polish', 'warn');
    return;
  }
  const baseUrl = ($('byok-base-url').value || '').trim().replace(/\/+$/, '');
  const model = ($('byok-model').value || '').trim();
  const apiKey = ($('byok-api-key').value || '').trim();
  const persist = $('byok-persist').checked;
  const statusEl = $('byok-status');

  try {
    if (persist) {
      localStorage.setItem(STORAGE_KEYS.byok, JSON.stringify({ persist: true, baseUrl, model, apiKey }));
    } else {
      localStorage.removeItem(STORAGE_KEYS.byok);
    }
  } catch { /* ignore */ }

  if (!baseUrl || !model || !apiKey) {
    statusEl.innerHTML = `<span class="text-amber">${state.lang === 'zh' ? '请填写完整的 Base URL、Model 与 API Key。' : 'Please provide Base URL, Model, and API Key.'}</span>`;
    return;
  }

  const activeText = state.outputs[state.outTab] || '';
  statusEl.innerHTML = `<span class="text-sky">${state.lang === 'zh' ? '正在从浏览器直连你的 Endpoint 润色中…' : 'Connecting directly to your endpoint…'}</span>`;
  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.6,
        messages: [
          { role: 'system', content: 'You are a senior indie-product launch copywriter. Keep factual numbers (like Lemon Squeezy 2026-11-16 / 2027-03-31 dates and prices) accurate. Output polished copy directly.' },
          { role: 'user', content: `Polish this ${state.outTab} launch draft for higher conversion and natural human voice:\n\n${activeText}` },
        ],
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const polished = data?.choices?.[0]?.message?.content?.trim();
    if (!polished) throw new Error('EMPTY_RESPONSE');
    state.outputs[state.outTab] = polished;
    if (state.outTab === 'x_thread') {
      state.tweetItems = polished.split(/\n{2,}---\n{2,}|\n(?=[1-5]\/5)/).map((s) => s.trim()).filter(Boolean).slice(0, 5);
    }
    renderActiveOutput();
    statusEl.innerHTML = `<span class="text-emerald">${state.lang === 'zh' ? '已完成 BYOK 直连润色。' : 'BYOK polish complete.'}</span>`;
  } catch (err) {
    statusEl.innerHTML = `<span class="text-rose">${state.lang === 'zh' ? '直连失败（请检查 Endpoint CORS 与 Key）：' : 'Request failed (check CORS & key): '}${esc(err.message)}</span>`;
  }
}

/* ---------- Checkout Modal & Onboarding Guide ---------- */
function openCheckoutModal() {
  $('checkout-modal').hidden = false;
  $('order-guide-panel').hidden = true;
  $('license-feedback').textContent = '';
  updateLicenseUI();
}

function closeCheckoutModal() {
  $('checkout-modal').hidden = true;
}

function handleCheckoutRouteClick(route) {
  const urls = APP_CONFIG.checkoutUrls || {};
  const target = String(urls[route] || '').trim();
  if (/^https?:\/\//i.test(target)) {
    window.open(target, '_blank', 'noopener,noreferrer');
    return;
  }

  state.selectedOrderRoute = route;
  const info = ROUTE_LABELS[route] || { zh: route, en: route, price: '$29' };
  const supportEmail = APP_CONFIG.supportEmail || 'support@soloforgelabs.com';
  const subject = encodeURIComponent(`[Order] SoloPay & LaunchKit Pro — ${route} (${info.price})`);
  const bodyText = `Hi SoloForge Labs,\n\nI would like to purchase SoloPay & LaunchKit Pro (${info.price} one-time).\nPreferred rail: ${route}\nBuyer email (for SLK1 license binding): \n\nThanks!`;
  $('order-guide-title').textContent = state.lang === 'zh'
    ? `开通指引：${info.zh}`
    : `Direct Order Guide: ${info.en}`;
  $('order-guide-body').textContent = state.lang === 'zh'
    ? `当前 ${info.zh} 直链正在同步最终商户参数。你可以点击下方复制登记邮件并发送至 ${supportEmail}，我们将在工作日 2 小时内回复付款指引并在核实后签发官方 ECDSA P-256 授权码。`
    : `Direct checkout for ${info.en} is completing final merchant activation. Copy the registration template and email ${supportEmail}; we will reply with payment instructions and issue your signed SLK1 license key within 2 business hours.`;
  $('link-mailto-order').href = `mailto:${supportEmail}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  $('order-guide-panel').hidden = false;
}

async function handleActivateLicense() {
  const rawKey = ($('input-license-key').value || '').trim();
  const rawEmail = ($('input-license-email').value || '').trim();
  const feedback = $('license-feedback');
  const btn = $('btn-activate-license');
  const btnText = $('btn-activate-text');

  if (!rawKey) {
    feedback.innerHTML = `<span class="text-amber">${state.lang === 'zh' ? '请先粘贴 SLK1. 开头的正式授权码。' : 'Please enter your SLK1. license key.'}</span>`;
    return;
  }

  btn.disabled = true;
  btnText.textContent = state.lang === 'zh' ? '安全验签中…' : 'Verifying…';
  try {
    const res = await verifyLicense(rawKey, rawEmail);
    if (!res.valid) {
      feedback.innerHTML = `<span class="text-rose">${esc(mapLicenseError(res.reason))}</span>`;
      showToast(state.lang === 'zh' ? '授权码校验未通过' : 'License verification failed', 'error');
      return;
    }

    state.isPro = true;
    state.licenseKey = rawKey;
    state.licenseEmail = rawEmail;
    state.licensePayload = res.payload;
    state.licenseVerifyMode = res.mode;
    try {
      localStorage.setItem(STORAGE_KEYS.license, JSON.stringify({
        key: rawKey,
        email: rawEmail,
      }));
    } catch { /* ignore */ }

    updateLicenseUI();
    renderActiveOutput();
    showToast(state.lang === 'zh' ? 'LaunchKit Pro 已通过签名验证并激活！' : 'LaunchKit Pro verified and activated!', 'success');
  } finally {
    btn.disabled = false;
    btnText.textContent = t('btnActivate');
  }
}

function handleDeactivateLicense() {
  state.isPro = false;
  state.licenseKey = '';
  state.licenseEmail = '';
  state.licensePayload = null;
  state.licenseVerifyMode = '';
  try { localStorage.removeItem(STORAGE_KEYS.license); } catch { /* ignore */ }
  $('input-license-key').value = '';
  $('input-license-email').value = '';
  updateLicenseUI();
  renderActiveOutput();
  showToast(state.lang === 'zh' ? '已解除本机授权绑定' : 'License unbound from this browser', 'info');
}

/* ---------- Event Binding & Boot ---------- */
function bindEvents() {
  // Navigation tabs
  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  window.addEventListener('hashchange', () => {
    parseHashRoute();
    switchTab(state.tab, false);
    applyLanguage();
  });

  // Theme & Language
  $('btn-theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });
  $('btn-lang-zh').addEventListener('click', () => {
    state.lang = 'zh';
    try { localStorage.setItem(STORAGE_KEYS.lang, 'zh'); } catch { /* ignore */ }
    applyLanguage();
  });
  $('btn-lang-en').addEventListener('click', () => {
    state.lang = 'en';
    try { localStorage.setItem(STORAGE_KEYS.lang, 'en'); } catch { /* ignore */ }
    applyLanguage();
  });

  // Calculator Presets & Inputs
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      state.priceCn = preset.priceCn;
      state.priceGl = preset.priceGl;
      $('input-price').value = state.lang === 'zh' ? state.priceCn : state.priceGl;
      document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCalculator();
    });
  });

  $('input-price').addEventListener('input', (e) => {
    const val = Math.max(0.01, Number(e.target.value) || 0);
    if (state.lang === 'zh') state.priceCn = val;
    else state.priceGl = val;
    renderCalculator();
  });
  $('input-sales').addEventListener('input', (e) => {
    state.sales = Math.max(1, Math.min(100000, Math.round(Number(e.target.value) || 1)));
    renderCalculator();
  });
  $('input-fixed-cost').addEventListener('input', (e) => {
    const val = Math.max(0, Number(e.target.value) || 0);
    if (state.lang === 'zh') state.fixedCostCn = val;
    else state.fixedCostGl = val;
    renderCalculator();
  });
  $('input-refund-rate').addEventListener('input', (e) => {
    state.refundRatePct = Math.max(0, Math.min(10, Number(e.target.value) || 0));
    renderCalculator();
  });

  document.querySelectorAll('[data-market]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.marketFilter = btn.dataset.market;
      document.querySelectorAll('[data-market]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCalculator();
    });
  });

  $('btn-sync-fx').addEventListener('click', () => {
    if (state.lang === 'zh') state.priceGl = Math.max(1, Math.round((state.priceCn / FX_RATE_USD_TO_CNY) * 100) / 100);
    else state.priceCn = Math.max(1, Math.round(state.priceGl * FX_RATE_USD_TO_CNY * 100) / 100);
    renderCalculator();
    showToast(state.lang === 'zh' ? '已按 1 USD = 7.20 CNY 同步对标价' : 'Synced counterpart price @ 7.20 FX', 'success');
  });
  $('btn-share-calc').addEventListener('click', () => {
    copyText(buildShareUrl(), state.lang === 'zh' ? '已复制带参数的测算分享链接' : 'Copied shareable calculator link');
  });
  $('btn-export-calc-csv').addEventListener('click', exportCalculatorCsv);
  $('btn-export-cfo-md').addEventListener('click', exportCfoAuditReport);
  $('btn-print-cfo').addEventListener('click', () => window.print());

  // Checklist Workspace
  $('project-select').addEventListener('change', (e) => {
    state.activeProjectId = e.target.value;
    saveWorkspaces();
    renderChecklist();
  });
  $('btn-proj-new').addEventListener('click', () => openProjectDrawer('new'));
  $('btn-proj-rename').addEventListener('click', () => openProjectDrawer('rename'));
  $('btn-proj-delete').addEventListener('click', () => {
    if (state.workspaces.length <= 1) return;
    const idx = state.workspaces.findIndex((p) => p.id === state.activeProjectId);
    const removed = state.workspaces[idx]?.name || '';
    state.workspaces.splice(idx, 1);
    state.activeProjectId = state.workspaces[0].id;
    saveWorkspaces();
    renderChecklist();
    showToast(state.lang === 'zh' ? `已删除项目：${removed}` : `Deleted project: ${removed}`, 'info');
  });
  $('btn-project-drawer-save').addEventListener('click', saveProjectDrawer);
  $('btn-project-drawer-cancel').addEventListener('click', () => {
    $('project-drawer').hidden = true;
    state.drawerMode = null;
  });
  $('btn-reset-checklist').addEventListener('click', () => {
    const proj = getActiveProject();
    proj.done = {};
    saveWorkspaces();
    renderChecklist();
    showToast(state.lang === 'zh' ? '已重置当前项目勾选进度' : 'Reset current project checklist', 'info');
  });
  document.querySelectorAll('[data-check-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.checkFilter = btn.dataset.checkFilter;
      document.querySelectorAll('[data-check-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderChecklist();
    });
  });
  $('btn-export-checklist').addEventListener('click', exportChecklistMarkdown);
  $('btn-export-workspace-json').addEventListener('click', exportWorkspaceJson);
  $('btn-import-workspace-json').addEventListener('click', () => {
    if (!state.isPro) {
      openCheckoutModal();
      showToast(state.lang === 'zh' ? '工作区 JSON 恢复为 Pro 专属能力' : 'Workspace restore requires LaunchKit Pro', 'warn');
      return;
    }
    $('input-import-json').click();
  });
  $('input-import-json').addEventListener('change', (e) => {
    importWorkspaceJson(e.target.files?.[0]);
    e.target.value = '';
  });

  // Generator & Legal HTML
  document.querySelectorAll('[data-tone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tone = btn.dataset.tone;
      document.querySelectorAll('[data-tone]').forEach((b) => b.classList.toggle('is-active', b === btn));
      generateOutputs();
    });
  });
  document.querySelectorAll('.out-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.outTab = btn.dataset.out;
      document.querySelectorAll('.out-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderActiveOutput();
    });
  });
  document.querySelectorAll('[data-legal-doc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.legalDoc = btn.dataset.legalDoc;
      document.querySelectorAll('[data-legal-doc]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderActiveOutput();
    });
  });
  $('btn-generate').addEventListener('click', () => {
    generateOutputs();
    showToast(state.lang === 'zh' ? '已重新生成 8 渠道文案与 3 份法务网页' : 'Regenerated 8 channels & 3 legal HTML pages', 'success');
  });
  $('btn-fill-sample').addEventListener('click', () => {
    $('gen-name').value = 'SoloPay & LaunchKit';
    $('gen-entity').value = 'SoloForge Labs';
    $('gen-tagline').value = '2026 国内外 8 大收款通道净到手测算 + 12 个月现金流模拟 + MoR 独立法务网页生成器，纯静态离线可用。';
    $('gen-audience').value = '独立开发者 / 一人公司 / 出海创客';
    $('gen-price-cn').value = '¥69 买断';
    $('gen-price-gl').value = '$29 One-time';
    $('gen-url').value = 'https://solopay.soloforgelabs.com';
    $('gen-refund-days').value = '14';
    $('gen-proof').value = '内置 Lemon Squeezy 2026-11-16 停新 / 2027-03-31 关停警示；纯静态托管零服务器负债，月基础设施成本 ≤ ¥120。';
    $('gen-email').value = 'support@soloforgelabs.com';
    generateOutputs();
  });
  $('btn-copy-output').addEventListener('click', () => copyText(state.outputs[state.outTab] || ''));
  $('btn-download-single').addEventListener('click', () => {
    const content = state.outputs[state.outTab] || '';
    downloadFile(`launchkit-${state.outTab}-${new Date().toISOString().slice(0, 10)}.md`, content);
    showToast(state.lang === 'zh' ? `已下载 ${state.outTab}.md` : `Downloaded ${state.outTab}.md`, 'success');
  });
  $('btn-dl-privacy').addEventListener('click', () => downloadLegalPage('privacy'));
  $('btn-dl-terms').addEventListener('click', () => downloadLegalPage('terms'));
  $('btn-dl-refund').addEventListener('click', () => downloadLegalPage('refund'));
  $('btn-export-bundle').addEventListener('click', exportFullBundle);
  $('btn-gate-upgrade').addEventListener('click', openCheckoutModal);
  $('btn-byok-enhance').addEventListener('click', runByokPolish);

  // Pricing Actions
  $('btn-pricing-try-free').addEventListener('click', () => switchTab('calculator'));
  $('btn-pricing-buy-pro').addEventListener('click', openCheckoutModal);

  // Checkout Modal & License
  $('btn-open-checkout').addEventListener('click', openCheckoutModal);
  $('btn-close-modal').addEventListener('click', closeCheckoutModal);
  $('checkout-modal').addEventListener('click', (e) => {
    if (e.target === $('checkout-modal')) closeCheckoutModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('checkout-modal').hidden) closeCheckoutModal();
  });
  document.querySelectorAll('.route-btn').forEach((btn) => {
    btn.addEventListener('click', () => handleCheckoutRouteClick(btn.dataset.route));
  });
  $('btn-close-order-guide').addEventListener('click', () => {
    $('order-guide-panel').hidden = true;
  });
  $('btn-copy-order-email').addEventListener('click', () => {
    const info = ROUTE_LABELS[state.selectedOrderRoute] || { price: '$29' };
    const text = `收件人：${APP_CONFIG.supportEmail || 'support@soloforgelabs.com'}\n主题：[Order] SoloPay & LaunchKit Pro — ${state.selectedOrderRoute} (${info.price})\n\n你好 SoloForge Labs，\n我想购买 SoloPay & LaunchKit Pro（${info.price} 一次性买断）。\n意向通道：${state.selectedOrderRoute}\n授权绑定邮箱：\n`;
    copyText(text, state.lang === 'zh' ? '已复制开通登记邮件模板' : 'Copied order email template');
  });
  $('btn-activate-license').addEventListener('click', handleActivateLicense);
  $('btn-deactivate-license').addEventListener('click', handleDeactivateLicense);
}

function registerServiceWorker() {
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* ignore SW errors on restricted origins */ });
    });
  }
}

async function init() {
  await loadState();
  parseHashRoute();
  applyTheme(state.theme);
  bindEvents();
  switchTab(state.tab, false);
  applyLanguage();
  registerServiceWorker();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
