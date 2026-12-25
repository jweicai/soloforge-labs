(function () {
  'use strict';

  const STORAGE_THEME = 'soloforge_site_theme';
  const STORAGE_LANG = 'soloforge_site_lang';

  const DEEP_LINKS = {
    geo: { href: './geopulse/', zh: '打开 GeoPulse 实时工作台 →', en: 'Open GeoPulse Live Workbench →' },
    gpsr: { href: './gpsr/', zh: '打开 GPSR 合规工作台 →', en: 'Open GPSR Compliance Studio →' },
    lumina: { href: './luminasign/', zh: '打开 LuminaSign 定制台 →', en: 'Launch LuminaSign Wall Studio →' },
  };

  const I18N = {
    zh: {
      brandSub: '全球贸易工程与商业基础设施',
      navSolutions: '核心方案',
      navEvidence: '实证研究',
      navTrust: '信任与标准',
      navFaq: '常见问题',
      navContact: '商务咨询',
      heroEyebrow: 'SOLOFORGE LABS · 全球贸易与自动化工程',
      heroTitle: '以精密工程标准，重塑跨境实业与全球交付',
      heroLead: '专为外贸制造企业、跨境品牌卖家与欧美商业门店打造。我们提供离线隐私优先的商业工具（AI 搜索 GEO 体检改造、欧盟 GPSR 合规出标），并直连高质量柔性制造交付商用定制 LED 门头标牌。透明一口价、真实数据立身、拒绝一切夸大承诺。',
      ctaExplore: '浏览三大核心方案',
      ctaConsult: '预约商务咨询',
      stdLabel: '工程与合规标准',
      showcaseCaption: 'REAL DELIVERY PROOF · 实测交互预览',
      scGeoKicker: '本官网在线自检 · 对比 10 家真厂',
      scGeoTitle: '12 项硬指标全部通过',
      scFactoryAvg: '10 厂均分',
      scPatched: '改造后',
      scBar1: 'Product Schema 现状',
      scBar2: '/llms.txt AI 索引',
      scBar3: 'AI 爬虫正常放行',
      scGpsrPill: '221 条高频 TRO 律所词库 · 100% 浏览器离线批处理',
      scLumPill: '零定金陷阱 · 4h 老化视频 · 运输破损免费重做',
      scLiveStatus: 'Live · HTTP 200',
      solKicker: 'CORE PORTFOLIO',
      solTitle: '三大旗舰商业方案与自研底座',
      solLead: '每一项产品均具备可公开验证的前端工作台、独立合规法务页与透明一次性定价，拒绝高额年费绑定。',
      pGeoTag: '外贸 B2B · v1.1',
      pGeoDesc: '面向外贸工厂与 SOHO 的 AI 搜索（ChatGPT / Perplexity / Claude）可见度体检与微创改造包。含 WAF 403 阻拦诊断、同行 1v1 对比、8 件套部署 ZIP 与多币种单证。',
      pGeoB1: 'HTTP 403 / WAF 误拦 AI 爬虫白名单规则',
      pGeoB2: '1v1 同行差距报告与 15 组英文采购 FAQ',
      pGeoB3: '不推翻旧官网、0 年费、24 小时交付',
      pGpsrTag: '欧盟合规 · v1.1',
      pGpsrDesc: '100% 浏览器离线欧盟 GPSR（EU 2023/988）6 国语种矢量标签生成器与跨境 Listing TRO 风控扫描器，爆款数据绝不上传云端。',
      pGpsrB1: 'ISO/IEC 15417 Code-128B 与 QR 追溯码',
      pGpsrB2: '法国强制 Triman / INFO-TRI 与热敏连打',
      pGpsrB3: '221 条 TRO 律所商标词库与批量 CSV 扫表',
      pLumTag: '商业定制 · v1.1',
      pLumDesc: '面向欧美咖啡馆、美甲沙龙与零售门店的商用定制 LED 霓虹与 3D 亚克力背光字工作室。支持上传自家墙面照与 Logo PNG/SVG 拖拽发光预览。',
      pLumB1: '零定金陷阱全包一口价（MOQ 1 · 7–10 工作日）',
      pLumB2: 'UL/CE/UKCA/SAA 电源与 1:1 钻孔图纸',
      pLumB3: '发货前 4h 老化视频与破损免费重做',
      openTool: '打开工作台 →',
      launchStudio: '进入定制台 →',
      openCalc: '打开测算台 →',
      openArch: '打开架构台 →',
      linkPrivacyShort: '隐私政策',
      linkTermsShort: '服务条款',
      linkRefundShort: '退款政策',
      fPayTag: '内部底座 · 收款测算',
      fPayDesc: '2026 国内外 8 大收款通道净到手测算、12 个月现金流模拟与双语独立法务页生成器。',
      fOsTag: '内部底座 · 治理框架',
      fOsDesc: '一人公司多 Agent 任务治理拓扑、并发边界冲突锁与 6 大专职 AI 员工编制沙盘。',
      evKicker: 'EMPIRICAL RESEARCH DOSSIER · 2026',
      evTitle: '用实测说话：10 家真实出口工厂诊断档案',
      evLead: '2026-12-25 直接抓取深圳、东莞、宁波 10 家在营包装与 CNC 出口工厂官网（非自造测试页面）。其中 8 家可直达均分仅 49.4/100，另有 1 家返回 HTTP 403 WAF 拦截、1 家超时。',
      chartTitle: '8 家可直达工厂核心指标通过率',
      sampleTitle: '真实样本得分区间分布',
      lgSelfLbl: 'SoloForge Labs 官方站点（自检标杆）',
      evHonesty: '诚实承诺：我们绝不宣称“装完必排第一”或“包出大单”。GeoPulse 修复的是让 AI 准确读懂你工厂的技术底座；ComplianceMark 为离线辅助排版与初筛工具，不构成正式法律意见。',
      trKicker: 'TRUST & VERIFICATION ARCHITECTURE',
      trTitle: '为什么外贸工厂与海外买家敢于把业务交给我们',
      trLead: '从数据零上云、密码学离线授权，到物理发货前 4 小时实拍视频，每一项承诺都有可验证机制兜底。',
      pl1Title: '零上云隐私架构',
      pl1Body: '爆款 SKU 表格、欧代地址、实拍店面照片与品牌 Logo 全部在浏览器本地完成运算，0 KB 上传第三方服务器。',
      pl2Title: 'ECDSA P-256 离线授权',
      pl2Body: '采用非对称密码学本地验签，断网永久可用。告别软件跑路、强制续费订阅或云端停服锁死风险。',
      pl3Title: '实物保障与零定金陷阱',
      pl3Body: '商用发光字透明全包一口价，配齐安规电源与 1:1 钻孔图纸，发货前 4h 老化视频确认，运输破损 100% 免费重做。',
      pl4Title: '绝对诚实商业宪章',
      pl4Body: '书面拒绝虚假“包排第一”营销话术、隐藏尾款套路与无资质法律承诺；清晰标注每一项工具边界与退款条款。',
      t1Title: '贸易与交付条款',
      t1a: 'MOQ：软件授权与商用定制发光字 1 件起订，B2B OEM 方案灵活协商。',
      t1b: 'Lead Time：体检报告 2 小时 · GeoPulse 改造包 24 小时 · 定制发光字确认稿后 7–10 工作日特快直达。',
      t1c: 'Incoterms：支持 EXW、FOB、CIF、DDP 国际贸易术语。',
      t2Title: '支持的技术与合规标准',
      t2a: '条码与追溯：ISO/IEC 15417 Code-128B、ISO/IEC 18004 QR、FR Triman。',
      t2b: '产品与合作产线标准：UL、CE、UKCA、RoHS、ISO 9001、FSC。',
      t2c: '开放规范：robots.txt、llms.txt、JSON-LD 完整公开可查。',
      t3Title: '2026 合规双轨收银',
      t3a: '海外美元（MoR 代扣税）：Polar.sh / Creem / Paddle。',
      t3b: '国内人民币：面包多 / 微信商户号 / 支付宝。',
      t3c: '行业提醒：Lemon Squeezy 已于 2026-11-16 停新，2027-03-31 停服。',
      faqKicker: 'FREQUENTLY ASKED QUESTIONS',
      faqTitle: '采购与合作前最关心的 12 个问题',
      cntKicker: 'EXECUTIVE INQUIRY DESK',
      contactTitle: '开启合作与定制咨询',
      contactLead: '无论是外贸工厂 AI GEO 改造、批量欧盟 GPSR 标签服务，还是欧美商业门店发光字定制，填写简表即可生成询盘摘要并直连邮箱（首封回复后提供专属 WhatsApp 对接）。',
      lblName: '联系人 / 公司名称',
      lblEmail: '回复邮箱',
      lblProduct: '咨询业务',
      lblMsg: '需求简述',
      btnSendInquiry: '生成咨询单并打开邮箱',
    },
    en: {
      brandSub: 'Global Trade Engineering & Infrastructure',
      navSolutions: 'Solutions',
      navEvidence: 'Research',
      navTrust: 'Trust & Standards',
      navFaq: 'FAQ',
      navContact: 'Consultation',
      heroEyebrow: 'SOLOFORGE LABS · GLOBAL TRADE & ENGINEERING',
      heroTitle: 'Precision Engineering for Global Trade & Custom Delivery',
      heroLead: 'Built for export manufacturers, cross-border brands, and commercial storefronts. Offline-first compliance and AI search software paired with direct-to-door custom LED signage — backed by real factory benchmarks and zero exaggerated promises.',
      ctaExplore: 'Explore Solutions',
      ctaConsult: 'Request Consultation',
      stdLabel: 'Standards & Verified Rails',
      showcaseCaption: 'REAL DELIVERY PROOF · INTERACTIVE PREVIEW',
      scGeoKicker: 'Live Self-Audit vs 10 Real Factories',
      scGeoTitle: '12 / 12 Hard Checks Passed',
      scFactoryAvg: '10-Factory Avg',
      scPatched: 'Patched',
      scBar1: 'Product Schema Rate',
      scBar2: '/llms.txt AI Index',
      scBar3: 'AI Crawlers Allowed',
      scGpsrPill: '221 TRO Law-Firm Terms · 100% Browser Offline',
      scLumPill: 'Zero Deposit Traps · 4h Burn-In Video · Free Remake',
      scLiveStatus: 'Live · HTTP 200',
      solKicker: 'CORE PORTFOLIO',
      solTitle: 'Three Flagship Solutions & Foundation Engines',
      solLead: 'Every product ships with a live browser workbench, standalone legal pages, and transparent one-time pricing.',
      pGeoTag: 'Export B2B · v1.1',
      pGeoDesc: 'AI search (ChatGPT / Perplexity / Claude) readiness audit and surgical patch pack for export factories and SOHO teams — with WAF 403 diagnostics, 1v1 benchmarks, 8-file ZIP, and PI/CI/PL docs.',
      pGeoB1: 'HTTP 403 / WAF AI-crawler whitelist rules',
      pGeoB2: '1v1 peer gap report & 15 English buyer FAQs',
      pGeoB3: 'No site rebuild · Zero annual fees · 24h delivery',
      pGpsrTag: 'EU Compliance · v1.1',
      pGpsrDesc: '100% offline EU GPSR (EU 2023/988) 6-language vector label generator and bulk TRO listing scanner. Zero SKU data ever leaves your device.',
      pGpsrB1: 'ISO/IEC 15417 Code-128B & traceability QR codes',
      pGpsrB2: 'French Triman / INFO-TRI & thermal roll presets',
      pGpsrB3: '221 TRO trademark rules & bulk CSV audit',
      pLumTag: 'Custom Signage · v1.1',
      pLumDesc: 'Custom commercial LED neon and halo-backlit 3D acrylic storefront signage. Upload your own wall photo and PNG/SVG logo for live glowing previews.',
      pLumB1: 'Zero deposit traps · All-in $169–$589 (MOQ 1)',
      pLumB2: 'UL/CE/UKCA/SAA power kit & 1:1 drilling template',
      pLumB3: '4h burn-in video & free transit damage remake',
      openTool: 'Open Workbench →',
      launchStudio: 'Launch Studio →',
      openCalc: 'Open Calculator →',
      openArch: 'Open Architecture →',
      linkPrivacyShort: 'Privacy',
      linkTermsShort: 'Terms',
      linkRefundShort: 'Refund',
      fPayTag: 'Foundation · Payment Math',
      fPayDesc: '2026 8-channel dual-track net payout simulator, 12-month cashflow planner, and legal page builder.',
      fOsTag: 'Foundation · Governance OS',
      fOsDesc: 'Multi-agent task governance topology, parallel boundary lock, and 6-role AI company cockpit.',
      evKicker: 'EMPIRICAL RESEARCH DOSSIER · 2026',
      evTitle: 'Measured, Not Guessed: 10 Real Export Factory Audits',
      evLead: 'Direct live crawl of 10 operating packaging & CNC export factories in Shenzhen, Dongguan, and Ningbo (2026-12-25). 8 reachable sites averaged 49.4/100; 1 returned HTTP 403 WAF block and 1 timed out.',
      chartTitle: 'Pass Rate Across 8 Reachable Export Factories',
      sampleTitle: 'Verified Score Distribution',
      lgSelfLbl: 'SoloForge Labs Official Site (Self-Audit)',
      evHonesty: 'Honesty Charter: We never promise #1 AI rankings or guaranteed orders. GeoPulse fixes verified technical readability; ComplianceMark is an offline formatting and screening utility, not legal advice.',
      trKicker: 'TRUST & VERIFICATION ARCHITECTURE',
      trTitle: 'Built for Verifiable Buyer Confidence',
      trLead: 'From zero-cloud local execution and ECDSA offline licensing to 4-hour burn-in proof videos before dispatch.',
      pl1Title: 'Zero-Cloud Privacy',
      pl1Body: 'SKU sheets, EU RP addresses, wall photos, and logos process 100% locally in your browser — 0 KB uploaded.',
      pl2Title: 'ECDSA P-256 Offline Keys',
      pl2Body: 'Asymmetric cryptographic verification works forever offline without forced subscriptions or cloud lock-in.',
      pl3Title: 'Zero Deposit Traps Guarantee',
      pl3Body: 'All-in transparent signage pricing with certified power kits, 1:1 drilling templates, 4h burn-in video, and free damage remakes.',
      pl4Title: 'Radical Honesty Charter',
      pl4Body: 'Written refusal to sell fake #1 ranking promises, surprise balance fees, or unlicensed legal claims.',
      t1Title: 'Trade & Delivery Terms',
      t1a: 'MOQ: 1 unit for software licenses and custom LED signage; flexible MOQ for B2B OEM programs.',
      t1b: 'Lead Time: 2h audit report · 24h GeoPulse pack · 7–10 business days express for custom signage.',
      t1c: 'Incoterms: EXW, FOB, CIF, and DDP supported.',
      t2Title: 'Technical & Compliance Standards',
      t2a: 'Barcodes & Traceability: ISO/IEC 15417 Code-128B, ISO/IEC 18004 QR, FR Triman.',
      t2b: 'Product & Line Standards: UL, CE, UKCA, RoHS, ISO 9001, FSC.',
      t2c: 'Open Specs: robots.txt, llms.txt, and JSON-LD publicly inspectable.',
      t3Title: '2026 Compliant Payment Rails',
      t3a: 'Global USD (MoR Tax Remitted): Polar.sh / Creem / Paddle.',
      t3b: 'Domestic CNY: Mianbaoduo / WeChat Merchant / Alipay.',
      t3c: 'Notice: Lemon Squeezy halted new sellers on 2026-11-16 and retires on 2027-03-31.',
      faqKicker: 'FREQUENTLY ASKED QUESTIONS',
      faqTitle: '12 Questions Buyers Ask Before Ordering',
      cntKicker: 'EXECUTIVE INQUIRY DESK',
      contactTitle: 'Request a Consultation',
      contactLead: 'Share your website URL, EU SKU volume, or storefront signage dimensions to generate a structured inquiry brief (direct WhatsApp shared after initial email reply).',
      lblName: 'Contact / Company Name',
      lblEmail: 'Work Email',
      lblProduct: 'Solution',
      lblMsg: 'Project Brief',
      btnSendInquiry: 'Generate Brief & Open Email',
    },
  };

  let currentShowcase = 'geo';
  let currentLang = localStorage.getItem(STORAGE_LANG) || 'zh';

  function updateShowcaseLink() {
    const link = document.getElementById('showcaseDeepLink');
    if (!link) return;
    const item = DEEP_LINKS[currentShowcase] || DEEP_LINKS.geo;
    link.href = item.href;
    link.textContent = currentLang === 'en' ? item.en : item.zh;
  }

  function getFaqsFromJsonLd() {
    const script = document.querySelector('script[type="application/ld+json"]');
    if (!script) return [];
    try {
      const data = JSON.parse(script.textContent);
      const faqNode = (data['@graph'] || []).find((n) => n['@type'] === 'FAQPage');
      return (faqNode && faqNode.mainEntity) || [];
    } catch {
      return [];
    }
  }

  function renderFaqs() {
    const list = document.getElementById('faqList');
    if (!list) return;
    const items = getFaqsFromJsonLd();
    list.innerHTML = items
      .map((q, idx) => {
        const name = String(q.name || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
        const ans = String((q.acceptedAnswer && q.acceptedAnswer.text) || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
        return `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${name}</summary><p>${ans}</p></details>`;
      })
      .join('');
  }

  function applyTheme(theme) {
    const t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(STORAGE_THEME, t);
    const sun = document.getElementById('iconSun');
    const moon = document.getElementById('iconMoon');
    if (sun && moon) {
      sun.style.display = t === 'dark' ? 'block' : 'none';
      moon.style.display = t === 'light' ? 'block' : 'none';
    }
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    localStorage.setItem(STORAGE_LANG, currentLang);
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const btn = document.getElementById('langToggleBtn');
    if (btn) btn.textContent = currentLang === 'zh' ? 'EN' : '中文';
    updateShowcaseLink();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderFaqs();
    applyTheme(localStorage.getItem(STORAGE_THEME) || 'dark');
    applyLang(currentLang);

    document.querySelectorAll('.sc-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        currentShowcase = tab.getAttribute('data-sc') || 'geo';
        document.querySelectorAll('.sc-tab').forEach((b) => {
          const active = b === tab;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        document.querySelectorAll('.sc-panel').forEach((p) => {
          p.classList.toggle('active', p.getAttribute('data-sc-panel') === currentShowcase);
        });
        updateShowcaseLink();
      });
    });

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      });
    }

    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLang(currentLang === 'zh' ? 'en' : 'zh');
      });
    }

    const form = document.getElementById('inquiryForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('inqName').value.trim();
        const email = document.getElementById('inqEmail').value.trim();
        const product = document.getElementById('inqProduct').value;
        const message = document.getElementById('inqMsg').value.trim();
        const ref = 'SF-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
        const payload = { ref, name, email, product, message, submitted_at: new Date().toISOString() };
        const subject = encodeURIComponent(`[${ref}] ${product} Inquiry — ${name}`);
        const body = encodeURIComponent(`Ref: ${ref}\nCompany/Name: ${name}\nEmail: ${email}\nProduct: ${product}\n\nDetails:\n${message}`);
        const res = document.getElementById('inqResult');
        res.hidden = false;
        res.innerHTML = '';
        const strong = document.createElement('strong');
        strong.textContent = currentLang === 'en' ? `Brief ready: ${ref} ` : `询盘编号已生成：${ref} `;
        const aMail = document.createElement('a');
        aMail.href = `mailto:support@soloforgelabs.com?subject=${subject}&body=${body}`;
        aMail.textContent = currentLang === 'en' ? 'Open Email Client →' : '点击打开邮箱发送 →';
        aMail.style.color = 'var(--gold)';
        const dl = document.createElement('button');
        dl.type = 'button';
        dl.className = 'btn-chip';
        dl.style.marginLeft = '8px';
        dl.textContent = currentLang === 'en' ? 'Download JSON' : '下载 JSON';
        dl.onclick = () => {
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${ref}-inquiry.json`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        };
        res.appendChild(strong);
        res.appendChild(aMail);
        res.appendChild(dl);
      });
    }
  });
})();
