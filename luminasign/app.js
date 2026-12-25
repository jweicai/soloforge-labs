/**
 * LuminaSign Studio — Interactive Live Wall Studio & Conversion Engine
 * Pure vanilla JavaScript, zero external dependencies, zero hidden pricing data.
 */
(function initLuminaSignApp() {
  'use strict';

  const CFG = window.LUMINASIGN_CONFIG;
  if (!CFG) {
    throw new Error('LUMINASIGN_CONFIG missing. Ensure config.js loads before app.js.');
  }

  const STORAGE_THEME = 'luminasign_theme';
  const STORAGE_LANG = 'luminasign_lang';

  const I18N = {
    en: {
      backToHub: '← SoloForge Labs',
      brandSub: 'Direct-to-Door Commercial Signage',
      downloadProof: 'Download Proof Card (PNG Spec Sheet)',
      downloadProofShort: 'Download Proof Card',
      proofToast: 'High-res Proof Card PNG downloaded.',
      proofGenerating: 'Rendering Proof Card…',
      proofFailToast: 'Could not generate Proof Card on this browser.',
      navStudio: 'Wall Studio',
      navGallery: 'Showcase',
      navProcess: 'How It Works',
      navRfq: 'Custom Logo RFQ',
      navFaq: 'FAQ',
      eyebrow: 'Commercial Custom LED & Backlit Signage',
      heroTitle: 'Preview Your Sign on a Real Wall. Ship Direct in 7–10 Days.',
      heroLead: 'Built for independent cafés, salons, fitness studios, and retail storefronts. UL/CE certified power kits, optional IP67 outdoor waterproofing, and transparent studio pricing starting at $169 — 50%+ less than local sign shops.',
      trustWarranty: '2-Year Commercial Warranty',
      trustCert: 'UL / CE / UKCA / SAA Power',
      trustShip: '7–10 Business Days Express',
      dayLabel: 'Day',
      nightLabel: 'Night',
      quoteEyebrow: 'Estimated Door-to-Door Price (USD)',
      metaShip: '7–10 business days',
      metaWarranty: '2-year warranty',
      metaMount: 'Mount kit included',
      ctaOrder: 'Order This Sign',
      ctaLogo: 'Custom Logo RFQ',
      stepText: 'Your Sign Text or Custom Logo',
      zeroDepositNote: 'Zero Deposit Traps — Real All-In Delivered Price ($169–$589). No $20 deposit tricks; express shipping, UL/CE power kit & 1:1 drilling template included.',
      uploadWallBtn: '+ Your Wall Photo',
      clearWallBtn: 'Reset Wall',
      modeTextLabel: 'Text Sign',
      modeLogoLabel: 'Custom Logo PNG / SVG',
      uploadLogoBtn: 'Upload Logo (PNG / SVG)',
      sampleLogoBtn: 'Try Sample Emblem',
      logoScaleLbl: 'Logo Scale',
      dragHint: 'Drag the sign directly on the wall to position it.',
      resetPosBtn: 'Center Position',
      quoteGuaranteeLine: 'All-in transparent price · 4-hour burn-in video before dispatch · 100% free remake if damaged in transit',
      boxTitle: "What's In The Box (Every Order)",
      boxItem1: 'Custom Commercial LED / 3D Backlit Sign (pre-mounted on clear or contour acrylic)',
      boxItem2: 'Country-Matched UL / CE / UKCA / SAA Certified Power Supply & Lead Wire',
      boxItem3: 'Brushed Stainless Wall Standoffs, Anchors & Screws',
      boxItem4: '1:1 Printed Wall Drilling Template (align & install in under 15 minutes)',
      boxItem5: 'Optional RF Wireless Remote Dimmer (+$19)',
      guarTitle: '10-Day Delivery & Risk-Free Guarantee',
      guarItem1: 'Zero Deposit Traps: Exact all-in delivered price shown upfront — no surprise balance quotes.',
      guarItem2: '4-Hour Burn-In Video: We film your lit sign after a 4-hour test before it leaves the studio.',
      guarItem3: 'Free Transit Damage Remake: If any acrylic or LED section arrives damaged, we remake & reship free.',
      guarItem4: '2-Year Commercial Warranty: Full coverage on LED modules and power transformers.',
      stepFont: 'Typography Style',
      stepColor: 'Optical LED Glow Color',
      stepBacking: 'Acrylic Backing Shape',
      stepSize: 'Width & Wall Scale',
      sizeHint: 'Height scales proportionally',
      stepCraft: 'Commercial Craftsmanship',
      stepProtection: 'Indoor vs. Outdoor IP67',
      stepPlug: 'Power Plug & Controls',
      dimmerLabel: 'RF Wireless Remote Dimmer',
      dimmerSub: 'Stepless brightness, power switch & ambient fade modes',
      galKicker: 'Commercial Showcase',
      galTitle: 'Real Configurations for High-Margin Spaces',
      galLead: 'Click any preset below to load its exact wall scene, typography, dimensions, and pricing into the Live Wall Studio.',
      loadPreset: 'Load into Studio',
      procKicker: 'How It Works',
      procTitle: 'From Wall Mockup to Lit Storefront in 3 Simple Steps',
      proc1Title: '1. Configure or Send Your Logo',
      proc1Body: 'Use the Live Wall Studio for text signs, or submit a vector/PNG logo for a complimentary 24-hour digital mockup and fixed quote.',
      proc2Title: '2. Precision Build & Burn-In Test',
      proc2Body: 'After you approve the final proof, our production desk builds your sign, completes a 4+ hour continuous illumination test, and matches your UL/CE plug.',
      proc3Title: '3. Express Door-to-Door Delivery',
      proc3Body: 'Ships in reinforced neutral corner-guarded packaging with mounting hardware and a 1:1 drilling template. Arrives in 7–10 business days.',
      rfqKicker: 'Custom Graphics & Multi-Line Logos',
      rfqTitle: 'Need a Custom Logo Sign? Get a Free 24h Mockup.',
      rfqLead: 'For emblem marks, icons, custom brand fonts, or dual-color storefront signs, share your brief below and our design desk will send a scaled proof and firm quote.',
      rfqPerk1: 'Free scaled visual mockup within 24 hours — zero obligation',
      rfqPerk2: 'Accepts SVG, AI, PDF, EPS, or high-resolution PNG links',
      rfqPerk3: 'Multi-unit discounts for franchises, events & interior designers',
      rfqBusiness: 'Business / Brand Name',
      rfqEmail: 'Work Email',
      rfqSize: 'Target Width',
      rfqEnv: 'Installation Environment',
      rfqAsset: 'Logo File URL or Brand Reference (Optional)',
      rfqNotes: 'Colors, Mounting & Deadline Notes',
      rfqSubmit: 'Generate Free Mockup Request',
      faqKicker: 'Warranty & FAQ',
      faqTitle: 'Everything Shop Owners Ask Before Ordering',
      footerDesc: 'Custom commercial LED neon & halo-backlit signage. Direct express delivery with UL/CE certified power kits and 2-year warranty.',
      linkPrivacy: 'Privacy Policy',
      linkTerms: 'Terms of Service',
      linkRefund: 'Refund & Warranty',
      printSpec: 'Print Quote',
      modalTitle: 'Confirm Your Custom Sign Order',
      modalRef: 'Configuration Code',
      downloadSpec: 'Download Order Spec (.json)',
      copySummary: 'Copy Summary',
      modalPayNote: 'Secure payment via Polar.sh / Creem / Paddle invoice link.',
      proceedCheckout: 'Proceed to Secure Checkout',
      emailInvoice: 'Request Payment Invoice by Email',
      modalNoticeNoCheckout: 'Download your Order Spec JSON below and click "Request Payment Invoice by Email" (or send the code to support@soloforgelabs.com). We confirm proof + send your secure Polar.sh / Creem / Paddle payment link within 24 hours.',
      modalNoticeCheckout: 'Your exact configuration is ready. Click below to complete secure checkout, and keep your Order Spec (.json) for instant production proof matching.',
      copiedToast: 'Summary copied to clipboard.',
      downloadedToast: 'Order spec downloaded (.json).',
      presetToast: 'Configuration loaded into Wall Studio.',
      savePrefix: 'Save',
      offLocal: 'off local',
      themeLight: 'Light',
      themeDark: 'Dark',
      langSwitch: '中文',
      localShopPrefix: 'Local shop',
      linesUnit: 'lines',
      specRows: {
        text: 'Sign Text',
        font: 'Font Style',
        color: 'LED Color',
        backing: 'Backing Shape',
        size: 'Width',
        craft: 'Craftsmanship',
        protection: 'Environment',
        plug: 'Power Plug',
        dimmer: 'Remote Dimmer',
        leadTime: 'Delivery',
        total: 'Total Due (USD)',
        yes: 'Included (+$19)',
        no: 'Standard inline switch',
      },
    },
    zh: {
      backToHub: '← SoloForge Labs',
      brandSub: '欧美商业定制发光字直发工作室',
      downloadProof: '下载设计定稿单 (Proof Card PNG)',
      downloadProofShort: '下载设计定稿单',
      proofToast: '高清设计定稿单 Proof Card (PNG) 已下载。',
      proofGenerating: '正在合成设计定稿单…',
      proofFailToast: '当前浏览器不支持导出定稿单 PNG。',
      navStudio: '上墙工作台',
      navGallery: '商业案例',
      navProcess: '交付流程',
      navRfq: 'Logo 定制询价',
      navFaq: '常见问题',
      eyebrow: '商业定制 LED 霓虹与背光门头标牌',
      heroTitle: '实时上墙预览效果，7–10 个工作日直达门对门。',
      heroLead: '专为独立咖啡馆、美甲沙龙、健身工作室与精品零售门面打造。标配 UL/CE 安规电源，可选户外 IP67 防水与无线遥控调光，透明直发价 $169 起，比北美本地招牌店立省 50%+。',
      trustWarranty: '2 年商业级质保',
      trustCert: 'UL / CE / UKCA / SAA 安规',
      trustShip: '7–10 工作日特快直达',
      dayLabel: '白天',
      nightLabel: '夜间',
      quoteEyebrow: '预估门对门含运费报价（美元 USD）',
      metaShip: '7–10 工作日送达',
      metaWarranty: '2 年品质保障',
      metaMount: '附赠安装五金包',
      ctaOrder: '立即订购此配置',
      ctaLogo: '图形 Logo 定制',
      stepText: '标牌文字内容或自定义 Logo',
      zeroDepositNote: '零定金陷阱 — 页面所见即全包直达一口价（$169–$589）。拒绝 $20 假定金套路，含特快运费、安规电源与 1:1 钻孔定位图纸。',
      uploadWallBtn: '+ 上传自家墙面照',
      clearWallBtn: '恢复默认墙',
      modeTextLabel: '文字标牌',
      modeLogoLabel: '自定义 Logo PNG / SVG',
      uploadLogoBtn: '上传 Logo (PNG / SVG)',
      sampleLogoBtn: '载入示例徽标',
      logoScaleLbl: 'Logo 缩放',
      dragHint: '可在墙面画布上直接拖拽标牌调整安装位置。',
      resetPosBtn: '居中复位',
      quoteGuaranteeLine: '全包一口价 · 发货前 4 小时通电老化视频确认 · 运输破损 100% 免费重做',
      boxTitle: '每单标准装箱清单',
      boxItem1: '定制商业级 LED / 3D 背光亚克力立体标牌（预装背板）',
      boxItem2: '目标国匹配 UL / CE / UKCA / SAA 安规认证电源与连接线',
      boxItem3: '拉丝不锈钢广告钉、膨胀管与安装螺丝包',
      boxItem4: '1:1 印刷墙面钻孔定位纸模板（15 分钟轻松对齐上墙）',
      boxItem5: '可选配无线射频遥控调光器（+$19）',
      guarTitle: '10 日特快交付与无风险保障',
      guarItem1: '零定金陷阱：前台透明显示全包直达价，无隐藏加价。',
      guarItem2: '4 小时老化视频：出厂前连续通电 4 小时实拍确认后发货。',
      guarItem3: '运输破损免费重做：签收发现碎裂或灯珠异常，免费重做补发。',
      guarItem4: '2 年商业级质保：覆盖 LED 光源模块与电源变压器。',
      stepFont: '商业字体风格',
      stepColor: '光学 LED 辉光色',
      stepBacking: '亚克力背板造型',
      stepSize: '精确宽度与墙面比例',
      sizeHint: '高度按比例自动缩放',
      stepCraft: '商业制作工艺',
      stepProtection: '室内 / 户外 IP67 防水',
      stepPlug: '安规插头与遥控选项',
      dimmerLabel: '无线射频遥控调光器',
      dimmerSub: '支持无极亮度调节、定时开关与柔和呼吸灯效',
      galKicker: '商业场景画廊',
      galTitle: '高颜值商业空间精选规格方案',
      galLead: '点击任意场景卡片，即可将该墙面背景、字体、发光色与尺寸一键载入实时工作台。',
      loadPreset: '载入工作台预览',
      procKicker: '定制流程',
      procTitle: '三步完成门面发光字定制与全球直达',
      proc1Title: '1. 在线预览或提交图形 Logo',
      proc1Body: '文字款可在工作台实时配置报价；复杂图形 Logo 可提交免费 24 小时效果图与报价申请。',
      proc2Title: '2. 精细工艺制作与老化测试',
      proc2Body: '确认最终排版稿后排产制作，完成连续 4 小时以上通电老化测试并核对目标国安规电源。',
      proc3Title: '3. 加固包装与特快门对门配送',
      proc3Body: '四角高密度防护包装，附带不锈钢广告钉与 1:1 打孔定位图纸，7–10 个工作日直达门店。',
      rfqKicker: '图形 Logo / 品牌定制询价',
      rfqTitle: '需要定制图形 Logo？24 小时免费出效果图。',
      rfqLead: '支持品牌徽标、图案、定制字体或双色门头牌，填写下方需求即可获取等比预览图与确认报价。',
      rfqPerk1: '24 小时内免费出具等比视觉效果图，零承诺义务',
      rfqPerk2: '支持 SVG、AI、PDF、EPS 或高清 PNG 链接',
      rfqPerk3: '连锁门店、婚礼活动及设计工作室享多件折扣',
      rfqBusiness: '店铺 / 品牌名称',
      rfqEmail: '联系邮箱',
      rfqSize: '目标宽度',
      rfqEnv: '安装环境',
      rfqAsset: 'Logo 文件链接或参考网址（选填）',
      rfqNotes: '颜色、墙面材质与期望交期备注',
      rfqSubmit: '生成免费效果图申请单',
      faqKicker: '质保与常见问题',
      faqTitle: '欧美店主下单前最关心的 6 个问题',
      footerDesc: '专注商业级定制 LED 霓虹灯牌与背光立体门头字，配齐安规电源与 2 年质保，直达全球门店。',
      linkPrivacy: '隐私政策',
      linkTerms: '服务条款',
      linkRefund: '退款与质保',
      printSpec: '打印报价单',
      modalTitle: '确认您的定制标牌订单',
      modalRef: '唯一配置编号',
      downloadSpec: '下载订单规格 (.json)',
      copySummary: '复制配置摘要',
      modalPayNote: '支持 Polar.sh / Creem / Paddle 合规支付链接结算。',
      proceedCheckout: '前往安全结账',
      emailInvoice: '发送邮件获取付款链接',
      modalNoticeNoCheckout: '请先下载订单规格文件（.json），再点击“发送邮件获取付款链接”联系 support@soloforgelabs.com。我们将在 24 小时内确认排版稿并发送 Polar.sh / Creem / Paddle 安全账单。',
      modalNoticeCheckout: '配置单已就绪，点击下方按钮即可进入安全结账页，建议同时保存规格文件（.json）以便快速核对排版。',
      copiedToast: '配置摘要已复制到剪贴板。',
      downloadedToast: '订单规格 JSON 已下载。',
      presetToast: '已载入该场景配置到上墙工作台。',
      savePrefix: '立省',
      offLocal: '对比本地店',
      themeLight: '浅色',
      themeDark: '深色',
      langSwitch: 'EN',
      localShopPrefix: '本地店参考价',
      linesUnit: '行',
      specRows: {
        text: '标牌文字',
        font: '字体风格',
        color: 'LED 发光色',
        backing: '背板造型',
        size: '标牌宽度',
        craft: '商业工艺',
        protection: '防护等级',
        plug: '安规插头',
        dimmer: '遥控调光器',
        leadTime: '预估交期',
        total: '订单应付总额 (USD)',
        yes: '已选配 (+$19)',
        no: '标配线控开关',
      },
    },
  };

  const GALLERY_PRESETS = [
    {
      id: 'cafe',
      roleEn: 'Specialty Café',
      roleZh: '精品咖啡馆',
      titleEn: 'Espresso Bar Glow Sign',
      titleZh: '意式吧台暖白霓虹',
      text: 'VELVET\nROASTERY',
      font: 'modern_sans',
      color: 'warm_white',
      backing: 'cut_to_shape',
      size: 'L',
      craft: 'neon_indoor_ready',
      protection: 'indoor',
      wall: 'espresso_brick',
      plug: 'US',
      dimmer: true,
    },
    {
      id: 'salon',
      roleEn: 'Beauty & Hair Salon',
      roleZh: '美学沙龙',
      titleEn: 'Sculpted Plaster Backlit',
      titleZh: '肌理墙玫瑰粉背光字',
      text: 'Glow Atelier',
      font: 'script_neon',
      color: 'rose_pink',
      backing: 'rounded_pill',
      size: 'M',
      craft: 'acrylic_halo_backlit',
      protection: 'indoor',
      wall: 'warm_plaster',
      plug: 'UK',
      dimmer: false,
    },
    {
      id: 'studio',
      roleEn: 'Boutique Fitness Studio',
      roleZh: '精品健身工作室',
      titleEn: 'High-Impact Concrete Sign',
      titleZh: '暗灰水泥高显指门头',
      text: 'PRIME\nHOUSE',
      font: 'bold_condensed',
      color: 'ice_cyan',
      backing: 'rectangle_panel',
      size: 'XL',
      craft: 'commercial_double_layer',
      protection: 'outdoor_ip67',
      wall: 'dark_concrete',
      plug: 'US',
      dimmer: true,
    },
    {
      id: 'wedding',
      roleEn: 'Events & Wedding Suite',
      roleZh: '婚礼策划与活动空间',
      titleEn: 'Editorial Luxury Backdrop',
      titleZh: '轻奢衬线宴会打卡墙',
      text: 'FOREVER\nYOURS',
      font: 'luxury_serif',
      color: 'sunset_amber',
      backing: 'cut_to_shape',
      size: 'M',
      craft: 'neon_indoor_ready',
      protection: 'indoor',
      wall: 'midnight_slate',
      plug: 'AU',
      dimmer: true,
    },
  ];

  const FAQS = [
    {
      qEn: 'How long does production and express delivery take?',
      aEn: 'Standard custom orders ship within 7–10 business days door-to-door after you approve the final digital proof, including burn-in testing, protective packaging, and tracked express courier delivery.',
      qZh: '从下单确认到送达门店需要多久？',
      aZh: '确认最终排版图后 7–10 个工作日门对门送达，包含连续通电老化测试、加固防摔包装与全程可追踪国际特快物流。',
    },
    {
      qEn: 'Will the power adapter match my country and electrical safety rules?',
      aEn: 'Yes. Every sign includes a wide-voltage 110–240V AC to 12V DC adapter matched to your selected plug standard: US (UL Listed), UK (BS1363/UKCA), EU (CE), or AU (SAA).',
      qZh: '电源与插头是否符合当地安全标准？',
      aZh: '完全匹配。标配 110–240V 宽压转 12V 低压安全电源，可选美规（UL）、英规（UKCA）、欧规（CE）或澳规（SAA）插头。',
    },
    {
      qEn: 'Can I install the sign outdoors in rain or humid storefronts?',
      aEn: 'Select "Outdoor IP67 Waterproof" in Step 7. Outdoor units receive fully sealed weather-resistant housing, waterproof connectors, and a rain-rated power supply designed for exterior signage.',
      qZh: '户外门头遇雨雪或潮湿环境可以使用吗？',
      aZh: '可以，请在步骤 7 选择“户外 IP67 防水全密封”。户外版升级全密封灌胶工艺、防水对接头与防雨型驱动电源，专为外立面打造。',
    },
    {
      qEn: 'How easy is wall mounting?',
      aEn: 'Each order arrives ready to hang with stainless steel wall standoffs/screws, hanging chains, a 1:1 drilling template, and concise installation instructions. Most shop owners mount a sign in 15–20 minutes.',
      qZh: '门店安装麻烦吗？需要另外买配件吗？',
      aZh: '不需要。随箱附赠不锈钢广告钉/膨胀螺丝、吊链、1:1 打孔定位图纸及英文安装卡，通常 15–20 分钟即可挂墙通电。',
    },
    {
      qEn: 'What does the 2-year commercial warranty cover?',
      aEn: 'We cover LED strip defects, power adapter failures, and transit damage on arrival. Simply email a short photo or video to support@soloforgelabs.com and we will repair or remake the affected component free of charge.',
      qZh: '2 年商业级质保包含哪些内容？',
      aZh: '涵盖 LED 灯带故障、电源适配器损坏及运输破损包赔。只需发照片或短视频至 support@soloforgelabs.com，即可享受免费补发或重制服务。',
    },
    {
      qEn: 'How do payments and custom logo orders work?',
      aEn: 'All pricing is transparent in USD. Standard sign orders and approved custom logo quotes are invoiced securely via Merchant of Record partners (Polar.sh, Creem, or Paddle) with tax-compliant commercial receipts.',
      qZh: '如何完成付款及图形 Logo 定制？',
      aZh: '全站统一美元透明报价。标准文字单及确认后的图形 Logo 方案均通过合规收单平台（Polar.sh / Creem / Paddle）生成安全账单并出具正式商业收据。',
    },
  ];

  const state = {
    lang: localStorage.getItem(STORAGE_LANG) === 'zh' ? 'zh' : 'en',
    theme: localStorage.getItem(STORAGE_THEME) === 'light' ? 'light' : 'dark',
    wall: 'espresso_brick',
    lighting: 'night',
    text: 'VELVET\nROASTERY',
    font: 'modern_sans',
    color: 'warm_white',
    backing: 'cut_to_shape',
    size: 'M',
    craft: 'neon_indoor_ready',
    protection: 'indoor',
    plug: 'US',
    dimmer: false,
    activeOrderCode: '',
    mode: 'text', // 'text' | 'logo'
    customWallDataUrl: '',
    logoDataUrl: '',
    logoScale: 88,
    offsetX: 0,
    offsetY: 0,
  };

  const SAMPLE_LOGO_SVG =
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="312" viewBox="0 0 260 156" fill="none">
        <rect x="8" y="8" width="244" height="140" rx="22" stroke="#FFFFFF" stroke-width="5"/>
        <path d="M100 62h44v20a22 22 0 0 1-44 0V62Z" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/>
        <path d="M144 66h10a9.5 9.5 0 0 1 0 19h-10" stroke="#FFFFFF" stroke-width="5"/>
        <path d="M112 49c0-8 7-8 7-16M128 49c0-8 7-8 7-16" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/>
        <text x="130" y="128" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="800" letter-spacing="4" fill="#FFFFFF">BREW HOUSE</text>
      </svg>`
    );

  function generateCode(prefix) {
    const d = new Date();
    const ymd = [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(d.getDate()).padStart(2, '0'),
    ].join('');
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 4; i += 1) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    return `${prefix}-${ymd}-${suffix}`;
  }

  function t(key) {
    return I18N[state.lang][key] || I18N.en[key] || key;
  }

  function pick(obj, enKey, zhKey) {
    return state.lang === 'zh' ? obj[zhKey] : obj[enKey];
  }

  function findById(list, id) {
    return list.find((item) => item.id === id) || list[0];
  }

  function getSkuPricing(size, craft, protection, includeDimmer) {
    const key = `${size}|${craft}|${protection}`;
    const row = CFG.skuPrices[key] || CFG.skuPrices['M|neon_indoor_ready|indoor'];
    const dimmerAdd = includeDimmer ? CFG.addons.remote_dimmer.retailUsd : 0;
    const totalUsd = row.retailUsd + dimmerAdd;
    const localUsd = row.localShopUsd + (includeDimmer ? 45 : 0);
    const savedUsd = Math.max(0, localUsd - totalUsd);
    const savedPct = Math.round((savedUsd / localUsd) * 100);
    return { key, baseUsd: row.retailUsd, dimmerAdd, totalUsd, localUsd, savedUsd, savedPct };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const label = document.getElementById('themeLabel');
    const icon = document.getElementById('themeIcon');
    label.textContent = state.theme === 'dark' ? t('themeLight') : t('themeDark');
    icon.innerHTML =
      state.theme === 'dark'
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4l1.4-1.4"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.getElementById('langLabel').textContent = t('langSwitch');
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const k = node.getAttribute('data-i18n');
      if (I18N[state.lang][k]) {
        node.textContent = I18N[state.lang][k];
      }
    });
    applyTheme();
  }

  function renderControls() {
    // Wall pills
    const wallPills = document.getElementById('wallPills');
    wallPills.innerHTML = CFG.walls
      .map(
        (w) =>
          `<button type="button" class="wall-pill${w.id === state.wall ? ' active' : ''}" data-wall="${w.id}">${escapeHtml(pick(w, 'labelEn', 'labelZh'))}</button>`
      )
      .join('');

    // Fonts
    document.getElementById('fontGrid').innerHTML = CFG.fonts
      .map(
        (f) => `
        <button type="button" class="opt-btn${f.id === state.font ? ' active' : ''}" data-font="${f.id}">
          <span class="font-sample ${f.id}">${escapeHtml(f.sample)}</span>
          <span class="opt-sub">${escapeHtml(pick(f, 'labelEn', 'labelZh'))}</span>
        </button>`
      )
      .join('');

    // Colors
    document.getElementById('colorGrid').innerHTML = CFG.colors
      .map(
        (c) => `
        <button type="button" class="swatch-btn${c.id === state.color ? ' active' : ''}" data-color="${c.id}">
          <span class="swatch-orb" style="background:${c.hex};box-shadow:0 0 12px ${c.hex};"></span>
          <span class="swatch-name">${escapeHtml(pick(c, 'labelEn', 'labelZh'))}</span>
        </button>`
      )
      .join('');

    // Backings
    document.getElementById('backingGrid').innerHTML = CFG.backings
      .map(
        (b) => `
        <button type="button" class="opt-btn${b.id === state.backing ? ' active' : ''}" data-backing="${b.id}">
          <span class="opt-label">${escapeHtml(pick(b, 'labelEn', 'labelZh'))}</span>
        </button>`
      )
      .join('');

    // Sizes (show real SKU price for current craft + protection)
    document.getElementById('sizeGrid').innerHTML = CFG.sizes
      .map((s) => {
        const p = getSkuPricing(s.id, state.craft, state.protection, false);
        return `
        <button type="button" class="opt-btn row${s.id === state.size ? ' active' : ''}" data-size="${s.id}">
          <span>
            <span class="opt-label tabular">${escapeHtml(pick(s, 'labelEn', 'labelZh'))} · ${s.widthIn}&quot; / ${s.widthCm} cm</span>
            <span class="opt-sub" style="display:block;">${escapeHtml(pick(s, 'wallEn', 'wallZh'))}</span>
          </span>
          <span class="opt-price tabular">$${p.baseUsd}</span>
        </button>`;
      })
      .join('');

    // Crafts
    document.getElementById('craftGrid').innerHTML = CFG.crafts
      .map((c) => {
        const p = getSkuPricing(state.size, c.id, state.protection, false);
        return `
        <button type="button" class="opt-btn row${c.id === state.craft ? ' active' : ''}" data-craft="${c.id}">
          <span>
            <span class="opt-label">${escapeHtml(pick(c, 'labelEn', 'labelZh'))}</span>
            <span class="opt-sub" style="display:block;">${escapeHtml(pick(c, 'descEn', 'descZh'))}</span>
          </span>
          <span class="opt-price tabular">$${p.baseUsd}</span>
        </button>`;
      })
      .join('');

    // Protections
    document.getElementById('protectionGrid').innerHTML = CFG.protections
      .map((pr) => {
        const p = getSkuPricing(state.size, state.craft, pr.id, false);
        return `
        <button type="button" class="opt-btn${pr.id === state.protection ? ' active' : ''}" data-protection="${pr.id}">
          <span class="opt-label">${escapeHtml(pick(pr, 'labelEn', 'labelZh'))}</span>
          <span class="opt-sub">${escapeHtml(pick(pr, 'descEn', 'descZh'))}</span>
          <span class="opt-price tabular">$${p.baseUsd}</span>
        </button>`;
      })
      .join('');

    // Plugs
    document.getElementById('plugGrid').innerHTML = CFG.plugs
      .map(
        (pg) => `
        <button type="button" class="opt-btn${pg.id === state.plug ? ' active' : ''}" data-plug="${pg.id}">
          <span class="opt-label">${pg.id}</span>
          <span class="opt-sub">${escapeHtml(pick(pg, 'labelEn', 'labelZh').replace(`${pg.id} · `, ''))}</span>
        </button>`
      )
      .join('');

    document.getElementById('dimmerToggle').checked = state.dimmer;
  }

  function renderStageAndQuote() {
    const color = findById(CFG.colors, state.color);
    const size = findById(CFG.sizes, state.size);
    const craft = findById(CFG.crafts, state.craft);
    const prot = findById(CFG.protections, state.protection);
    const plug = findById(CFG.plugs, state.plug);
    const pricing = getSkuPricing(state.size, state.craft, state.protection, state.dimmer);

    const wallStage = document.getElementById('wallStage');
    wallStage.className = `wall-stage wall-${state.wall}`;
    wallStage.setAttribute('data-lighting', state.lighting);
    wallStage.style.setProperty('--led-color', color.hex);
    wallStage.style.setProperty('--led-core', color.core);
    if (state.customWallDataUrl) {
      wallStage.style.backgroundImage = `url("${state.customWallDataUrl}")`;
      wallStage.style.backgroundSize = 'cover';
      wallStage.style.backgroundPosition = 'center';
    } else {
      wallStage.style.backgroundImage = '';
      wallStage.style.backgroundSize = '';
      wallStage.style.backgroundPosition = '';
    }
    const clearWallBtn = document.getElementById('clearWallBtn');
    if (clearWallBtn) clearWallBtn.hidden = !state.customWallDataUrl;

    document.querySelectorAll('.light-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lighting') === state.lighting);
    });

    const isLogoMode = state.mode === 'logo';
    const modeTextBtn = document.getElementById('modeTextBtn');
    const modeLogoBtn = document.getElementById('modeLogoBtn');
    const textPanel = document.getElementById('textModePanel');
    const logoPanel = document.getElementById('logoModePanel');
    if (modeTextBtn && modeLogoBtn && textPanel && logoPanel) {
      modeTextBtn.classList.toggle('active', !isLogoMode);
      modeLogoBtn.classList.toggle('active', isLogoMode);
      textPanel.hidden = isLogoMode;
      logoPanel.hidden = !isLogoMode;
    }

    const cleanText = state.text.trim() || 'YOUR BRAND';
    const lines = cleanText.split('\n').slice(0, 3);
    const maxLen = Math.max(...lines.map((l) => l.length), 1);

    const preview = document.getElementById('signTextPreview');
    const logoImg = document.getElementById('signLogoPreview');
    if (isLogoMode && state.logoDataUrl) {
      preview.hidden = true;
      logoImg.hidden = false;
      logoImg.src = state.logoDataUrl;
      logoImg.style.width = `${state.logoScale}%`;
    } else {
      preview.hidden = false;
      if (logoImg) logoImg.hidden = true;
      preview.textContent = lines.join('\n');
      preview.className = `sign-text font-${state.font}`;
      const basePx = maxLen <= 6 ? 50 : maxLen <= 10 ? 38 : maxLen <= 14 ? 30 : 23;
      const sizedPx = Math.round(basePx * (0.76 + size.scaleRatio * 0.30));
      const vwFactor = maxLen <= 6 ? 7.4 : maxLen <= 10 ? 5.6 : maxLen <= 14 ? 4.4 : 3.4;
      preview.style.fontSize = `clamp(15px, min(${sizedPx}px, ${vwFactor}vw), 56px)`;
    }

    const plate = document.getElementById('signPlate');
    plate.className = `sign-plate backing-${state.backing} craft-${state.craft}`;

    const mount = document.getElementById('signMount');
    mount.style.width = `${Math.round(size.scaleRatio * 92)}%`;
    mount.style.transform = `translate(${state.offsetX}px, ${state.offsetY}px)`;
    const scaleReadout = document.getElementById('logoScaleValue');
    if (scaleReadout) scaleReadout.textContent = `${state.logoScale}%`;

    document.getElementById('dimRulerText').textContent = `${size.widthIn}" / ${size.widthCm} cm`;
    document.getElementById('lineCount').textContent = `${lines.length} / 3 ${t('linesUnit')}`;
    document.getElementById('colorReadout').textContent = `${pick(color, 'labelEn', 'labelZh')} · ${color.kelvin}`;
    document.getElementById('hudColorLabel').textContent = `${pick(color, 'labelEn', 'labelZh')} · ${color.kelvin}`;
    document.getElementById('hudEnvLabel').textContent = pick(prot, 'labelEn', 'labelZh');
    document.getElementById('hudCraftLabel').textContent = pick(craft, 'labelEn', 'labelZh');
    document.getElementById('hudPlugLabel').textContent = pick(plug, 'labelEn', 'labelZh');

    document.getElementById('priceCurrent').textContent = `$${pricing.totalUsd}`;
    document.getElementById('priceCompare').textContent = `$${pricing.localUsd}`;
    document.getElementById('savingsBadge').textContent = `${t('savePrefix')} $${pricing.savedUsd} · ${pricing.savedPct}% ${t('offLocal')}`;
    document.getElementById('quoteWallFit').textContent = pick(size, 'wallEn', 'wallZh');
  }

  function renderGallery() {
    document.getElementById('galleryGrid').innerHTML = GALLERY_PRESETS.map((preset) => {
      const color = findById(CFG.colors, preset.color);
      const size = findById(CFG.sizes, preset.size);
      const p = getSkuPricing(preset.size, preset.craft, preset.protection, preset.dimmer);
      const envTag = preset.protection === 'outdoor_ip67' ? 'IP67' : state.lang === 'zh' ? '室内' : 'Indoor';
      return `
        <article class="gallery-card">
          <div class="gallery-wall wall-stage wall-${preset.wall}" data-lighting="night" style="min-height:164px;border:0;border-radius:0;padding:18px;box-shadow:none;--led-color:${color.hex};--led-core:${color.core};">
            <div class="stage-wall-grain" aria-hidden="true"></div>
            <div class="stage-spot-cone" aria-hidden="true"></div>
            <div class="wall-aura" style="width:92%;height:78%;opacity:0.45;" aria-hidden="true"></div>
            <div class="sign-text font-${preset.font}" style="position:relative;z-index:2;color:${color.core};text-shadow:0 0 6px ${color.hex},0 0 18px ${color.hex},0 0 36px ${color.hex};font-size:22px;">${escapeHtml(preset.text)}</div>
          </div>
          <div class="gallery-body">
            <span class="gallery-role">${escapeHtml(pick(preset, 'roleEn', 'roleZh'))}</span>
            <h3 class="gallery-title">${escapeHtml(pick(preset, 'titleEn', 'titleZh'))}</h3>
            <span class="gallery-spec tabular">${size.widthIn}&quot; / ${size.widthCm} cm · ${envTag} · ${preset.plug}</span>
            <div class="gallery-price-row tabular">
              <span class="gallery-price">$${p.totalUsd}</span>
              <span class="gallery-local">$${p.localUsd}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm btn-block" data-load-preset="${preset.id}">${escapeHtml(t('loadPreset'))}</button>
          </div>
        </article>`;
    }).join('');
  }

  function renderFaqs() {
    document.getElementById('faqList').innerHTML = FAQS.map(
      (f, idx) => `
      <details class="faq-item"${idx === 0 ? ' open' : ''}>
        <summary>${escapeHtml(state.lang === 'zh' ? f.qZh : f.qEn)}</summary>
        <div class="faq-body">${escapeHtml(state.lang === 'zh' ? f.aZh : f.aEn)}</div>
      </details>`
    ).join('');
  }

  function renderAll() {
    applyLanguage();
    renderControls();
    renderStageAndQuote();
    renderGallery();
    renderFaqs();
  }

  function buildOrderSpec() {
    const size = findById(CFG.sizes, state.size);
    const craft = findById(CFG.crafts, state.craft);
    const prot = findById(CFG.protections, state.protection);
    const font = findById(CFG.fonts, state.font);
    const color = findById(CFG.colors, state.color);
    const backing = findById(CFG.backings, state.backing);
    const plug = findById(CFG.plugs, state.plug);
    const pricing = getSkuPricing(state.size, state.craft, state.protection, state.dimmer);
    const code = state.activeOrderCode || generateCode('LS');
    state.activeOrderCode = code;

    return {
      schema_version: '1.2',
      order_id: code,
      config_code: code,
      created_at: new Date().toISOString().slice(0, 10),
      brand: CFG.brandName,
      configuration: {
        mode: state.mode,
        text: (state.text.trim() || 'YOUR BRAND').split('\n').slice(0, 3).join('\n'),
        font: state.font,
        font_label: font.labelEn,
        color: state.color,
        color_label: color.labelEn,
        color_hex: color.hex,
        backing: state.backing,
        backing_label: backing.labelEn,
        size: state.size,
        width_cm: size.widthCm,
        width_in: size.widthIn,
        craft: state.craft,
        craft_label: craft.labelEn,
        protection: state.protection,
        protection_label: prot.labelEn,
        plug: state.plug,
        plug_label: plug.labelEn,
        dimmer: state.dimmer,
        wall_scene: state.wall,
      },
      quote: {
        sku_key: pricing.key,
        currency: 'USD',
        base_price_usd: pricing.baseUsd,
        dimmer_addon_usd: pricing.dimmerAdd,
        total_usd: pricing.totalUsd,
        local_shop_benchmark_usd: pricing.localUsd,
        estimated_lead_time: CFG.leadTimeEn,
      },
      shipping_country: plug.id,
      contact_email: CFG.orderEmail,
    };
  }

  function downloadJson(filename, payload) {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* ---------- v1.2 High-Res Canvas Proof Card Generator (Zero External Deps) ---------- */
  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function loadImageSafe(src) {
    return new Promise((resolve) => {
      if (!src) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawCoverImage(ctx, img, x, y, w, h) {
    const ir = img.width / Math.max(1, img.height);
    const br = w / Math.max(1, h);
    let sx = 0;
    let sy = 0;
    let sw = img.width;
    let sh = img.height;
    if (ir > br) {
      sw = img.height * br;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / br;
      sy = (img.height - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function drawArchitecturalWall(ctx, x, y, w, h, wallId) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    if (wallId === 'espresso_brick') {
      // Fluted Basalt
      const base = ctx.createLinearGradient(x, y, x, y + h);
      base.addColorStop(0, '#25272e');
      base.addColorStop(0.56, '#17191f');
      base.addColorStop(1, '#0e0f13');
      ctx.fillStyle = base;
      ctx.fillRect(x, y, w, h);

      const fluteW = 24;
      for (let px = x; px < x + w; px += fluteW) {
        const fg = ctx.createLinearGradient(px, y, px + fluteW, y);
        fg.addColorStop(0, 'rgba(0,0,0,0.78)');
        fg.addColorStop(0.18, 'rgba(72,76,84,0.34)');
        fg.addColorStop(0.36, 'rgba(138,142,152,0.22)');
        fg.addColorStop(0.65, 'rgba(42,44,50,0.48)');
        fg.addColorStop(1, 'rgba(0,0,0,0.82)');
        ctx.fillStyle = fg;
        ctx.fillRect(px, y, fluteW, h);
      }
      // Subtle mineral horizontal banding
      ctx.fillStyle = 'rgba(255,255,255,0.015)';
      for (let py = y; py < y + h; py += 9) {
        ctx.fillRect(x, py, w, 1);
      }
    } else if (wallId === 'warm_plaster') {
      // Venetian Lime Warm Plaster
      const base = ctx.createLinearGradient(x, y, x + w * 0.4, y + h);
      base.addColorStop(0, '#8d8072');
      base.addColorStop(0.52, '#6d6154');
      base.addColorStop(1, '#4c4239');
      ctx.fillStyle = base;
      ctx.fillRect(x, y, w, h);

      const clouds = [
        [0.22, 0.14, 0.56, 'rgba(255,246,228,0.30)'],
        [0.34, 0.46, 0.36, 'rgba(255,244,226,0.14)'],
        [0.72, 0.30, 0.42, 'rgba(62,50,40,0.24)'],
        [0.64, 0.72, 0.40, 'rgba(242,226,204,0.12)'],
        [0.86, 0.88, 0.44, 'rgba(38,29,22,0.36)'],
      ];
      clouds.forEach(([cx, cy, rr, col]) => {
        const g = ctx.createRadialGradient(x + w * cx, y + h * cy, 10, x + w * cx, y + h * cy, w * rr);
        g.addColorStop(0, col);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.fillRect(x, y, w, h);
      });
      // Architectural horizontal dado shadow reveal
      const dadoY = Math.round(y + h * 0.79);
      ctx.fillStyle = 'rgba(24,18,14,0.34)';
      ctx.fillRect(x, dadoY, w, 2);
      ctx.fillStyle = 'rgba(255,244,228,0.13)';
      ctx.fillRect(x, dadoY + 2, w, 1.5);
    } else if (wallId === 'dark_concrete') {
      // Raw Microcement Panels
      const base = ctx.createLinearGradient(x, y, x, y + h);
      base.addColorStop(0, '#333842');
      base.addColorStop(0.55, '#242931');
      base.addColorStop(1, '#171a20');
      ctx.fillStyle = base;
      ctx.fillRect(x, y, w, h);

      const m1 = ctx.createRadialGradient(x + w * 0.28, y + h * 0.52, 20, x + w * 0.28, y + h * 0.52, w * 0.48);
      m1.addColorStop(0, 'rgba(255,255,255,0.06)');
      m1.addColorStop(1, 'transparent');
      ctx.fillStyle = m1;
      ctx.fillRect(x, y, w, h);

      const panelW = 240;
      const panelH = 195;
      for (let gx = x + panelW; gx < x + w; gx += panelW) {
        ctx.fillStyle = 'rgba(0,0,0,0.44)';
        ctx.fillRect(gx, y, 2, h);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(gx + 2, y, 1, h);
      }
      for (let gy = y + panelH; gy < y + h; gy += panelH) {
        ctx.fillStyle = 'rgba(0,0,0,0.38)';
        ctx.fillRect(x, gy, w, 2);
        ctx.fillStyle = 'rgba(255,255,255,0.065)';
        ctx.fillRect(x, gy + 2, w, 1);
      }
      // Tie-rod pinholes
      for (let bx = x; bx < x + w; bx += panelW) {
        for (let by = y; by < y + h; by += panelH) {
          [
            [bx + 28, by + 28],
            [bx + panelW - 28, by + 28],
          ].forEach(([dx, dy]) => {
            if (dx > x && dx < x + w && dy > y && dy < y + h) {
              ctx.beginPath();
              ctx.arc(dx, dy, 3, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(0,0,0,0.58)';
              ctx.fill();
              ctx.strokeStyle = 'rgba(255,255,255,0.10)';
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          });
        }
      }
    } else {
      // Espresso Oak Acoustic Timber Slats
      const base = ctx.createLinearGradient(x, y, x, y + h);
      base.addColorStop(0, '#2c1f15');
      base.addColorStop(0.56, '#1c130d');
      base.addColorStop(1, '#0e0a07');
      ctx.fillStyle = base;
      ctx.fillRect(x, y, w, h);

      const pitch = 28;
      const slatW = 16;
      for (let px = x; px < x + w; px += pitch) {
        // Acoustic black felt recess
        ctx.fillStyle = '#060504';
        ctx.fillRect(px, y, pitch - slatW, h);
        // Slat body
        const sx = px + (pitch - slatW);
        const sg = ctx.createLinearGradient(sx, y, sx + slatW, y);
        sg.addColorStop(0, 'rgba(132,96,64,0.42)');
        sg.addColorStop(0.18, 'rgba(72,49,32,0.88)');
        sg.addColorStop(0.68, 'rgba(44,30,19,0.92)');
        sg.addColorStop(0.92, 'rgba(92,64,41,0.54)');
        sg.addColorStop(1, 'rgba(18,12,8,0.96)');
        ctx.fillStyle = sg;
        ctx.fillRect(sx, y, slatW, h);
        // Subtle grain line
        ctx.fillStyle = 'rgba(255,220,178,0.03)';
        ctx.fillRect(sx + 5, y, 1, h);
        ctx.fillStyle = 'rgba(0,0,0,0.14)';
        ctx.fillRect(sx + 10, y, 1, h);
      }
    }
    ctx.restore();
  }

  function truncateLine(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let out = text;
    while (out.length > 3 && ctx.measureText(`${out}…`).width > maxWidth) {
      out = out.slice(0, -1);
    }
    return `${out}…`;
  }

  function getCanvasFontFamily(fontId) {
    if (fontId === 'luxury_serif') return 'Didot, "Bodoni MT", "Palatino Linotype", Georgia, serif';
    if (fontId === 'script_neon') return '"Snell Roundhand", "Brush Script MT", "Apple Chancery", Georgia, cursive';
    if (fontId === 'bold_condensed') return '"DIN Condensed", "Arial Narrow", Impact, "Helvetica Neue", sans-serif';
    return '"Avenir Next", Futura, "Helvetica Neue", Arial, sans-serif';
  }

  async function renderProofCardCanvas(spec) {
    const W = 1600;
    const H = 1000;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D unavailable');

    const isZh = state.lang === 'zh';
    const size = findById(CFG.sizes, state.size);
    const craft = findById(CFG.crafts, state.craft);
    const prot = findById(CFG.protections, state.protection);
    const font = findById(CFG.fonts, state.font);
    const color = findById(CFG.colors, state.color);
    const backing = findById(CFG.backings, state.backing);
    const plug = findById(CFG.plugs, state.plug);
    const wall = findById(CFG.walls, state.wall);
    const pricing = getSkuPricing(state.size, state.craft, state.protection, state.dimmer);

    // 1. Obsidian Outer Frame
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#090a0e');
    bgGrad.addColorStop(0.55, '#06070a');
    bgGrad.addColorStop(1, '#040507');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle ambient top champagne halo
    const topGlow = ctx.createRadialGradient(W * 0.34, 0, 20, W * 0.34, 0, 680);
    topGlow.addColorStop(0, 'rgba(217, 160, 91, 0.14)');
    topGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, W, H);

    // Outer hairline architectural border
    drawRoundedRectPath(ctx, 24, 24, W - 48, H - 48, 22);
    ctx.strokeStyle = 'rgba(217, 160, 91, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 2. Header Bar
    ctx.fillStyle = '#e8be7d';
    ctx.font = '700 15px -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", sans-serif';
    ctx.fillText('LUMINASIGN STUDIO  ·  SOLOFORGE LABS', 58, 76);

    ctx.fillStyle = '#f5f5f7';
    ctx.font = '680 34px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", "PingFang SC", sans-serif';
    ctx.fillText(isZh ? '商业定制发光字 · 设计定稿单' : 'Architectural Signage Proof Card', 58, 122);

    // Right Ref Badge
    drawRoundedRectPath(ctx, W - 434, 58, 376, 68, 14);
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#98989f';
    ctx.font = '600 12px "SF Mono", ui-monospace, Menlo, monospace';
    ctx.fillText(isZh ? '定稿编号 / 日期' : 'PROOF REF · DATE', W - 80, 84);
    ctx.fillStyle = '#f0cf99';
    ctx.font = '700 17px "SF Mono", ui-monospace, Menlo, monospace';
    ctx.fillText(`${spec.order_id}  ·  ${spec.created_at}`, W - 80, 110);
    ctx.textAlign = 'left';

    // Divider line
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.fillRect(58, 148, W - 116, 1);

    // 3. Left Architectural Wall Visual Stage
    const stageX = 58;
    const stageY = 178;
    const stageW = 948;
    const stageH = 716;

    ctx.save();
    drawRoundedRectPath(ctx, stageX, stageY, stageW, stageH, 20);
    ctx.clip();

    if (state.customWallDataUrl) {
      const customWallImg = await loadImageSafe(state.customWallDataUrl);
      if (customWallImg) {
        drawCoverImage(ctx, customWallImg, stageX, stageY, stageW, stageH);
      } else {
        drawArchitecturalWall(ctx, stageX, stageY, stageW, stageH, state.wall);
      }
    } else {
      drawArchitecturalWall(ctx, stageX, stageY, stageW, stageH, state.wall);
    }

    // Lighting rig pass
    if (state.lighting === 'day') {
      const dayWash = ctx.createLinearGradient(stageX, stageY, stageX + stageW, stageY + stageH);
      dayWash.addColorStop(0, 'rgba(255,250,238,0.52)');
      dayWash.addColorStop(0.5, 'rgba(255,248,234,0.22)');
      dayWash.addColorStop(1, 'rgba(20,18,16,0.18)');
      ctx.fillStyle = dayWash;
      ctx.fillRect(stageX, stageY, stageW, stageH);
    } else {
      const spot = ctx.createRadialGradient(
        stageX + stageW * 0.5,
        stageY,
        20,
        stageX + stageW * 0.5,
        stageY + stageH * 0.3,
        stageW * 0.62
      );
      spot.addColorStop(0, 'rgba(255,238,208,0.20)');
      spot.addColorStop(0.5, 'rgba(255,232,196,0.04)');
      spot.addColorStop(1, 'transparent');
      ctx.fillStyle = spot;
      ctx.fillRect(stageX, stageY, stageW, stageH);

      const vig = ctx.createRadialGradient(
        stageX + stageW / 2,
        stageY + stageH / 2,
        stageW * 0.2,
        stageX + stageW / 2,
        stageY + stageH / 2,
        stageW * 0.68
      );
      vig.addColorStop(0, 'transparent');
      vig.addColorStop(0.68, 'rgba(4,5,8,0.44)');
      vig.addColorStop(1, 'rgba(2,3,6,0.78)');
      ctx.fillStyle = vig;
      ctx.fillRect(stageX, stageY, stageW, stageH);
    }

    // Dynamic LED Wall Bounce Aura
    const liveStage = document.getElementById('wallStage');
    const stageRect = liveStage ? liveStage.getBoundingClientRect() : { width: 640, height: 460 };
    const ratioX = stageW / Math.max(1, stageRect.width);
    const ratioY = stageH / Math.max(1, stageRect.height);
    const signCenterX = stageX + stageW / 2 + state.offsetX * ratioX * 0.72;
    const signCenterY = stageY + stageH * 0.48 + state.offsetY * ratioY * 0.72;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const auraAlpha = state.lighting === 'day' ? 0.14 : 0.44;
    const auraOuter = ctx.createRadialGradient(signCenterX, signCenterY, 20, signCenterX, signCenterY, 390);
    auraOuter.addColorStop(0, color.hex);
    auraOuter.addColorStop(1, 'transparent');
    ctx.globalAlpha = auraAlpha;
    ctx.fillStyle = auraOuter;
    ctx.fillRect(stageX, stageY, stageW, stageH);

    const auraInner = ctx.createRadialGradient(signCenterX, signCenterY, 10, signCenterX, signCenterY, 190);
    auraInner.addColorStop(0, color.hex);
    auraInner.addColorStop(1, 'transparent');
    ctx.globalAlpha = state.lighting === 'day' ? 0.08 : 0.34;
    ctx.fillStyle = auraInner;
    ctx.fillRect(stageX, stageY, stageW, stageH);
    ctx.restore();

    // Measure Sign Content (Logo vs Text)
    const isLogoMode = state.mode === 'logo' && Boolean(state.logoDataUrl);
    let boxW = 540;
    let boxH = 220;
    let logoImg = null;
    const cleanLines = (state.text.trim() || 'YOUR BRAND').split('\n').slice(0, 3);
    const maxLen = Math.max(...cleanLines.map((l) => l.length), 1);

    const padX = state.backing === 'rounded_pill' ? 76 : 56;
    const padY = 44;

    if (isLogoMode) {
      logoImg = await loadImageSafe(state.logoDataUrl);
      if (logoImg) {
        const targetW = Math.min(stageW * 0.66, (stageW * 0.48 + stageW * 0.20 * size.scaleRatio) * (state.logoScale / 100));
        const aspect = (logoImg.naturalWidth || logoImg.width || 260) / Math.max(1, logoImg.naturalHeight || logoImg.height || 156);
        const drawW = targetW;
        const drawH = Math.min(280, drawW / Math.max(0.25, aspect));
        const finalW = drawH * Math.max(0.25, aspect);
        boxW = Math.max(220, finalW + padX * 2);
        boxH = Math.max(150, drawH + padY * 2);
      }
    }

    let canvasFontSize = 72;
    let lineHeight = 82;
    if (!logoImg) {
      const basePx = maxLen <= 6 ? 88 : maxLen <= 10 ? 68 : maxLen <= 14 ? 54 : 42;
      canvasFontSize = Math.round(basePx * (0.76 + size.scaleRatio * 0.30));
      lineHeight = Math.round(canvasFontSize * (state.font === 'script_neon' ? 1.2 : 1.1));
      const fontWeight = state.font === 'bold_condensed' ? '800' : state.font === 'script_neon' ? '400' : state.font === 'luxury_serif' ? '500' : '600';
      const fontStyle = state.font === 'script_neon' ? 'italic ' : '';
      ctx.font = `${fontStyle}${fontWeight} ${canvasFontSize}px ${getCanvasFontFamily(state.font)}`;
      const renderedLines = cleanLines.map((ln) =>
        state.font === 'modern_sans' || state.font === 'bold_condensed' ? ln.toUpperCase() : ln
      );
      const maxTextW = Math.max(...renderedLines.map((ln) => ctx.measureText(ln).width), 160);
      boxW = Math.min(stageW - 96, maxTextW + padX * 2 + (state.font === 'modern_sans' ? 40 : 16));
      boxH = Math.max(132, renderedLines.length * lineHeight + padY * 2);
    }

    const plateX = signCenterX - boxW / 2;
    const plateY = signCenterY - boxH / 2;
    const plateRadius = state.backing === 'rounded_pill' ? boxH / 2 : state.backing === 'rectangle_panel' ? 12 : 34;

    // Backing Plate
    ctx.save();
    drawRoundedRectPath(ctx, plateX, plateY, boxW, boxH, plateRadius);
    if (state.craft === 'commercial_double_layer') {
      const pg = ctx.createLinearGradient(plateX, plateY, plateX + boxW, plateY + boxH);
      pg.addColorStop(0, 'rgba(12,15,22,0.82)');
      pg.addColorStop(1, 'rgba(5,7,11,0.92)');
      ctx.fillStyle = pg;
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 38;
      ctx.shadowOffsetY = 18;
      ctx.fill();
      ctx.shadowColor = color.hex;
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = color.hex;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    } else if (state.backing === 'rectangle_panel' || state.backing === 'rounded_pill') {
      const pg = ctx.createLinearGradient(plateX, plateY, plateX + boxW, plateY + boxH);
      pg.addColorStop(0, 'rgba(255,255,255,0.14)');
      pg.addColorStop(1, 'rgba(10,12,18,0.34)');
      ctx.fillStyle = pg;
      ctx.shadowColor = 'rgba(0,0,0,0.62)';
      ctx.shadowBlur = 34;
      ctx.shadowOffsetY = 16;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = 'rgba(255,255,255,0.38)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();

    // Brushed Stainless Standoffs on rectangular / pill panels
    if (state.backing === 'rectangle_panel' || state.backing === 'rounded_pill') {
      const ox = state.backing === 'rounded_pill' ? Math.max(76, boxH * 0.31) : 18;
      const oy = state.backing === 'rounded_pill' ? Math.max(26, boxH * 0.13) : 18;
      [
        [plateX + ox, plateY + oy],
        [plateX + boxW - ox, plateY + oy],
        [plateX + ox, plateY + boxH - oy],
        [plateX + boxW - ox, plateY + boxH - oy],
      ].forEach(([sx, sy]) => {
        const sg = ctx.createRadialGradient(sx - 2, sy - 2, 1, sx, sy, 6.5);
        sg.addColorStop(0, '#ffffff');
        sg.addColorStop(0.6, '#9ca3af');
        sg.addColorStop(1, '#374151');
        ctx.beginPath();
        ctx.arc(sx, sy, 6.2, 0, Math.PI * 2);
        ctx.fillStyle = sg;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }

    // Draw Sign Artwork (Logo or Glowing Text)
    if (logoImg) {
      const drawW = boxW - padX * 2;
      const drawH = boxH - padY * 2;
      const lx = signCenterX - drawW / 2;
      const ly = signCenterY - drawH / 2;
      const glows = state.lighting === 'day' ? [8, 4] : [48, 24, 10];
      glows.forEach((blur) => {
        ctx.save();
        ctx.shadowColor = color.hex;
        ctx.shadowBlur = blur;
        ctx.drawImage(logoImg, lx, ly, drawW, drawH);
        ctx.restore();
      });
    } else {
      const fontWeight = state.font === 'bold_condensed' ? '800' : state.font === 'script_neon' ? '400' : state.font === 'luxury_serif' ? '500' : '600';
      const fontStyle = state.font === 'script_neon' ? 'italic ' : '';
      ctx.font = `${fontStyle}${fontWeight} ${canvasFontSize}px ${getCanvasFontFamily(state.font)}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const renderedLines = cleanLines.map((ln) =>
        state.font === 'modern_sans' || state.font === 'bold_condensed' ? ln.toUpperCase() : ln
      );
      const startY = signCenterY - ((renderedLines.length - 1) * lineHeight) / 2;

      renderedLines.forEach((line, idx) => {
        const ly = startY + idx * lineHeight;
        if (state.craft === 'acrylic_halo_backlit') {
          const haloBlurs = state.lighting === 'day' ? [14] : [56, 30, 14];
          haloBlurs.forEach((b) => {
            ctx.save();
            ctx.fillStyle = color.hex;
            ctx.shadowColor = color.hex;
            ctx.shadowBlur = b;
            ctx.fillText(line, signCenterX, ly);
            ctx.restore();
          });
          ctx.save();
          ctx.fillStyle = '#e8eaee';
          ctx.shadowColor = 'rgba(0,0,0,0.78)';
          ctx.shadowBlur = 10;
          ctx.shadowOffsetY = 4;
          ctx.fillText(line, signCenterX, ly);
          ctx.restore();
        } else {
          const blurs = state.lighting === 'day' ? [8, 3] : [64, 34, 16, 6];
          blurs.forEach((b) => {
            ctx.save();
            ctx.shadowColor = color.hex;
            ctx.shadowBlur = b;
            ctx.fillStyle = color.hex;
            ctx.fillText(line, signCenterX, ly);
            ctx.restore();
          });
          ctx.save();
          ctx.fillStyle = color.core;
          ctx.fillText(line, signCenterX, ly);
          ctx.restore();
        }
      });
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }

    // Architectural Width Dimension Ruler
    const rulerY = Math.min(stageY + stageH - 72, plateY + boxH + 34);
    const rx1 = plateX;
    const rx2 = plateX + boxW;
    ctx.strokeStyle = 'rgba(245,245,247,0.68)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(rx1, rulerY - 7);
    ctx.lineTo(rx1, rulerY + 7);
    ctx.moveTo(rx2, rulerY - 7);
    ctx.lineTo(rx2, rulerY + 7);
    const dimLabel = `${size.widthIn}" / ${size.widthCm} cm`;
    ctx.font = '600 16px "SF Mono", ui-monospace, Menlo, monospace';
    const labelW = ctx.measureText(dimLabel).width;
    const midX = (rx1 + rx2) / 2;
    ctx.moveTo(rx1, rulerY);
    ctx.lineTo(midX - labelW / 2 - 14, rulerY);
    ctx.moveTo(midX + labelW / 2 + 14, rulerY);
    ctx.lineTo(rx2, rulerY);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5f5f7';
    ctx.fillText(dimLabel, midX, rulerY + 5);
    ctx.textAlign = 'left';

    // Top & Bottom HUD pills on visual stage
    const drawHudPill = (px, py, label, dotHex, alignRight) => {
      ctx.font = '600 13.5px -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", sans-serif';
      const tw = ctx.measureText(label).width;
      const pw = tw + (dotHex ? 40 : 26);
      const x0 = alignRight ? px - pw : px;
      drawRoundedRectPath(ctx, x0, py, pw, 34, 17);
      ctx.fillStyle = 'rgba(6,7,10,0.78)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();
      if (dotHex) {
        ctx.beginPath();
        ctx.arc(x0 + 16, py + 17, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = dotHex;
        ctx.fill();
      }
      ctx.fillStyle = '#f5f5f7';
      ctx.fillText(label, x0 + (dotHex ? 28 : 13), py + 22);
    };

    const wallLabel = state.customWallDataUrl
      ? isZh
        ? '自定义实拍墙面'
        : 'Custom Wall Photo'
      : pick(wall, 'labelEn', 'labelZh');
    const lightLabel = state.lighting === 'day' ? (isZh ? '日间' : 'Day') : isZh ? '夜间' : 'Night';
    drawHudPill(stageX + 20, stageY + 20, `${wallLabel}  ·  ${lightLabel}`, null, false);
    drawHudPill(stageX + stageW - 20, stageY + 20, pick(prot, 'labelEn', 'labelZh'), color.hex, true);
    drawHudPill(stageX + 20, stageY + stageH - 54, `${pick(color, 'labelEn', 'labelZh')}  ·  ${color.kelvin}`, color.hex, false);
    drawHudPill(stageX + stageW - 20, stageY + stageH - 54, pick(plug, 'labelEn', 'labelZh'), null, true);

    ctx.restore();

    // Stage border stroke
    drawRoundedRectPath(ctx, stageX, stageY, stageW, stageH, 20);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 4. Right Specification Panel
    const panelX = 1034;
    const panelY = 178;
    const panelW = 508;
    const panelH = 716;

    drawRoundedRectPath(ctx, panelX, panelY, panelW, panelH, 20);
    ctx.fillStyle = '#0c0d11';
    ctx.fill();
    ctx.strokeStyle = 'rgba(217, 160, 91, 0.24)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#e8be7d';
    ctx.font = '700 13px "SF Mono", ui-monospace, Menlo, monospace';
    ctx.fillText(isZh ? '规格参数与审批摘要' : 'SPECIFICATION SHEET', panelX + 28, panelY + 42);

    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.fillRect(panelX + 28, panelY + 56, panelW - 56, 1);

    const copyDisplay = isLogoMode
      ? isZh
        ? '自定义 Logo 徽标 (PNG/SVG)'
        : 'Custom Logo Emblem (PNG/SVG)'
      : spec.configuration.text.replace(/\n/g, ' / ');

    const rows = isZh
      ? [
          ['定制模式 / 内容', copyDisplay],
          ['尺寸与适配墙宽', `${size.widthIn}" / ${size.widthCm} cm (${size.code}) · ${size.wallZh}`],
          ['制作工艺', craft.labelZh],
          ['LED 色温', `${color.labelZh} · ${color.kelvin} (${color.hex})`],
          ['亚克力背板', backing.labelZh],
          ['防护等级', prot.labelZh],
          ['安规与电压', `${plug.labelZh} · 110–240V → 12V DC`],
          ['控制方式', state.dimmer ? '无线射频遥控调光 (+$19)' : '标配线控开关'],
          ['标准交付包', '不锈钢广告钉 · 1:1 打孔纸模板 · 4h 老化视频'],
          ['直达交期', CFG.leadTimeZh],
        ]
      : [
          ['Mode & Copy', copyDisplay],
          ['Dimensions', `${size.widthIn}" / ${size.widthCm} cm (${size.code}) · ${size.wallEn}`],
          ['Craftsmanship', craft.labelEn],
          ['LED Color & Temp', `${color.labelEn} · ${color.kelvin} (${color.hex})`],
          ['Acrylic Backing', backing.labelEn],
          ['Protection', prot.labelEn],
          ['Power & Safety', `${plug.labelEn} · 110–240V → 12V DC`],
          ['Controls', state.dimmer ? 'RF Wireless Dimmer (+$19)' : 'Standard Inline Switch'],
          ['In The Box', 'Standoffs · 1:1 Template · 4h Burn-In Video'],
          ['Delivery', CFG.leadTimeEn],
        ];

    let ry = panelY + 90;
    const rowStep = 45;
    rows.forEach(([k, v], i) => {
      ctx.fillStyle = '#8e8e96';
      ctx.font = '550 13px -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", sans-serif';
      ctx.fillText(k, panelX + 28, ry);

      ctx.textAlign = 'right';
      const maxValW = 304;
      ctx.fillStyle = '#f5f5f7';
      ctx.font = '600 13.5px -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", sans-serif';
      if (i === 3) {
        const clipped = truncateLine(ctx, v, maxValW - 18);
        const tw = ctx.measureText(clipped).width;
        ctx.beginPath();
        ctx.arc(panelX + panelW - 28 - tw - 11, ry - 4.5, 5, 0, Math.PI * 2);
        ctx.fillStyle = color.hex;
        ctx.fill();
        ctx.fillStyle = '#f5f5f7';
        ctx.fillText(clipped, panelX + panelW - 28, ry);
      } else {
        ctx.fillText(truncateLine(ctx, v, maxValW), panelX + panelW - 28, ry);
      }
      ctx.textAlign = 'left';

      if (i < rows.length - 1) {
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(panelX + 28, ry + 15, panelW - 56, 1);
      }
      ry += rowStep;
    });

    // All-In Price Highlight Box
    const priceBoxY = panelY + panelH - 166;
    drawRoundedRectPath(ctx, panelX + 24, priceBoxY, panelW - 48, 142, 16);
    const pGrad = ctx.createLinearGradient(panelX + 24, priceBoxY, panelX + panelW - 24, priceBoxY + 142);
    pGrad.addColorStop(0, 'rgba(217, 160, 91, 0.14)');
    pGrad.addColorStop(1, 'rgba(217, 160, 91, 0.04)');
    ctx.fillStyle = pGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(217, 160, 91, 0.44)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#e8be7d';
    ctx.font = '700 12px "SF Mono", ui-monospace, Menlo, monospace';
    ctx.fillText(
      isZh ? '全包直达一口价（美元 USD · 含特快运费）' : 'ALL-IN DELIVERED PRICE (USD · EXPRESS INCLUDED)',
      panelX + 44,
      priceBoxY + 32
    );

    ctx.fillStyle = '#f5f5f7';
    ctx.font = '760 48px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif';
    ctx.fillText(`$${pricing.totalUsd}`, panelX + 44, priceBoxY + 86);
    const numW = ctx.measureText(`$${pricing.totalUsd}`).width;

    ctx.fillStyle = '#d2d2d7';
    ctx.font = '600 18px -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    ctx.fillText('USD', panelX + 54 + numW, priceBoxY + 86);

    // Local benchmark & savings pill on right side
    ctx.textAlign = 'right';
    ctx.fillStyle = '#98989f';
    ctx.font = '500 14px -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    const localStr = isZh ? `本地参考 $${pricing.localUsd}` : `Local shop $${pricing.localUsd}`;
    ctx.fillText(localStr, panelX + panelW - 44, priceBoxY + 62);
    const lw = ctx.measureText(localStr).width;
    ctx.strokeStyle = 'rgba(152,152,159,0.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(panelX + panelW - 44 - lw, priceBoxY + 57);
    ctx.lineTo(panelX + panelW - 44, priceBoxY + 57);
    ctx.stroke();

    const saveTxt = isZh
      ? `立省 $${pricing.savedUsd} · ${pricing.savedPct}%`
      : `Save $${pricing.savedUsd} · ${pricing.savedPct}% off`;
    ctx.fillStyle = '#46d19e';
    ctx.font = '700 14px -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", sans-serif';
    ctx.fillText(saveTxt, panelX + panelW - 44, priceBoxY + 88);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#c7c7cc';
    ctx.font = '500 11.5px -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", sans-serif';
    ctx.fillText(
      truncateLine(
        ctx,
        isZh
          ? '全系覆盖 $169–$589 USD · 零定金陷阱 · 4 小时老化视频确认后发货'
          : 'Range: $169–$589 USD · Zero Deposit Traps · Free Transit Remake',
        panelW - 88
      ),
      panelX + 44,
      priceBoxY + 120
    );

    // 5. Footer Strip
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.fillRect(58, 916, W - 116, 1);

    ctx.fillStyle = '#98989f';
    ctx.font = '500 13px -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", sans-serif';
    ctx.fillText(
      isZh
        ? '2 年商业级质保  ·  运输破损 100% 免费重做  ·  support@soloforgelabs.com'
        : '2-Year Commercial Warranty  ·  100% Free Transit Damage Remake  ·  support@soloforgelabs.com',
      58,
      948
    );

    ctx.textAlign = 'right';
    ctx.fillStyle = '#c7c7cc';
    ctx.font = '600 13px -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", sans-serif';
    ctx.fillText(
      isZh ? '可供合伙人 / 物业审批留档  ·  © 2026 SoloForge Labs' : 'Ready for Partner & Landlord Approval  ·  © 2026 SoloForge Labs',
      W - 58,
      948
    );
    ctx.textAlign = 'left';

    return canvas;
  }

  async function downloadProofCard() {
    const spec = buildOrderSpec();
    showToast(t('proofGenerating'));
    try {
      const canvas = await renderProofCardCanvas(spec);
      const filename = `${spec.order_id}-luminasign-proof-card.png`;
      if (canvas.toBlob) {
        canvas.toBlob((blob) => {
          if (!blob) {
            showToast(t('proofFailToast'));
            return;
          }
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          showToast(t('proofToast'));
        }, 'image/png');
      } else {
        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/png');
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast(t('proofToast'));
      }
    } catch {
      showToast(t('proofFailToast'));
    }
  }

  function getActiveCheckoutUrl() {
    if (CFG.checkoutUrl) return CFG.checkoutUrl;
    if (CFG.checkoutUrls) {
      return CFG.checkoutUrls.polar || CFG.checkoutUrls.creem || CFG.checkoutUrls.paddle || '';
    }
    return '';
  }

  function formatSummaryText(spec) {
    const c = spec.configuration;
    const q = spec.quote;
    return [
      `LuminaSign Studio Order Request (${spec.order_id})`,
      `Text: ${c.text.replace(/\n/g, ' / ')}`,
      `Size: ${c.width_in}" / ${c.width_cm} cm (${c.size})`,
      `Craft: ${c.craft_label}`,
      `Environment: ${c.protection_label}`,
      `Font: ${c.font_label}`,
      `LED Color: ${c.color_label} (${c.color_hex})`,
      `Backing: ${c.backing_label}`,
      `Power Plug: ${c.plug_label}`,
      `Remote Dimmer: ${c.dimmer ? 'Yes (+$19)' : 'No'}`,
      `Total Quote: $${q.total_usd} USD`,
      `Delivery: ${q.estimated_lead_time}`,
    ].join('\n');
  }

  function openOrderModal() {
    state.activeOrderCode = generateCode('LS');
    const spec = buildOrderSpec();
    const r = I18N[state.lang].specRows;
    const size = findById(CFG.sizes, state.size);
    const craft = findById(CFG.crafts, state.craft);
    const prot = findById(CFG.protections, state.protection);
    const font = findById(CFG.fonts, state.font);
    const color = findById(CFG.colors, state.color);
    const backing = findById(CFG.backings, state.backing);
    const plug = findById(CFG.plugs, state.plug);

    document.getElementById('modalCode').textContent = spec.order_id;
    document.getElementById('modalTable').innerHTML = `
      <tr><th>${escapeHtml(r.text)}</th><td><strong>${escapeHtml(spec.configuration.text.replace(/\n/g, ' / '))}</strong></td></tr>
      <tr><th>${escapeHtml(r.size)}</th><td class="tabular">${size.widthIn}&quot; / ${size.widthCm} cm (${size.code})</td></tr>
      <tr><th>${escapeHtml(r.craft)}</th><td>${escapeHtml(pick(craft, 'labelEn', 'labelZh'))}</td></tr>
      <tr><th>${escapeHtml(r.protection)}</th><td>${escapeHtml(pick(prot, 'labelEn', 'labelZh'))}</td></tr>
      <tr><th>${escapeHtml(r.font)}</th><td>${escapeHtml(pick(font, 'labelEn', 'labelZh'))}</td></tr>
      <tr><th>${escapeHtml(r.color)}</th><td><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${color.hex};margin-right:6px;vertical-align:middle;"></span>${escapeHtml(pick(color, 'labelEn', 'labelZh'))}</td></tr>
      <tr><th>${escapeHtml(r.backing)}</th><td>${escapeHtml(pick(backing, 'labelEn', 'labelZh'))}</td></tr>
      <tr><th>${escapeHtml(r.plug)}</th><td>${escapeHtml(pick(plug, 'labelEn', 'labelZh'))}</td></tr>
      <tr><th>${escapeHtml(r.dimmer)}</th><td>${escapeHtml(state.dimmer ? r.yes : r.no)}</td></tr>
      <tr><th>${escapeHtml(r.leadTime)}</th><td>${escapeHtml(state.lang === 'zh' ? CFG.leadTimeZh : CFG.leadTimeEn)}</td></tr>
      <tr class="total-row"><th>${escapeHtml(r.total)}</th><td class="tabular">$${spec.quote.total_usd} USD</td></tr>
    `;

    const checkoutUrl = getActiveCheckoutUrl();
    const noticeEl = document.getElementById('modalCheckoutNotice');
    const primaryCta = document.getElementById('modalPrimaryCta');

    if (checkoutUrl) {
      noticeEl.textContent = t('modalNoticeCheckout');
      primaryCta.textContent = t('proceedCheckout');
      primaryCta.setAttribute('aria-label', t('proceedCheckout'));
      primaryCta.onclick = () => {
        const sep = checkoutUrl.includes('?') ? '&' : '?';
        window.open(`${checkoutUrl}${sep}ref=${encodeURIComponent(spec.order_id)}`, '_blank', 'noopener,noreferrer');
      };
    } else {
      noticeEl.textContent = t('modalNoticeNoCheckout');
      primaryCta.textContent = t('emailInvoice');
      primaryCta.setAttribute('aria-label', t('emailInvoice'));
      primaryCta.onclick = () => {
        const subject = encodeURIComponent(`LuminaSign Order ${spec.order_id} — $${spec.quote.total_usd} USD`);
        const body = encodeURIComponent(`${formatSummaryText(spec)}\n\nPlease confirm proof and send my secure payment link.`);
        window.location.href = `mailto:${CFG.orderEmail}?subject=${subject}&body=${body}`;
      };
    }

    document.getElementById('orderModal').hidden = false;
  }

  function closeOrderModal() {
    document.getElementById('orderModal').hidden = true;
  }

  // Event delegation
  document.addEventListener('click', (e) => {
    const wallBtn = e.target.closest('[data-wall]');
    if (wallBtn) {
      state.wall = wallBtn.getAttribute('data-wall');
      renderControls();
      renderStageAndQuote();
      return;
    }

    const lightBtn = e.target.closest('[data-lighting]');
    if (lightBtn) {
      state.lighting = lightBtn.getAttribute('data-lighting');
      renderStageAndQuote();
      return;
    }

    const presetChip = e.target.closest('[data-preset]');
    if (presetChip) {
      state.text = presetChip.getAttribute('data-preset');
      document.getElementById('signTextInput').value = state.text;
      renderStageAndQuote();
      return;
    }

    const fontBtn = e.target.closest('[data-font]');
    if (fontBtn) {
      state.font = fontBtn.getAttribute('data-font');
      renderControls();
      renderStageAndQuote();
      return;
    }

    const colorBtn = e.target.closest('[data-color]');
    if (colorBtn) {
      state.color = colorBtn.getAttribute('data-color');
      renderControls();
      renderStageAndQuote();
      return;
    }

    const backingBtn = e.target.closest('[data-backing]');
    if (backingBtn) {
      state.backing = backingBtn.getAttribute('data-backing');
      renderControls();
      renderStageAndQuote();
      return;
    }

    const sizeBtn = e.target.closest('[data-size]');
    if (sizeBtn) {
      state.size = sizeBtn.getAttribute('data-size');
      renderControls();
      renderStageAndQuote();
      return;
    }

    const craftBtn = e.target.closest('[data-craft]');
    if (craftBtn) {
      state.craft = craftBtn.getAttribute('data-craft');
      renderControls();
      renderStageAndQuote();
      return;
    }

    const protBtn = e.target.closest('[data-protection]');
    if (protBtn) {
      state.protection = protBtn.getAttribute('data-protection');
      renderControls();
      renderStageAndQuote();
      return;
    }

    const plugBtn = e.target.closest('[data-plug]');
    if (plugBtn) {
      state.plug = plugBtn.getAttribute('data-plug');
      renderControls();
      renderStageAndQuote();
      return;
    }

    const loadPreset = e.target.closest('[data-load-preset]');
    if (loadPreset) {
      const p = GALLERY_PRESETS.find((x) => x.id === loadPreset.getAttribute('data-load-preset'));
      if (p) {
        state.text = p.text;
        state.font = p.font;
        state.color = p.color;
        state.backing = p.backing;
        state.size = p.size;
        state.craft = p.craft;
        state.protection = p.protection;
        state.wall = p.wall;
        state.plug = p.plug;
        state.dimmer = p.dimmer;
        state.lighting = 'night';
        state.mode = 'text';
        state.offsetX = 0;
        state.offsetY = 0;
        document.getElementById('signTextInput').value = p.text;
        renderControls();
        renderStageAndQuote();
        document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
        showToast(t('presetToast'));
      }
    }
  });

  document.getElementById('signTextInput').addEventListener('input', (e) => {
    const rawLines = e.target.value.split('\n');
    if (rawLines.length > 3) {
      e.target.value = rawLines.slice(0, 3).join('\n');
    }
    state.text = e.target.value;
    renderStageAndQuote();
  });

  document.getElementById('dimmerToggle').addEventListener('change', (e) => {
    state.dimmer = e.target.checked;
    renderStageAndQuote();
  });

  // v1.1 Real Wall Photo Upload + Custom Logo Glow Preview + Drag to Position
  const wallInput = document.getElementById('wallPhotoUpload');
  document.getElementById('uploadWallBtn').addEventListener('click', () => wallInput.click());
  wallInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.customWallDataUrl = String(reader.result || '');
      renderStageAndQuote();
      showToast(state.lang === 'zh' ? '已载入本地墙面照片（零上传）' : 'Your wall photo loaded locally.');
    };
    reader.readAsDataURL(file);
  });
  document.getElementById('clearWallBtn').addEventListener('click', () => {
    state.customWallDataUrl = '';
    wallInput.value = '';
    renderStageAndQuote();
  });

  document.getElementById('modeTextBtn').addEventListener('click', () => {
    state.mode = 'text';
    renderStageAndQuote();
  });
  document.getElementById('modeLogoBtn').addEventListener('click', () => {
    state.mode = 'logo';
    if (!state.logoDataUrl) state.logoDataUrl = SAMPLE_LOGO_SVG;
    renderStageAndQuote();
  });
  const logoInput = document.getElementById('logoUploadInput');
  document.getElementById('triggerLogoUploadBtn').addEventListener('click', () => logoInput.click());
  logoInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.mode = 'logo';
      state.logoDataUrl = String(reader.result || '');
      renderStageAndQuote();
      showToast(state.lang === 'zh' ? '已载入自定义 Logo 预览' : 'Custom logo loaded onto wall.');
    };
    reader.readAsDataURL(file);
  });
  document.getElementById('loadSampleLogoBtn').addEventListener('click', () => {
    state.mode = 'logo';
    state.logoDataUrl = SAMPLE_LOGO_SVG;
    renderStageAndQuote();
  });
  document.getElementById('logoScaleSlider').addEventListener('input', (e) => {
    state.logoScale = Number(e.target.value) || 88;
    renderStageAndQuote();
  });
  document.getElementById('resetSignPosBtn').addEventListener('click', () => {
    state.offsetX = 0;
    state.offsetY = 0;
    renderStageAndQuote();
  });

  // Smooth pointer drag-to-position on #signMount inside #wallStage
  (function bindDragSign() {
    const mount = document.getElementById('signMount');
    const stage = document.getElementById('wallStage');
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let baseX = 0;
    let baseY = 0;
    mount.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      baseX = state.offsetX;
      baseY = state.offsetY;
      mount.setPointerCapture(e.pointerId);
    });
    mount.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = stage.getBoundingClientRect();
      const maxX = Math.max(40, rect.width * 0.36);
      const maxY = Math.max(40, rect.height * 0.34);
      state.offsetX = Math.max(-maxX, Math.min(maxX, Math.round(baseX + (e.clientX - startX))));
      state.offsetY = Math.max(-maxY, Math.min(maxY, Math.round(baseY + (e.clientY - startY))));
      mount.style.transform = `translate(${state.offsetX}px, ${state.offsetY}px)`;
    });
    const endDrag = () => { dragging = false; };
    mount.addEventListener('pointerup', endDrag);
    mount.addEventListener('pointercancel', endDrag);
  })();

  document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_THEME, state.theme);
    applyTheme();
  });

  document.getElementById('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'zh' : 'en';
    localStorage.setItem(STORAGE_LANG, state.lang);
    renderAll();
  });

  document.getElementById('orderBtn').addEventListener('click', openOrderModal);
  document.getElementById('modalClose').addEventListener('click', closeOrderModal);
  document.getElementById('orderModal').addEventListener('click', (e) => {
    if (e.target.id === 'orderModal') closeOrderModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOrderModal();
  });

  document.getElementById('downloadSpecBtn').addEventListener('click', () => {
    const spec = buildOrderSpec();
    downloadJson(`${spec.order_id}-order-spec.json`, spec);
    showToast(t('downloadedToast'));
  });

  const downloadProofBtn = document.getElementById('downloadProofBtn');
  if (downloadProofBtn) {
    downloadProofBtn.addEventListener('click', downloadProofCard);
  }
  const modalDownloadProofBtn = document.getElementById('modalDownloadProofBtn');
  if (modalDownloadProofBtn) {
    modalDownloadProofBtn.addEventListener('click', downloadProofCard);
  }

  document.getElementById('copySummaryBtn').addEventListener('click', async () => {
    const spec = buildOrderSpec();
    const txt = formatSummaryText(spec);
    try {
      await navigator.clipboard.writeText(txt);
      showToast(t('copiedToast'));
    } catch {
      const ta = document.createElement('textarea');
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(t('copiedToast'));
    }
  });

  // Custom Logo RFQ Form
  document.getElementById('rfqForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const rfqCode = generateCode('RFQ');
    const payload = {
      schema_version: '1.0',
      rfq_id: rfqCode,
      created_at: new Date().toISOString().slice(0, 10),
      business_name: document.getElementById('rfqBusiness').value.trim(),
      email: document.getElementById('rfqEmail').value.trim(),
      target_size: document.getElementById('rfqSize').value,
      environment: document.getElementById('rfqEnv').value,
      logo_asset_url: document.getElementById('rfqAsset').value.trim(),
      notes: document.getElementById('rfqNotes').value.trim(),
    };

    const resultEl = document.getElementById('rfqResult');
    const subject = encodeURIComponent(`Free 24h Mockup RFQ ${rfqCode} — ${payload.business_name}`);
    const body = encodeURIComponent(
      [
        `LuminaSign Studio Custom Logo RFQ (${rfqCode})`,
        `Business: ${payload.business_name}`,
        `Email: ${payload.email}`,
        `Target Size: ${payload.target_size}`,
        `Environment: ${payload.environment}`,
        `Logo URL: ${payload.logo_asset_url || 'Will attach in reply'}`,
        `Notes: ${payload.notes || 'None'}`,
      ].join('\n')
    );

    resultEl.innerHTML = `
      <div><strong>${state.lang === 'zh' ? '已生成免费效果图申请单' : 'Mockup request ready'}: <span class="tabular">${escapeHtml(rfqCode)}</span></strong></div>
      <div>${state.lang === 'zh' ? '我们将在 24 小时内回复等比效果图与确认报价。请下载 JSON 并通过邮件发给 support@soloforgelabs.com：' : 'We respond within 24 hours with a scaled digital proof and firm quote. Send your brief directly or save a copy below:'}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a class="btn btn-primary btn-sm" href="mailto:${CFG.orderEmail}?subject=${subject}&body=${body}">${state.lang === 'zh' ? '发送邮件申请' : 'Send RFQ Email'}</a>
        <button id="rfqDownloadBtn" type="button" class="btn btn-secondary btn-sm">${state.lang === 'zh' ? '下载 RFQ (.json)' : 'Download RFQ (.json)'}</button>
      </div>
    `;
    resultEl.hidden = false;
    document.getElementById('rfqDownloadBtn').onclick = () => {
      downloadJson(`${rfqCode}-custom-logo-rfq.json`, payload);
      showToast(t('downloadedToast'));
    };
  });

  renderAll();
})();
