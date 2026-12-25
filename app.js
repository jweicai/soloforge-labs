(function () {
  'use strict';

  const STORAGE_THEME = 'soloforge_site_theme';
  const STORAGE_LANG = 'soloforge_site_lang';

  const I18N = {
    zh: {
      brandSub: 'AI 全球贸易基础设施与商业工具',
      navSolutions: '核心产品',
      navEvidence: '实测数据',
      navTrust: '交付与合规',
      navFaq: '常见问题',
      navContact: '联系咨询',
      heroEyebrow: 'SOLOFORGE LABS · 跨境电商 × 外贸 B2B × 全球出海',
      heroTitle: '用 AI 自动化工程，武装全球外贸与跨境实业',
      heroLead: '我们打造零冗余、离线隐私优先的商业软件（AI GEO 体检改造、欧盟 GPSR 六语种合规出标），并直连高质量柔性制造交付商用定制 LED 门头标牌。透明一口价、实测数据说话、不吹虚假排名承诺。',
      ctaExplore: '浏览三大主力业务',
      ctaEvidence: '查看 10 家真厂实测报告',
      statGeo: '本官网自检 AI GEO 评级',
      statAvg: '10 家真实出口工厂实测均分',
      statTro: 'GPSR 内置 TRO/违规词条',
      statCloud: '客户 SKU 数据上云流量',
      solKicker: 'CORE PORTFOLIO · 产品与商业方案矩阵',
      solTitle: '三大对外主力业务 + 两大自研技术底座',
      solLead: '每个产品均提供公开可体验前端、独立法务页与透明一次性定价，拒绝高额年费绑架。',
      openTool: '打开工作台 →',
      launchStudio: '进入定制台 →',
      contactTitle: '联系 SoloForge Labs',
      btnSendInquiry: '生成咨询单并打开邮箱',
      faqTitle: '采购与合作前最关心的 12 个问题',
    },
    en: {
      brandSub: 'AI Infrastructure & Global Trade Tools',
      navSolutions: 'Solutions',
      navEvidence: 'Field Data',
      navTrust: 'Delivery & Trust',
      navFaq: 'FAQ',
      navContact: 'Contact',
      heroEyebrow: 'SOLOFORGE LABS · CROSS-BORDER × EXPORT B2B × GLOBAL',
      heroTitle: 'AI-Powered Tools & Global Trade Infrastructure',
      heroLead: 'We build offline-first commercial software (AI GEO audits & surgical patches, EU GPSR 6-language compliance labels) and direct-to-door custom commercial LED storefront signage. Transparent pricing backed by real factory benchmarks.',
      ctaExplore: 'Explore Flagship Products',
      ctaEvidence: 'View 10-Factory Benchmark',
      statGeo: 'Self-Audited AI GEO Score',
      statAvg: '10 Real Export Factories Avg',
      statTro: 'Built-in TRO & Policy Rules',
      statCloud: 'SKU Data Uploaded to Cloud',
      solKicker: 'CORE PORTFOLIO',
      solTitle: 'Three Flagship Products & Two Foundation Engines',
      solLead: 'Every product ships with a live browser studio, standalone bilingual legal pages, and honest one-time pricing.',
      openTool: 'Open Workbench →',
      launchStudio: 'Launch Studio →',
      contactTitle: 'Contact SoloForge Labs',
      btnSendInquiry: 'Generate Brief & Open Email',
      faqTitle: '12 Questions Buyers Ask Before Ordering',
    },
  };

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
    const l = lang === 'en' ? 'en' : 'zh';
    localStorage.setItem(STORAGE_LANG, l);
    document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
    const dict = I18N[l];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const btn = document.getElementById('langToggleBtn');
    if (btn) btn.textContent = l === 'zh' ? 'EN' : '中文';
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderFaqs();
    applyTheme(localStorage.getItem(STORAGE_THEME) || 'dark');
    applyLang(localStorage.getItem(STORAGE_LANG) || 'zh');

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme');
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }

    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const cur = localStorage.getItem(STORAGE_LANG) || 'zh';
        applyLang(cur === 'zh' ? 'en' : 'zh');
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
        strong.textContent = `询盘编号已生成：${ref} `;
        const aMail = document.createElement('a');
        aMail.href = `mailto:support@soloforgelabs.com?subject=${subject}&body=${body}`;
        aMail.textContent = '点击打开邮箱发送 →';
        aMail.style.color = 'var(--sky)';
        const dl = document.createElement('button');
        dl.type = 'button';
        dl.className = 'btn-chip';
        dl.style.marginLeft = '8px';
        dl.textContent = '下载 JSON';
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
