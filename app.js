(function () {
  'use strict';

  const STORAGE_THEME = 'soloforge_site_theme_v3';
  const STORAGE_LANG = 'soloforge_site_lang_v3';

  const I18N = {
    zh: {
      navSolutions: '核心方案',
      navEvidence: '实测研究',
      navTrust: '信任与标准',
      navFaq: '常见问题',
      navContact: '商务咨询',
      heroEyebrow: 'SoloForge Labs',
      heroTitle: '工程至简，信任有据。',
      heroLead: '离线优先的 AI 外贸可见度与欧盟合规软件，以及直达门店的商用定制发光标牌。透明一口价，经得起真实工厂检验。',
      ctaExplore: '探索全部方案',
      ctaConsult: '预约商务咨询',
      scGeoKicker: '实测对比 · 深圳 / 东莞 / 宁波',
      scGeoTitle: '从行业均分 49.4，到 AI 可读满分 100。',
      scBar1: 'Product Schema 现状',
      scBar2: '/llms.txt 索引覆盖',
      scBar3: 'AI 爬虫正常放行',
      scLinkGeo: '打开 GeoPulse 工作台',
      scGpsrPill: '六语种矢量合规标签、221 条高频 TRO 词库，100% 浏览器离线运行。',
      scLinkGpsr: '打开 GPSR Studio',
      scLumPill: '30" / 75 cm · $199 全包一口价 · 零定金陷阱 · 7–10 工作日直达门店',
      scLinkLum: '进入 LuminaSign 定制台',
      solTitle: '三大核心方案。',
      solLead: '每一项都面向真实商业场景设计，独立法务合规，一次性透明定价。',
      pGeoTag: '外贸 B2B · v1.1',
      pGeoDesc: '不推翻旧官网，24 小时交付 8 件套 AI 搜索（GEO）改造包。内含 HTTP 403 防火墙阻拦诊断、同行 1v1 对比报告与多币种 PI/CI/PL 单证工作台。',
      geoStat1: '硬指标检测维度',
      geoStat2: '改造包标准交付',
      geoStat3: '一次性 · 零年费',
      pGpsrTag: '欧盟合规 · v1.1',
      pGpsrDesc: '100% 浏览器离线生成 6 国语种矢量标签、真实可扫 Code-128B 与 QR 追溯码、法国 Triman 标，并内置 221 条 TRO 词库批量扫描 CSV。',
      gpsrStatSub: '高危 TRO 与违规词条 · 0 KB 上传',
      pLumTag: '商业定制 · v1.1',
      pLumDesc: '上传自家墙面照片与 Logo，实时预览商用 3D 亚克力发光门头字。零定金陷阱全包一口价，配齐安规电源与 1:1 钻孔图纸。',
      lumStatSub: '4h 老化视频 · 运输破损免费重做',
      openTool: '打开工作台',
      launchStudio: '进入定制台',
      openCalc: '打开测算台',
      openArch: '打开架构台',
      linkPrivacyShort: '隐私政策',
      linkTermsShort: '服务条款',
      linkRefundShort: '退款政策',
      fPayTag: '底座工具',
      fPayDesc: '2026 八大合规收款通道净到手测算与双语独立法务页生成器。',
      fOsTag: '治理框架',
      fOsDesc: '多 Agent 任务治理拓扑、并发边界冲突锁与 6 大 AI 员工编制沙盘。',
      evKicker: '2026 真实市场实测档案',
      evTitle: '用实测，取代猜想。',
      evLead: '2026-12-25 直接抓取深圳、东莞、宁波 10 家在营包装与 CNC 出口工厂官网（非自造样本）。8 家可直达均分 49.4，1 家被防火墙 HTTP 403 拦截，1 家超时。',
      phn1: '8 家可直达工厂平均分',
      phn2: 'Product Schema 通过率',
      phn3: 'SoloForge 本官网自检分',
      chartTitle: '8 家可直达工厂通过率',
      sampleTitle: '实测样本分布与诚实声明',
      lgSelfLbl: 'SoloForge Labs 官方站点',
      evHonesty: '我们绝不承诺“装完必排第一”或“包出大单”。GeoPulse 修复的是机器可读的技术底座；ComplianceMark 为离线辅助排版与初筛工具，不构成法律意见或替代持牌欧代服务。',
      trTitle: '值得托付，来自架构设计。',
      trLead: '每一项承诺都由可验证的技术机制与透明交付条款支撑。',
      pl1Title: '零上云隐私',
      pl1Body: 'SKU 表格、欧代地址、实拍店面照与品牌 Logo 全部浏览器本地处理，0 KB 上传服务器。',
      pl2Title: '离线密码学授权',
      pl2Body: 'ECDSA P-256 本地验签，断网永久可用。告别强制订阅或云端停服风险。',
      pl3Title: '零定金陷阱保障',
      pl3Body: '商用发光字透明全包一口价，发货前 4h 老化视频确认，运输破损 100% 免费重做。',
      pl4Title: '诚实商业宪章',
      pl4Body: '书面拒绝虚假“包排第一”与隐藏尾款套路，清晰标明工具边界与退款政策。',
      t1Title: '贸易与交付条款',
      t1a: 'MOQ：软件授权与定制发光字 1 件起订，B2B OEM 灵活协商。',
      t1b: 'Lead Time：体检报告 2 小时 · GeoPulse 改造包 24 小时 · 发光字确认稿后 7–10 工作日直达。',
      t1c: 'Incoterms：支持 EXW、FOB、CIF、DDP。',
      t2Title: '支持的技术与合规标准',
      t2a: 'ISO/IEC 15417 Code-128B · ISO/IEC 18004 QR · FR Triman',
      t2b: 'UL · CE · UKCA · RoHS · ISO 9001 · FSC',
      t2c: '公开可查：robots.txt · llms.txt · JSON-LD Schema',
      t3Title: '2026 合规双轨收银',
      t3a: '全球美元（MoR）：Polar.sh · Creem · Paddle',
      t3b: '国内人民币：面包多 · 微信商户号 · 支付宝',
      t3c: '提示：Lemon Squeezy 已于 2026-11-16 停新，2027-03-31 停服。',
      faqTitle: '常见问题。',
      contactTitle: '开启合作。',
      contactLead: '无论是外贸工厂 AI GEO 改造、欧盟 GPSR 标签批量出标，还是商业门店发光字定制，填写简表即可生成询盘摘要直连邮箱（首封回复后提供专属 WhatsApp 对接）。',
      lblName: '联系人 / 公司名称',
      lblEmail: '回复邮箱',
      lblProduct: '咨询业务',
      lblMsg: '需求简述',
      btnSendInquiry: '生成咨询单并打开邮箱',
      footerNote: 'SoloForge Labs 的 AI GEO 工具改进官网机器可读性，不承诺“包排第一”；ComplianceMark GPSR Studio 提供离线排版与词库初筛，不构成法律意见或替代持牌欧代服务。',
    },
    en: {
      navSolutions: 'Solutions',
      navEvidence: 'Research',
      navTrust: 'Trust',
      navFaq: 'FAQ',
      navContact: 'Contact',
      heroEyebrow: 'SoloForge Labs',
      heroTitle: 'Built simply. Proven honestly.',
      heroLead: 'Offline-first AI export visibility and EU compliance software, paired with direct-to-door custom commercial LED signage. Transparent pricing tested against real factories.',
      ctaExplore: 'Explore Solutions',
      ctaConsult: 'Request Consultation',
      scGeoKicker: 'Live Benchmark · Shenzhen / Dongguan / Ningbo',
      scGeoTitle: 'From 49.4 factory avg to 100 AI-ready.',
      scBar1: 'Product Schema Rate',
      scBar2: '/llms.txt Coverage',
      scBar3: 'AI Crawlers Allowed',
      scLinkGeo: 'Open GeoPulse Workbench',
      scGpsrPill: 'Six-language vector labels and 221 TRO terms. 100% browser-offline.',
      scLinkGpsr: 'Open GPSR Studio',
      scLumPill: '30" / 75 cm · $199 all-in · Zero deposit traps · 7–10 business days',
      scLinkLum: 'Launch LuminaSign Studio',
      solTitle: 'Three focused solutions.',
      solLead: 'Designed for real trade operations with standalone legal pages and transparent one-time pricing.',
      pGeoTag: 'Export B2B · v1.1',
      pGeoDesc: 'Surgical 8-file AI search (GEO) patch delivered in 24 hours without rebuilding your site — with HTTP 403 WAF diagnostics, 1v1 peer benchmarks, and PI/CI/PL trade docs.',
      geoStat1: 'Hard audit checks',
      geoStat2: 'Standard turnaround',
      geoStat3: 'One-time · Zero retainer',
      pGpsrTag: 'EU Compliance · v1.1',
      pGpsrDesc: '100% offline 6-language EU GPSR vector labels, scannable Code-128B and QR traceability codes, French Triman mark, and a 221-term bulk CSV TRO scanner.',
      gpsrStatSub: 'TRO & policy rules · 0 KB uploaded',
      pLumTag: 'Custom Signage · v1.1',
      pLumDesc: 'Upload your own wall photo and logo for live 3D backlit LED signage previews. Zero deposit traps, certified power kits, and 1:1 drilling templates included.',
      lumStatSub: '4h burn-in video · Free damage remake',
      openTool: 'Open Workbench',
      launchStudio: 'Launch Studio',
      openCalc: 'Open Calculator',
      openArch: 'Open Architecture',
      linkPrivacyShort: 'Privacy',
      linkTermsShort: 'Terms',
      linkRefundShort: 'Refund',
      fPayTag: 'Foundation',
      fPayDesc: '2026 eight-channel net payout simulator and bilingual legal page generator.',
      fOsTag: 'Governance',
      fOsDesc: 'Multi-agent task topology, parallel boundary lock, and 6-role AI company cockpit.',
      evKicker: '2026 Empirical Field Dossier',
      evTitle: 'Measured, not guessed.',
      evLead: 'Direct crawl of 10 operating packaging & CNC export factory sites in Shenzhen, Dongguan, and Ningbo (2026-12-25). 8 reachable averaged 49.4; 1 returned HTTP 403 WAF block and 1 timed out.',
      phn1: 'Reachable factory average',
      phn2: 'Product Schema pass rate',
      phn3: 'SoloForge self-audit score',
      chartTitle: 'Pass rate across 8 reachable factories',
      sampleTitle: 'Sample scores & honesty charter',
      lgSelfLbl: 'SoloForge Labs Official Site',
      evHonesty: 'We never promise #1 AI rankings or guaranteed orders. GeoPulse fixes verified technical readability; ComplianceMark is an offline formatting and screening tool, not legal advice.',
      trTitle: 'Trust, engineered in.',
      trLead: 'Every promise is backed by verifiable technical mechanisms and transparent terms.',
      pl1Title: 'Zero-cloud privacy',
      pl1Body: 'SKU sheets, EU RP addresses, wall photos, and logos process locally in your browser — 0 KB uploaded.',
      pl2Title: 'Offline cryptography',
      pl2Body: 'ECDSA P-256 local verification works forever offline without forced subscriptions or lock-in.',
      pl3Title: 'Zero deposit traps',
      pl3Body: 'All-in transparent signage pricing with 4h burn-in video before shipping and free damage remakes.',
      pl4Title: 'Radical honesty',
      pl4Body: 'Written refusal of fake #1 ranking guarantees, hidden balance fees, or unlicensed legal advice.',
      t1Title: 'Trade & Delivery Terms',
      t1a: 'MOQ: 1 unit for software licenses and custom signage; flexible MOQ for B2B OEM.',
      t1b: 'Lead Time: 2h audit report · 24h GeoPulse pack · 7–10 business days express for signage.',
      t1c: 'Incoterms: EXW, FOB, CIF, and DDP supported.',
      t2Title: 'Standards Supported',
      t2a: 'ISO/IEC 15417 Code-128B · ISO/IEC 18004 QR · FR Triman',
      t2b: 'UL · CE · UKCA · RoHS · ISO 9001 · FSC',
      t2c: 'Open specs: robots.txt · llms.txt · JSON-LD Schema',
      t3Title: '2026 Payment Rails',
      t3a: 'Global USD (MoR): Polar.sh · Creem · Paddle',
      t3b: 'Domestic CNY: Mianbaoduo · WeChat Merchant · Alipay',
      t3c: 'Notice: Lemon Squeezy halted new sellers 2026-11-16 and retires 2027-03-31.',
      faqTitle: 'Questions.',
      contactTitle: 'Start a conversation.',
      contactLead: 'Share your website URL, EU SKU volume, or signage dimensions to generate a structured brief (direct WhatsApp shared after initial email reply).',
      lblName: 'Contact / Company',
      lblEmail: 'Work Email',
      lblProduct: 'Solution',
      lblMsg: 'Project Brief',
      btnSendInquiry: 'Generate Brief & Open Email',
      footerNote: 'GeoPulse improves machine-readable site signals and does not guarantee #1 AI rankings. ComplianceMark provides offline formatting and keyword screening, not legal advice or EU Responsible Person representation.',
    },
  };

  let currentLang = localStorage.getItem(STORAGE_LANG) || 'zh';

  function renderFaqs() {
    const list = document.getElementById('faqList');
    const script = document.querySelector('script[type="application/ld+json"]');
    if (!list || !script) return;
    try {
      const data = JSON.parse(script.textContent);
      const faqNode = (data['@graph'] || []).find((n) => n['@type'] === 'FAQPage');
      const items = (faqNode && faqNode.mainEntity) || [];
      list.innerHTML = items
        .map((q, idx) => {
          const name = String(q.name || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
          const ans = String((q.acceptedAnswer && q.acceptedAnswer.text) || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
          return `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${name}</summary><p>${ans}</p></details>`;
        })
        .join('');
    } catch {
      // ignore
    }
  }

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(STORAGE_THEME, t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#000000' : '#ffffff');
    const sun = document.getElementById('iconSun');
    const moon = document.getElementById('iconMoon');
    if (sun && moon) {
      moon.style.display = t === 'light' ? 'block' : 'none';
      sun.style.display = t === 'dark' ? 'block' : 'none';
    }
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    localStorage.setItem(STORAGE_LANG, currentLang);
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    const btn = document.getElementById('langToggleBtn');
    if (btn) btn.textContent = currentLang === 'zh' ? 'EN' : '中文';
  }

  function setupScrollReveal() {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderFaqs();
    applyTheme(localStorage.getItem(STORAGE_THEME) || 'light');
    applyLang(currentLang);
    setupScrollReveal();

    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-sc');
        document.querySelectorAll('.seg-btn').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        document.querySelectorAll('.stage-panel').forEach((p) => {
          p.classList.toggle('active', p.getAttribute('data-sc-panel') === target);
        });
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
        strong.textContent = currentLang === 'en' ? `Brief ready: ${ref} ` : `询盘编号：${ref} `;
        const aMail = document.createElement('a');
        aMail.href = `mailto:support@soloforgelabs.com?subject=${subject}&body=${body}`;
        aMail.textContent = currentLang === 'en' ? 'Open Email ›' : '打开邮箱发送 ›';
        aMail.style.color = 'var(--accent)';
        const dl = document.createElement('button');
        dl.type = 'button';
        dl.className = 'nav-btn';
        dl.style.marginLeft = '10px';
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
