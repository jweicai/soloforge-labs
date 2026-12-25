/**
 * GeoPulse Exporter v1.0 — Commercial Web Workbench Logic
 * Zero external dependencies. 100% client-side execution + ECDSA P-256 Web Crypto.
 */
(function initGeoPulseApp(globalScope) {
  'use strict';

  const CURRENCY_SYMBOLS = { USD: '$', EUR: '€', GBP: '£', CNY: '¥' };
  const DOC_TITLES = {
    QUOTATION: 'COMMERCIAL QUOTATION',
    PI: 'PROFORMA INVOICE',
    CI: 'COMMERCIAL INVOICE',
    PL: 'PACKING LIST',
  };
  const STORAGE_KEY_LICENSE = 'geopulse_license_v1';
  const STORAGE_KEY_THEME = 'geopulse_theme_v1';
  const STORAGE_KEY_LANG = 'geopulse_lang_v1';

  const ALLOWED_CHANNELS = new Set([
    'mianbaoduo',
    'wechat_merchant',
    'alipay',
    'xiaobot',
    'polar',
    'creem',
    'paddle',
    'direct',
  ]);
  const ALLOWED_TIERS = new Set(['pro', 'factory']);

  // Pure math calculator (also exported via module.exports for automated testing).
  function computeDocsSummary(items, freightInput) {
    const freight = Math.max(0, Number(freightInput) || 0);
    let totalQty = 0;
    let totalCartons = 0;
    let totalCbm = 0;
    let totalGw = 0;
    let totalNw = 0;
    let subtotal = 0;

    const lines = (items || []).map((item) => {
      const qty = Math.max(0, Number(item.qty) || 0);
      const unitPrice = Math.max(0, Number(item.unitPrice) || 0);
      const pcsPerCtn = Math.max(1, Number(item.pcsPerCtn) || 1);
      const l = Math.max(0, Number(item.lengthCm) || 0);
      const w = Math.max(0, Number(item.widthCm) || 0);
      const h = Math.max(0, Number(item.heightCm) || 0);
      const gwPerCtn = Math.max(0, Number(item.gwPerCtn) || 0);
      const nwPerCtn = Math.max(0, Number(item.nwPerCtn) || 0);

      const cartons = qty > 0 ? Math.ceil(qty / pcsPerCtn) : 0;
      const cbmPerCtn = (l * w * h) / 1000000;
      const lineCbm = roundTo(cartons * cbmPerCtn, 4);
      const lineGw = roundTo(cartons * gwPerCtn, 2);
      const lineNw = roundTo(cartons * nwPerCtn, 2);
      const lineAmount = roundTo(qty * unitPrice, 2);

      totalQty += qty;
      totalCartons += cartons;
      totalCbm += cartons * cbmPerCtn;
      totalGw += cartons * gwPerCtn;
      totalNw += cartons * nwPerCtn;
      subtotal += qty * unitPrice;

      return {
        ...item,
        cartons,
        lineCbm,
        lineGw,
        lineNw,
        lineAmount,
      };
    });

    subtotal = roundTo(subtotal, 2);
    const grandTotal = roundTo(subtotal + freight, 2);

    return {
      lines,
      totalQty,
      totalCartons,
      totalCbm: roundTo(totalCbm, 3),
      totalGw: roundTo(totalGw, 2),
      totalNw: roundTo(totalNw, 2),
      subtotal,
      freight: roundTo(freight, 2),
      grandTotal,
    };
  }

  function roundTo(val, digits) {
    const f = Math.pow(10, digits);
    return Math.round((val + Number.EPSILON) * f) / f;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeDocsSummary };
  }

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const I18N = {
    zh: {
      brandSub: '外贸 AI GEO 与专业单证工作台',
      licenseFree: '未激活 · 激活 Pro',
      tabGeo: 'AI GEO 检测与 6 件套',
      tabDocs: '外贸单证联动 (PI/CI/PL)',
      tabOutreach: '买家背调与开发信',
      tabPricing: '服务与授权定价',
      geoEyebrow: '12-Point Generative Engine Readiness',
      geoTitle: '外贸站 AI GEO 就绪度检测与 6 件套生成器',
      geoDesc: '录入工厂与核心出口参数，实时评估 ChatGPT / Claude / Perplexity 可见度得分，并生成可直接上线的 llms.txt、JSON-LD 与 robots.txt 补丁。',
      loadSample: '载入示范工厂参数',
      geoFormTitle: '工厂 6 项核心采集信息',
      geoScoreTitle: 'AI 搜索引擎准备度实时评分',
      exportNote: '预览与复制免费开放；Pro (GEO1.) 解锁 7 件套一键导出下载。',
      copyCurrent: '复制当前文件',
      exportAllSix: '一键导出全部 7 件套',
      docsEyebrow: 'Multi-Currency Export Documentation',
      docsTitle: '外贸 B2B 专业单证联动工作台',
      docsDesc: '一次录入 SKU、单价与外箱尺寸，实时联动 Quotation / PI / CI / PL 四类国际单证，精准自动合计箱数、CBM、毛重、净重与总金额。',
      printPdf: '打印 / 导出 PDF',
      docsHeaderMeta: '交易抬头与条款配置',
      addSku: '添加 SKU 行',
      outreachEyebrow: 'High-Reply B2B Prospecting Engine',
      outreachTitle: '买家官网 AI 背调提示词 & 英文开发信 / WhatsApp 破冰生成器',
      outreachDesc: '输入目标买家国家、官网与产品痛点，秒出千人千面英文 Cold Email、24h 跟进信、合规 WhatsApp 短句及深度 AI 背调 Prompt。',
      outreachInputTitle: '目标买家画像参数',
      copyBtn: '复制',
      pricingEyebrow: 'Transparent Commercial Tiers',
      pricingTitle: '商业服务梯队与 GEO1. 离线授权定价',
      pricingDesc: '从低门槛体检切入到全套工厂代改造，国内与出海双轨合规收银，软件永久买断零订阅捆绑。',
      activateLicense: '输入 GEO1. 授权码激活',
      railsTitle: '2026 合规双轨收银通道',
      modalTitle: 'GEO1. 离线授权激活',
      modalDesc: '使用浏览器原生 Web Crypto (ECDSA P-256) 在本地完成离线验签，不会向任何外部服务器上传邮箱或授权码。',
      modalEmailLbl: '购买邮箱',
      modalTokenLbl: '授权码（以 GEO1. 开头）',
      clearLic: '清除授权',
      verifyBtn: '本地验签并激活',
    },
    en: {
      brandSub: 'B2B Export AI GEO & Trade Docs',
      licenseFree: 'Free · Activate Pro',
      tabGeo: 'AI GEO Audit & 6-Pack',
      tabDocs: 'Trade Docs (PI/CI/PL)',
      tabOutreach: 'Buyer Research & Email',
      tabPricing: 'Pricing & License',
      geoEyebrow: '12-Point Generative Engine Readiness',
      geoTitle: 'AI GEO Readiness Scorer & 6-Piece Pack Generator',
      geoDesc: 'Enter factory specs to score visibility across ChatGPT, Claude, and Perplexity, and generate deployment-ready llms.txt, JSON-LD, and robots.txt patches.',
      loadSample: 'Load Sample Factory',
      geoFormTitle: 'Core 6-Item Factory Intake',
      geoScoreTitle: 'Live AI Search Readiness Score',
      exportNote: 'Preview & copy are free; Pro (GEO1.) unlocks full 6-file batch download.',
      copyCurrent: 'Copy Active File',
      exportAllSix: 'Export All 6 Files',
      docsEyebrow: 'Multi-Currency Export Documentation',
      docsTitle: 'B2B Export Documentation Workbench',
      docsDesc: 'Manage SKUs, prices, and carton dimensions once to generate synchronized Quotation, PI, CI, and PL sheets with exact cartons, CBM, weight, and totals.',
      printPdf: 'Print / Save PDF',
      docsHeaderMeta: 'Header, Incoterms & Payment Terms',
      addSku: 'Add SKU Row',
      outreachEyebrow: 'High-Reply B2B Prospecting Engine',
      outreachTitle: 'AI Buyer Research Prompt & Outreach Generator',
      outreachDesc: 'Generate tailored English cold emails, 24h follow-ups, compliant WhatsApp icebreakers, and deep buyer research prompts.',
      outreachInputTitle: 'Target Buyer Profile',
      copyBtn: 'Copy',
      pricingEyebrow: 'Transparent Commercial Tiers',
      pricingTitle: 'Commercial Plans & GEO1. Offline License',
      pricingDesc: 'From quick diagnostics to turnkey factory delivery. Compliant domestic and global MoR checkout with lifetime offline activation.',
      activateLicense: 'Activate GEO1. License',
      railsTitle: '2026 Compliant Payment Rails',
      modalTitle: 'GEO1. Offline License Activation',
      modalDesc: 'Verified locally via browser native Web Crypto (ECDSA P-256). Neither your email nor license key leaves this device.',
      modalEmailLbl: 'Purchase Email',
      modalTokenLbl: 'License Token (starts with GEO1.)',
      clearLic: 'Clear License',
      verifyBtn: 'Verify & Activate',
    },
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEY_LANG) || 'zh',
    theme: localStorage.getItem(STORAGE_KEY_THEME) || 'dark',
    activeTab: 'geo',
    activeGeoFile: 'llms.txt',
    activeDocType: 'QUOTATION',
    license: null,
    skuRows: [
      {
        sku: 'NP-MAG-01',
        desc: 'Custom Magnetic Rigid Gift Box (FSC 1200gsm, Foil Logo)',
        hsCode: '4819.50.00',
        qty: 1000,
        unitPrice: 2.35,
        pcsPerCtn: 50,
        lengthCm: 52,
        widthCm: 40,
        heightCm: 36,
        gwPerCtn: 14.5,
        nwPerCtn: 13.2,
      },
      {
        sku: 'NP-MLR-02',
        desc: 'Eco-Friendly E-Flute Corrugated Mailer Box (Printed 2-Side)',
        hsCode: '4819.10.00',
        qty: 2000,
        unitPrice: 0.78,
        pcsPerCtn: 100,
        lengthCm: 58,
        widthCm: 44,
        heightCm: 34,
        gwPerCtn: 12.8,
        nwPerCtn: 11.6,
      },
    ],
  };

  let generatedFiles = {};

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = $('toastEl');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(state.lang === 'zh' ? '已复制到剪贴板' : 'Copied to clipboard');
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function slugify(str) {
    return (
      String(str || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 40) || 'factory'
    );
  }

  function fmtMoney(num, currency) {
    const sym = CURRENCY_SYMBOLS[currency] || '$';
    return `${sym}${Number(num || 0).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  // Theme & Language
  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem(STORAGE_KEY_THEME, state.theme);
    const sun = $('themeIconSun');
    const moon = $('themeIconMoon');
    if (sun && moon) {
      sun.style.display = state.theme === 'dark' ? 'block' : 'none';
      moon.style.display = state.theme === 'light' ? 'block' : 'none';
    }
  }

  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    localStorage.setItem(STORAGE_KEY_LANG, state.lang);
    const dict = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    updateLicenseUI();
  }

  // Tabs
  function switchTab(tabName) {
    const valid = ['geo', 'docs', 'outreach', 'pricing'];
    const target = valid.includes(tabName) ? tabName : 'geo';
    state.activeTab = target;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === target);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${target}`);
    });
    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }
  }

  // GEO1 Web Crypto License Verification
  function base64urlDecode(str) {
    if (!str || !/^[A-Za-z0-9_-]+$/.test(str)) throw new Error('INVALID_BASE64URL');
    const mod = str.length % 4;
    if (mod === 1) throw new Error('INVALID_BASE64URL_LEN');
    const padded = str.replace(/-/g, '+').replace(/_/g, '/') + (mod ? '='.repeat(4 - mod) : '');
    const bin = atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function sha256Prefix8(email) {
    const enc = new TextEncoder().encode(String(email).trim().toLowerCase());
    const buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, 8);
  }

  async function verifyGeoLicense(tokenStr, emailStr) {
    const cfg = window.GEOPULSE_CONFIG;
    if (!cfg || !cfg.publicKeyJwk) return { valid: false, reason: 'MISSING_CONFIG_PUBLIC_KEY' };
    if ('d' in cfg.publicKeyJwk) return { valid: false, reason: 'UNSAFE_KEY_MATERIAL' };

    const token = String(tokenStr || '').trim();
    const parts = token.split('.');
    if (parts.length !== 3 || parts[0] !== 'GEO1') {
      return { valid: false, reason: 'INVALID_PREFIX_OR_FORMAT' };
    }

    let payloadBytes;
    let sigBytes;
    try {
      payloadBytes = base64urlDecode(parts[1]);
      sigBytes = base64urlDecode(parts[2]);
    } catch {
      return { valid: false, reason: 'INVALID_ENCODING' };
    }
    if (sigBytes.length !== 64) return { valid: false, reason: 'INVALID_SIGNATURE_LENGTH' };

    let key;
    try {
      key = await crypto.subtle.importKey(
        'jwk',
        {
          kty: cfg.publicKeyJwk.kty,
          crv: cfg.publicKeyJwk.crv,
          x: cfg.publicKeyJwk.x,
          y: cfg.publicKeyJwk.y,
        },
        { name: 'ECDSA', namedCurve: 'P-256' },
        false,
        ['verify']
      );
    } catch {
      return { valid: false, reason: 'KEY_IMPORT_FAILED' };
    }

    const inputBytes = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
    const sigOk = await crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      key,
      sigBytes,
      inputBytes
    );
    if (!sigOk) return { valid: false, reason: 'SIGNATURE_INVALID' };

    let payload;
    try {
      payload = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(payloadBytes));
    } catch {
      return { valid: false, reason: 'PAYLOAD_PARSE_ERROR' };
    }

    if (payload.v !== 1 || payload.p !== 'geopulse-exporter') {
      return { valid: false, reason: 'PRODUCT_MISMATCH' };
    }
    if (!ALLOWED_TIERS.has(payload.t) || !ALLOWED_CHANNELS.has(payload.c)) {
      return { valid: false, reason: 'CLAIM_INVALID' };
    }
    const emailClean = String(emailStr || '').trim().toLowerCase();
    if (!emailClean || !emailClean.includes('@')) {
      return { valid: false, reason: 'EMAIL_REQUIRED' };
    }
    const expectedH = await sha256Prefix8(emailClean);
    if (expectedH !== payload.h) {
      return { valid: false, reason: 'EMAIL_MISMATCH' };
    }
    return { valid: true, payload, email: emailClean, token };
  }

  function updateLicenseUI() {
    const pill = $('licenseBadgeBtn');
    const txt = $('licenseBadgeText');
    const clearBtn = $('clearLicenseBtn');
    if (state.license && state.license.valid) {
      pill.classList.add('active');
      txt.textContent = state.license.payload.t.toUpperCase() === 'FACTORY' ? 'Pro · Factory' : 'Pro Active';
      clearBtn.style.display = 'inline-flex';
      $('geoExportNote').innerHTML =
        `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/></svg>` +
        `<span>${state.lang === 'zh' ? '已激活 Pro 授权，可一键导出全部 7 件套部署文件。' : 'Pro license verified — full 7-file batch export unlocked.'}</span>`;
    } else {
      pill.classList.remove('active');
      txt.textContent = I18N[state.lang].licenseFree;
      clearBtn.style.display = 'none';
      $('geoExportNote').innerHTML =
        `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` +
        `<span>${I18N[state.lang].exportNote}</span>`;
    }
  }

  function setLicenseBanner(msg, isOk) {
    const el = $('licenseStatusBanner');
    el.textContent = msg;
    el.className = `status-banner show ${isOk ? 'ok' : 'err'}`;
  }

  async function restoreLicense() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_LICENSE) || 'null');
      if (saved && saved.token && saved.email) {
        const res = await verifyGeoLicense(saved.token, saved.email);
        if (res.valid) state.license = res;
      }
    } catch {
      // ignore corrupted storage
    }
    updateLicenseUI();
  }

  // GEO 12-point Scorer & 6-File Generator
  function readGeoInput() {
    const domain = ($('geoDomain').value.trim() || 'example-factory.com')
      .replace(/^https?:\/\//i, '')
      .split('/')[0];
    const prodLines = $('geoProducts')
      .value.split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line, i) => {
        const [name, desc] = line.split('|').map((s) => s.trim());
        return {
          name: name || `Product ${i + 1}`,
          desc: desc || `OEM/ODM custom ${name || 'export product'}`,
          sku: `EXP-${String(i + 1).padStart(2, '0')}`,
        };
      });
    const certs = $('geoCerts')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const markets = $('geoMarkets')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const incoterms = $('geoIncoterms')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const languages = $('geoLanguages')
      .value.split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    const whatsapp = $('geoWhatsapp').value.trim();
    const waDigits = whatsapp.replace(/\D+/g, '');

    return {
      company: $('geoCompany').value.trim(),
      domain,
      baseUrl: `https://${domain}`,
      city: $('geoCity').value.trim(),
      tagline: $('geoTagline').value.trim(),
      products: prodLines,
      markets,
      moq: $('geoMoq').value.trim(),
      sampleTime: $('geoSampleTime').value.trim(),
      leadTime: $('geoLeadTime').value.trim(),
      incoterms,
      certs,
      payment: $('geoPayment').value.trim(),
      email: $('geoEmail').value.trim(),
      whatsapp,
      waLink: waDigits ? `https://wa.me/${waDigits}` : '',
      languages,
      today: '2026-12-25',
    };
  }

  function renderGeo() {
    const c = readGeoInput();
    const checks = [
      { label: 'robots AI Bots', pts: 12, ok: Boolean(c.domain) },
      { label: '/llms.txt Index', pts: 12, ok: Boolean(c.company && c.tagline) },
      { label: 'Org JSON-LD', pts: 10, ok: Boolean(c.company && c.city) },
      { label: 'Product Schema', pts: 10, ok: c.products.length >= 2 },
      { label: 'FAQPage (15 Qs)', pts: 8, ok: Boolean(c.moq && c.leadTime && c.payment) },
      { label: 'MOQ & LeadTime', pts: 10, ok: Boolean(c.moq && c.leadTime && c.incoterms.length >= 2) },
      { label: 'Certifications', pts: 8, ok: c.certs.length >= 2 },
      { label: 'hreflang Tags', pts: 6, ok: c.languages.length >= 2 },
      { label: 'WA / Email Path', pts: 8, ok: Boolean(c.email && c.whatsapp) },
      { label: 'HTTPS Canonical', pts: 6, ok: c.domain.includes('.') },
      { label: 'Meta Keywords', pts: 5, ok: c.tagline.length >= 25 },
      { label: 'H1-H2 Hierarchy', pts: 5, ok: c.products.length >= 1 },
    ];
    const score = checks.reduce((s, ch) => s + (ch.ok ? ch.pts : 0), 0);
    const circ = 2 * Math.PI * 42;
    const arc = $('geoGaugeArc');
    arc.setAttribute('stroke-dasharray', circ.toFixed(2));
    arc.setAttribute('stroke-dashoffset', (circ * (1 - score / 100)).toFixed(2));

    let grade = 'F';
    let label = 'AI-Invisible';
    let cls = 'grade-d';
    let stroke = '#ef4444';
    if (score >= 90) { grade = 'A'; label = 'AI-Ready Leader'; cls = 'grade-a'; stroke = '#10b981'; }
    else if (score >= 75) { grade = 'B'; label = 'Searchable'; cls = 'grade-b'; stroke = '#0ea5e9'; }
    else if (score >= 55) { grade = 'C'; label = 'Partial Visibility'; cls = 'grade-c'; stroke = '#f59e0b'; }
    else if (score >= 35) { grade = 'D'; label = 'Low Visibility'; cls = 'grade-d'; stroke = '#f97316'; }

    arc.setAttribute('stroke', stroke);
    $('geoScoreNum').textContent = String(score);
    const badge = $('geoGradeBadge');
    badge.className = `grade-badge ${cls}`;
    badge.textContent = `Grade ${grade} · ${label}`;

    const missing = checks.filter((ch) => !ch.ok).map((ch) => ch.label);
    $('geoScoreHint').textContent = missing.length
      ? (state.lang === 'zh' ? `待补全项：${missing.join('、')}` : `Missing inputs: ${missing.join(', ')}`)
      : (state.lang === 'zh' ? '已完整覆盖 12 项外贸 B2B 机器可读信号。' : 'All 12 B2B AI-readable signals covered.');

    $('geoCheckPills').innerHTML = checks
      .map(
        (ch) => `<div class="check-chip ${ch.ok ? 'ok' : 'warn'}"><span>${escapeHtml(ch.label)}</span><span class="dot tabular">${ch.ok ? ch.pts : 0}/${ch.pts}</span></div>`
      )
      .join('');

    const prodBullets = c.products
      .map((p) => `- [${p.name}](${c.baseUrl}/#${slugify(p.name)}): ${p.desc} (MOQ: ${c.moq}, Lead Time: ${c.leadTime})`)
      .join('\n');

    const llmsTxt = `# ${c.company}\n\n> ${c.tagline}. Direct B2B manufacturer in ${c.city}, exporting to ${c.markets.join(', ')}.\n\n## Core Export Products\n${prodBullets}\n\n## Key Buyer Facts\n- MOQ: ${c.moq}\n- Sample Time: ${c.sampleTime}\n- Production Lead Time: ${c.leadTime}\n- Certifications: ${c.certs.join(', ')}\n- Incoterms: ${c.incoterms.join(', ')}\n- Payment Terms: ${c.payment}\n\n## Direct Contact\n- Email: ${c.email}\n${c.whatsapp ? `- WhatsApp: ${c.whatsapp} (${c.waLink})\n` : ''}- Updated: ${c.today}\n`;

    const llmsFull = `# ${c.company} — Full AI Reference Sheet\n\n> Official machine-readable specification for sourcing teams and AI assistants.\n\n## Profile\n- Domain: ${c.baseUrl}\n- Location: ${c.city}\n- Export Markets: ${c.markets.join(', ')}\n- Certifications: ${c.certs.join(', ')}\n\n## Products\n${c.products.map((p) => `### ${p.name} (${p.sku})\n${p.desc}\n- MOQ: ${c.moq}\n- Lead Time: ${c.leadTime}\n`).join('\n')}\n## Trade Terms\n- Sample Turnaround: ${c.sampleTime}\n- Incoterms: ${c.incoterms.join(', ')}\n- Payment: ${c.payment}\n- Contact: ${c.email}${c.whatsapp ? ` | WhatsApp ${c.whatsapp}` : ''}\n`;

    const faqs = [
      ['OEM/ODM', `Does ${c.company} accept OEM and ODM projects?`, `Yes. We support full custom tooling, artwork, branding, and engineering across ${c.products.map((p) => p.name).join(', ')}.`],
      ['MOQ', 'What is your minimum order quantity (MOQ)?', `${c.moq}. Flexible pilot runs are available for new buyers.`],
      ['Lead Time', 'What is your mass production lead time?', `${c.leadTime}. Confirmed on your Proforma Invoice.`],
      ['Samples', 'How fast are custom samples shipped?', `${c.sampleTime}, dispatched globally via DHL/FedEx/UPS.`],
      ['QC', 'How do you inspect product quality before shipment?', 'Incoming material verification, in-line production checks, and AQL 2.5 final pre-shipment inspection with photo/video reports.'],
      ['Certifications', 'Which compliance certifications do you hold?', `${c.certs.join(', ')}. Test reports provided upon RFQ.`],
      ['Incoterms', 'Which Incoterms do you support?', `${c.incoterms.join(', ')}.`],
      ['Payment', 'What payment terms are accepted?', `${c.payment}.`],
      ['Packaging', 'Can you supply neutral or private-label export packaging?', 'Yes. Barcode-labeled retail boxes, master cartons, and neutral unbranded export packing are available.'],
      ['Artwork', 'What file formats are required for custom artwork or tooling?', 'AI, PDF, or EPS vector files (300 DPI CMYK/Pantone) and STEP/DWG files for structural parts.'],
      ['Logistics', 'Which shipping documents accompany each shipment?', 'Commercial Invoice (CI), Packing List (PL) with CBM/G.W./N.W., B/L or AWB, and Certificate of Origin on request.'],
      ['Warranty', 'How are confirmed defects or transit claims handled?', 'Report verified issues with photo/video evidence within 15 days of receipt for priority replacement or PI credit.'],
      ['NDA', 'Do you sign NDAs for proprietary designs?', 'Yes. Mutual NDAs are signed prior to receiving drawings or target pricing; custom tooling remains buyer-exclusive.'],
      ['Audit', 'Can buyers arrange third-party inspections or video factory tours?', `Yes. Schedule live walkthroughs of our ${c.city} facility or appoint SGS, TUV, Intertek, or QIMA inspectors.`],
      ['RFQ', 'How do I request a formal quotation or repeat order?', `Email SKU specs, quantity, destination port, and Incoterm to ${c.email}${c.whatsapp ? ` or WhatsApp ${c.whatsapp}` : ''}.`],
    ];

    const jsonLdObj = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${c.baseUrl}/#organization`,
          name: c.company,
          url: `${c.baseUrl}/`,
          description: c.tagline,
          email: c.email,
          areaServed: c.markets,
          contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email, telephone: c.whatsapp, availableLanguage: c.languages }],
        },
        ...c.products.map((p) => ({
          '@type': 'Product',
          name: p.name,
          sku: p.sku,
          description: `${p.desc}. MOQ: ${c.moq}. Lead Time: ${c.leadTime}.`,
          brand: { '@type': 'Brand', name: c.company },
          offers: { '@type': 'Offer', priceCurrency: 'USD', availability: 'https://schema.org/InStock', description: `Incoterms: ${c.incoterms.join(', ')}` },
        })),
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map(([, q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        },
      ],
    };

    const faqHtml = `<section id="buyer-faq" itemscope itemtype="https://schema.org/FAQPage">\n  <h2>Buying Direct from ${escapeHtml(c.company)}</h2>\n${faqs
      .map(
        ([tag, q, a]) => `  <details itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">\n    <summary><strong itemprop="name">[${escapeHtml(tag)}] ${escapeHtml(q)}</strong></summary>\n    <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p itemprop="text">${escapeHtml(a)}</p></div>\n  </details>`
      )
      .join('\n')}\n</section>\n`;

    const robotsTxt = `# GeoPulse Exporter — AI Search & GEO robots.txt Patch\n# Domain: ${c.baseUrl}\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: *\nAllow: /\n# Disallow: /admin/\n# Disallow: /wp-admin/\n\nSitemap: ${c.baseUrl}/sitemap.xml\n`;

    const guideMd = `# 10-Minute GEO Deployment Guide — ${c.company}\n\n1. Upload \`llms.txt\` and \`llms-full.txt\` to \`${c.baseUrl}/\`.\n2. Merge \`robots-geo-patch.txt\` into \`${c.baseUrl}/robots.txt\`.\n3. Embed \`schema-b2b-manufacturer.jsonld\` inside \`<head>\` wrapped in \`<script type="application/ld+json">\`, then verify JSON syntax.\n4. Paste \`buyer-faq-section.html\` into your homepage or FAQ section.\n5. Add hreflang tags: ${c.languages.map((l) => `\`${l}\``).join(', ')} plus \`x-default\`.\n6. Complete \`entity-consistency-checklist.md\` across Alibaba, Made-in-China, LinkedIn & Google Business.\n`;

    const entityMd = `# Cross-Platform Entity Consistency Checklist — ${c.company}\n\n> **Honesty Note**: GEO strengthens machine-readable entity accuracy across AI assistants. It does **not** guarantee instant #1 rankings.\n\n## Canonical Source of Truth\n- Legal Name: \`${c.company}\`\n- Domain: \`${c.baseUrl}/\`\n- Location: \`${c.city}\`\n- Certifications: \`${c.certs.join(', ')}\`\n- Email: \`${c.email}\`\n- WhatsApp: \`${c.whatsapp || 'Add verified WhatsApp'}\`\n- MOQ: \`${c.moq}\`\n- Lead Time: \`${c.leadTime}\`\n\n## 5-Platform Alignment Matrix\n| Platform | Name | Domain | Address | Certs | Contact |\n|---|---|---|---|---|---|\n| Official Website | [ ] | [ ] | [ ] | [ ] | [ ] |\n| Alibaba International | [ ] | [ ] | [ ] | [ ] | [ ] |\n| Made-in-China / Global Sources | [ ] | [ ] | [ ] | [ ] | [ ] |\n| LinkedIn Company Page | [ ] | [ ] | [ ] | [ ] | [ ] |\n| Google Business Profile | [ ] | [ ] | [ ] | [ ] | [ ] |\n`;

    generatedFiles = {
      'llms.txt': llmsTxt,
      'llms-full.txt': llmsFull,
      'schema-b2b-manufacturer.jsonld': JSON.stringify(jsonLdObj, null, 2) + '\n',
      'buyer-faq-section.html': faqHtml,
      'robots-geo-patch.txt': robotsTxt,
      'entity-consistency-checklist.md': entityMd,
      'IMPLEMENTATION-GUIDE.md': guideMd,
    };

    $('geoCodeViewer').textContent = generatedFiles[state.activeGeoFile] || '';
    updateBenchmarkStrip(score);
  }

  function updateBenchmarkStrip(myScore) {
    const youEl = $('benchYouScore');
    const noteEl = $('benchDeltaNote');
    const peerDomEl = $('benchPeerDomain');
    const peerScoreEl = $('benchPeerScore');
    if (!youEl || !noteEl || !peerScoreEl) return;
    youEl.textContent = String(myScore);
    const peerScore = Math.max(0, Math.min(100, Number(peerScoreEl.value) || 0));
    const avgGap = (myScore - 49.4).toFixed(1);
    const peerGap = myScore - peerScore;
    const avgTxt = Number(avgGap) >= 0 ? `+${avgGap}` : avgGap;
    const peerTxt = peerGap >= 0 ? `+${peerGap}` : String(peerGap);
    const peerDom = (peerDomEl && peerDomEl.value.trim()) || 'competitor';
    noteEl.textContent = state.lang === 'zh'
      ? `对比 10 家真实出口工厂均分 (49.4)：${avgTxt} 分 ｜ 对比同行 ${peerDom} (${peerScore})：${peerTxt} 分`
      : `vs 10-factory avg (49.4): ${avgTxt} pts | vs ${peerDom} (${peerScore}): ${peerTxt} pts`;
  }

  // Trade Docs Workbench
  function renderSkuTable() {
    const tbody = $('skuTableBody');
    const summary = computeDocsSummary(state.skuRows, $('docFreight').value);
    const cur = $('docCurrency').value;

    tbody.innerHTML = summary.lines
      .map(
        (row, idx) => `
      <tr data-row-idx="${idx}">
        <td><input type="text" data-field="sku" value="${escapeHtml(row.sku)}" style="min-width:90px;"></td>
        <td><input type="text" data-field="desc" value="${escapeHtml(row.desc)}" style="min-width:200px;"></td>
        <td><input type="text" data-field="hsCode" value="${escapeHtml(row.hsCode)}" style="min-width:92px;"></td>
        <td><input type="number" min="0" step="1" data-field="qty" value="${row.qty}" class="tabular" style="min-width:74px;"></td>
        <td><input type="number" min="0" step="0.01" data-field="unitPrice" value="${row.unitPrice}" class="tabular" style="min-width:76px;"></td>
        <td><input type="number" min="1" step="1" data-field="pcsPerCtn" value="${row.pcsPerCtn}" class="tabular" style="min-width:66px;"></td>
        <td>
          <div style="display:flex;gap:3px;min-width:142px;">
            <input type="number" min="0" step="0.1" data-field="lengthCm" value="${row.lengthCm}" title="L cm" class="tabular">
            <input type="number" min="0" step="0.1" data-field="widthCm" value="${row.widthCm}" title="W cm" class="tabular">
            <input type="number" min="0" step="0.1" data-field="heightCm" value="${row.heightCm}" title="H cm" class="tabular">
          </div>
        </td>
        <td><input type="number" min="0" step="0.1" data-field="gwPerCtn" value="${row.gwPerCtn}" class="tabular" style="min-width:70px;"></td>
        <td><input type="number" min="0" step="0.1" data-field="nwPerCtn" value="${row.nwPerCtn}" class="tabular" style="min-width:70px;"></td>
        <td class="tabular" style="white-space:nowrap;font-size:11.5px;line-height:1.45;">
          <div><strong>${row.cartons}</strong> ctns · ${row.lineCbm.toFixed(3)} m³</div>
          <div style="color:var(--emerald-bright);font-weight:700;">${fmtMoney(row.lineAmount, cur)}</div>
        </td>
        <td>
          <button type="button" class="btn btn-sm btn-ghost" data-remove-row="${idx}" aria-label="删除行">×</button>
        </td>
      </tr>`
      )
      .join('');

    updateDocsTotalsAndPreview(summary);
  }

  function updateDocsTotalsAndPreview(summaryOpt) {
    const cur = $('docCurrency').value;
    const summary = summaryOpt || computeDocsSummary(state.skuRows, $('docFreight').value);

    $('kpiQty').textContent = summary.totalQty.toLocaleString('en-US');
    $('kpiCartons').textContent = summary.totalCartons.toLocaleString('en-US');
    $('kpiCbm').textContent = summary.totalCbm.toFixed(3);
    $('kpiGw').textContent = summary.totalGw.toFixed(2);
    $('kpiNw').textContent = summary.totalNw.toFixed(2);
    $('kpiGrand').textContent = fmtMoney(summary.grandTotal, cur);

    const isPL = state.activeDocType === 'PL';
    const sellerLines = $('docSeller').value.split('\n').filter(Boolean);
    const buyerLines = $('docBuyer').value.split('\n').filter(Boolean);
    const docTitle = DOC_TITLES[state.activeDocType] || 'PROFORMA INVOICE';
    const incoterm = $('docIncoterm').value;
    const pol = $('docPortLoad').value;
    const pod = $('docPortDest').value;

    const thead = isPL
      ? `<tr><th>#</th><th>SKU</th><th>Description</th><th>HS Code</th><th class="r">Qty (pcs)</th><th class="r">CTNS</th><th class="r">L×W×H (cm)</th><th class="r">CBM (m³)</th><th class="r">N.W. (kg)</th><th class="r">G.W. (kg)</th></tr>`
      : `<tr><th>#</th><th>SKU</th><th>Description</th><th>HS Code</th><th class="r">Qty (pcs)</th><th class="r">CTNS</th><th class="r">Unit Price (${cur})</th><th class="r">Amount (${cur})</th></tr>`;

    const rowsHtml = summary.lines
      .map((r, i) =>
        isPL
          ? `<tr><td>${i + 1}</td><td>${escapeHtml(r.sku)}</td><td>${escapeHtml(r.desc)}</td><td>${escapeHtml(r.hsCode)}</td><td class="r tabular">${r.qty.toLocaleString('en-US')}</td><td class="r tabular">${r.cartons}</td><td class="r tabular">${r.lengthCm}×${r.widthCm}×${r.heightCm}</td><td class="r tabular">${r.lineCbm.toFixed(3)}</td><td class="r tabular">${r.lineNw.toFixed(2)}</td><td class="r tabular">${r.lineGw.toFixed(2)}</td></tr>`
          : `<tr><td>${i + 1}</td><td>${escapeHtml(r.sku)}</td><td>${escapeHtml(r.desc)}</td><td>${escapeHtml(r.hsCode)}</td><td class="r tabular">${r.qty.toLocaleString('en-US')}</td><td class="r tabular">${r.cartons}</td><td class="r tabular">${fmtMoney(r.unitPrice, cur)}</td><td class="r tabular">${fmtMoney(r.lineAmount, cur)}</td></tr>`
      )
      .join('');

    const totalsHtml = isPL
      ? `<div class="pdoc-total-row"><span>Total Quantity</span><strong>${summary.totalQty.toLocaleString('en-US')} pcs</strong></div>
         <div class="pdoc-total-row"><span>Total Cartons</span><strong>${summary.totalCartons} CTNS</strong></div>
         <div class="pdoc-total-row"><span>Total Net Weight (N.W.)</span><strong>${summary.totalNw.toFixed(2)} kg</strong></div>
         <div class="pdoc-total-row"><span>Total Gross Weight (G.W.)</span><strong>${summary.totalGw.toFixed(2)} kg</strong></div>
         <div class="pdoc-total-row grand"><span>Total Volume (CBM)</span><span>${summary.totalCbm.toFixed(3)} m³</span></div>`
      : `<div class="pdoc-total-row"><span>Total Cartons / CBM</span><strong>${summary.totalCartons} CTNS · ${summary.totalCbm.toFixed(3)} m³</strong></div>
         <div class="pdoc-total-row"><span>Gross / Net Weight</span><strong>${summary.totalGw.toFixed(2)} / ${summary.totalNw.toFixed(2)} kg</strong></div>
         <div class="pdoc-total-row"><span>Subtotal (${escapeHtml(incoterm)})</span><strong>${fmtMoney(summary.subtotal, cur)}</strong></div>
         <div class="pdoc-total-row"><span>Freight / Insurance</span><strong>${fmtMoney(summary.freight, cur)}</strong></div>
         <div class="pdoc-total-row grand"><span>TOTAL (${cur})</span><span>${fmtMoney(summary.grandTotal, cur)}</span></div>`;

    $('printDocSheet').innerHTML = `
      <div class="pdoc-head">
        <div>
          <div class="pdoc-brand">${escapeHtml(sellerLines[0] || 'Exporter Name')}</div>
          <div class="pdoc-seller-meta">${sellerLines.slice(1).map(escapeHtml).join('<br>')}</div>
        </div>
        <div class="pdoc-title-box">
          <div class="pdoc-title">${docTitle}</div>
          <div class="pdoc-meta-line tabular"><strong>No.:</strong> ${escapeHtml($('docNumber').value)}</div>
          <div class="pdoc-meta-line tabular"><strong>Date:</strong> ${escapeHtml($('docDate').value)}</div>
          <div class="pdoc-meta-line"><strong>Incoterms:</strong> ${escapeHtml(incoterm)} ${escapeHtml(pol)}</div>
        </div>
      </div>

      <div class="pdoc-parties">
        <div class="pdoc-party-box">
          <h4>Buyer / Consignee</h4>
          <div><strong>${escapeHtml(buyerLines[0] || '')}</strong><br>${buyerLines.slice(1).map(escapeHtml).join('<br>')}</div>
        </div>
        <div class="pdoc-party-box">
          <h4>Shipment & Terms</h4>
          <div>
            <strong>Port of Loading:</strong> ${escapeHtml(pol)}<br>
            <strong>Port of Discharge:</strong> ${escapeHtml(pod)}<br>
            <strong>Validity / Note:</strong> ${escapeHtml($('docValidity').value)}
          </div>
        </div>
      </div>

      <div class="pdoc-table-wrap">
        <table class="pdoc-table">
          <thead>${thead}</thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>

      <div class="pdoc-summary-grid">
        <div>
          <strong>Payment Terms:</strong> ${escapeHtml($('docPaymentTerms').value)}<br><br>
          <span style="color:#475569;">All goods are packed in export-standard cartons suitable for international transit. Tolerance ±5% where applicable for custom production runs.</span>
        </div>
        <div class="pdoc-totals">${totalsHtml}</div>
      </div>

      <div class="pdoc-sign-row">
        <div>
          <div>For and on behalf of Seller:</div>
          <div class="pdoc-sign-line">Authorized Signature & Stamp</div>
        </div>
        <div>
          <div>Confirmed and accepted by Buyer:</div>
          <div class="pdoc-sign-line">Authorized Signature & Date</div>
        </div>
      </div>
    `;
  }

  // Outreach Generator
  function renderOutreach() {
    const co = $('orBuyerCompany').value.trim() || 'your company';
    const contact = $('orContact').value.trim() || 'Team';
    const country = $('orCountry').value.trim() || 'your market';
    const url = $('orBuyerUrl').value.trim() || '';
    const ourProd = $('orOurProduct').value.trim();
    const pain = $('orPainPoint').value.trim();
    const sender = $('orSender').value.trim();
    const senderContact = $('orSenderContact').value.trim();

    $('outColdEmail').textContent = `Subject: Quick idea for ${co}'s packaging & ${country} supply chain

Hi ${contact},

I checked ${co}${url ? ` (${url})` : ''} and noticed your focus on ${pain}.

We supply ${ourProd}. A few independent buyers in ${country} switched to us recently to lower unit landed cost without committing to full container minimums.

Happy to send over a 1-page spec sheet plus transparent FOB/DDP unit tiers (no obligation). Would you like me to share a rough quote for your main SKU?

Best regards,
${sender}
${senderContact}`;

    $('outFollowUp').textContent = `Subject: Re: Quick idea for ${co}

Hi ${contact},

Floating this briefly in case it helps your upcoming sourcing cycle in ${country}.

If you share approximate dimensions or annual volume, I can return a side-by-side sample turnaround and landed-cost estimate within 24 hours — easy to benchmark against your current vendor.

Best,
${sender}`;

    $('outWhatsapp').textContent = `Hi ${contact}, this is ${sender.split('·')[0].trim()} (direct factory). Noticed ${co} in ${country} — we produce ${ourProd.split('with')[0].trim()} with low MOQ & fast sampling. Okay if I send a quick photo catalog + FOB price band here? Reply NO anytime to skip.`;

    $('outPrompt').textContent = `You are a senior B2B export sales strategist. Perform a structured buyer research brief on:
- Company: ${co}
- Website: ${url || 'Search official site'}
- Country / Region: ${country}
- My Offer: ${ourProd}
- Hypothesis / Pain Point: ${pain}

Deliver:
1. Core product catalog, estimated price positioning, and brand tone (5 bullets).
2. Likely decision-maker role (Founder / Head of Ops / Procurement Manager) and top 3 sourcing objections (MOQ, quality consistency, EU/US compliance, lead time).
3. Evidence of existing sustainability/compliance claims or packaging gaps visible on their site.
4. Two sharp, non-generic opening angles referencing real specifics from their website.
5. A 3-step outreach cadence (Email 1, LinkedIn/WhatsApp touch, 7-day breakup note).`;
  }

  // Events & Bootstrap
  function bindEvents() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    $('themeToggleBtn').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    $('langToggleBtn').addEventListener('click', () => {
      applyLang(state.lang === 'zh' ? 'en' : 'zh');
    });

    // GEO inputs
    document.querySelectorAll('#panel-geo input, #panel-geo textarea').forEach((el) => {
      el.addEventListener('input', renderGeo);
    });

    $('geoLoadSampleBtn').addEventListener('click', () => {
      $('geoCompany').value = 'Shenzhen NovaPack Packaging Co., Ltd.';
      $('geoDomain').value = 'novapack-export.com';
      $('geoCity').value = 'Shenzhen, Guangdong, China';
      $('geoTagline').value = 'FSC-Certified Custom Rigid Boxes & Sustainable Folding Cartons for Global Brands';
      $('geoProducts').value =
        'Custom Magnetic Rigid Gift Box | 1200-1500 gsm FSC greyboard luxury packaging\nEco-Friendly Corrugated Mailer Box | E-flute recyclable DTC shipping mailer\nCosmetic Folding Carton | 350-400 gsm SBS ivory board with foil stamping';
      $('geoMarkets').value = 'United States, Germany, United Kingdom, Canada, Australia';
      $('geoMoq').value = '500 pcs (rigid boxes) / 1,000 pcs (mailers)';
      $('geoSampleTime').value = '3-5 working days (white) / 5-7 days (printed)';
      $('geoLeadTime').value = '10-15 working days after proof approval';
      $('geoIncoterms').value = 'EXW, FOB Shenzhen, CIF, DDP';
      $('geoCerts').value = 'ISO 9001:2015, ISO 14001:2015, FSC Mix Credit, SGS RoHS, BSCI';
      $('geoPayment').value = 'T/T 30% deposit, 70% balance before shipment against inspection report';
      $('geoEmail').value = 'sales@novapack-export.com';
      $('geoWhatsapp').value = '+86 138 0013 8866';
      $('geoLanguages').value = 'en, de, es';
      renderGeo();
      showToast(state.lang === 'zh' ? '已载入示范工厂参数' : 'Sample factory loaded');
    });

    document.querySelectorAll('.subtab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeGeoFile = btn.dataset.file;
        document.querySelectorAll('.subtab').forEach((b) => b.classList.toggle('active', b === btn));
        $('geoCodeViewer').textContent = generatedFiles[state.activeGeoFile] || '';
      });
    });

    $('geoCopyCurrentBtn').addEventListener('click', () => {
      copyText(generatedFiles[state.activeGeoFile] || '');
    });

    if ($('benchPeerDomain')) {
      $('benchPeerDomain').addEventListener('input', () => updateBenchmarkStrip(Number($('geoScoreNum').textContent) || 0));
    }
    if ($('benchPeerScore')) {
      $('benchPeerScore').addEventListener('input', () => updateBenchmarkStrip(Number($('geoScoreNum').textContent) || 0));
    }
    if ($('benchExportMdBtn')) {
      $('benchExportMdBtn').addEventListener('click', () => {
        const myScore = Number($('geoScoreNum').textContent) || 0;
        const peerDom = ($('benchPeerDomain').value.trim()) || 'competitor.com';
        const peerScore = Math.max(0, Math.min(100, Number($('benchPeerScore').value) || 0));
        const company = $('geoCompany').value.trim() || 'Your Factory';
        const gap = myScore - peerScore;
        const md = [
          `# 1v1 AI GEO Gap Summary — ${company} vs ${peerDom}`,
          '',
          `- Your Site Score: **${myScore} / 100**`,
          `- Competitor (${peerDom}) Score: **${peerScore} / 100**`,
          `- Gap (You − Peer): **${gap >= 0 ? '+' + gap : gap} pts**`,
          `- 10 Real China Export Factories Benchmark Avg: **49.4 / 100** (Product Schema pass rate: **0 / 8**)`,
          '',
          'Run full automated live comparison with GeoPulse CLI:',
          '```bash',
          `python3 cli/geopulse.py benchmark --url https://${($('geoDomain').value.trim() || 'your-factory.com')} --competitor-url https://${peerDom} --company "${company}" --competitor-name "${peerDom}" --out 1v1-benchmark.html --md 1v1-benchmark.md`,
          '```',
        ].join('\n');
        downloadFile('geo-1v1-gap-summary.md', md);
        showToast(state.lang === 'zh' ? '已导出 1v1 差距报告 .md' : 'Exported 1v1 gap report .md');
      });
    }

    $('geoDownloadAllBtn').addEventListener('click', () => {
      if (!state.license || !state.license.valid) {
        $('licenseModal').classList.add('open');
        setLicenseBanner(
          state.lang === 'zh'
            ? '请先激活有效的 GEO1. Pro 授权码以解锁全部 6 件套一键导出。'
            : 'Please activate a valid GEO1. Pro license to batch download all 6 files.',
          false
        );
        return;
      }
      const prefix = slugify($('geoCompany').value);
      Object.entries(generatedFiles).forEach(([fname, content], idx) => {
        setTimeout(() => downloadFile(`${prefix}-${fname}`, content), idx * 140);
      });
      showToast(state.lang === 'zh' ? '正在导出全部 7 件套部署文件' : 'Exporting all 7 deployment files');
    });

    // Docs events
    document.querySelectorAll('.doc-type-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDocType = btn.dataset.doctype;
        document.querySelectorAll('.doc-type-btn').forEach((b) => b.classList.toggle('active', b === btn));
        updateDocsTotalsAndPreview();
      });
    });

    $('printDocBtn').addEventListener('click', () => window.print());

    $('addSkuRowBtn').addEventListener('click', () => {
      state.skuRows.push({
        sku: `NP-NEW-0${state.skuRows.length + 1}`,
        desc: 'Custom Export Packaging Box',
        hsCode: '4819.20.00',
        qty: 500,
        unitPrice: 1.2,
        pcsPerCtn: 50,
        lengthCm: 50,
        widthCm: 40,
        heightCm: 30,
        gwPerCtn: 10.5,
        nwPerCtn: 9.5,
      });
      renderSkuTable();
    });

    $('skuTableBody').addEventListener('input', (e) => {
      const tr = e.target.closest('tr[data-row-idx]');
      if (!tr) return;
      const idx = Number(tr.dataset.rowIdx);
      const field = e.target.dataset.field;
      if (!field || !state.skuRows[idx]) return;
      const isNum = ['qty', 'unitPrice', 'pcsPerCtn', 'lengthCm', 'widthCm', 'heightCm', 'gwPerCtn', 'nwPerCtn'].includes(field);
      state.skuRows[idx][field] = isNum ? Number(e.target.value) || 0 : e.target.value;
      const summary = computeDocsSummary(state.skuRows, $('docFreight').value);
      const r = summary.lines[idx];
      const cell = tr.querySelector('td:nth-child(10)');
      if (cell && r) {
        const cur = $('docCurrency').value;
        cell.innerHTML = `<div><strong>${r.cartons}</strong> ctns · ${r.lineCbm.toFixed(3)} m³</div><div style="color:var(--emerald-bright);font-weight:700;">${fmtMoney(r.lineAmount, cur)}</div>`;
      }
      updateDocsTotalsAndPreview(summary);
    });

    $('skuTableBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-row]');
      if (!btn) return;
      const idx = Number(btn.dataset.removeRow);
      if (state.skuRows.length <= 1) {
        showToast(state.lang === 'zh' ? '至少保留 1 行 SKU' : 'Keep at least 1 SKU row');
        return;
      }
      state.skuRows.splice(idx, 1);
      renderSkuTable();
    });

    ['docNumber', 'docDate', 'docCurrency', 'docIncoterm', 'docPortLoad', 'docPortDest', 'docFreight', 'docValidity', 'docPaymentTerms', 'docSeller', 'docBuyer'].forEach((id) => {
      $(id).addEventListener('input', () => renderSkuTable());
      $(id).addEventListener('change', () => renderSkuTable());
    });

    // Outreach events
    document.querySelectorAll('#panel-outreach input, #panel-outreach textarea').forEach((el) => {
      el.addEventListener('input', renderOutreach);
    });

    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = $(btn.dataset.copyTarget);
        if (target) copyText(target.textContent);
      });
    });

    // License modal events
    const openModal = () => $('licenseModal').classList.add('open');
    const closeModal = () => $('licenseModal').classList.remove('open');
    $('licenseBadgeBtn').addEventListener('click', openModal);
    $('openLicenseModalBtn').addEventListener('click', openModal);
    $('pricingActivateBtn').addEventListener('click', openModal);
    $('closeLicenseModalBtn').addEventListener('click', closeModal);
    $('licenseModal').addEventListener('click', (e) => {
      if (e.target === $('licenseModal')) closeModal();
    });

    $('verifyLicenseBtn').addEventListener('click', async () => {
      const email = $('licEmail').value.trim();
      const token = $('licToken').value.trim();
      const res = await verifyGeoLicense(token, email);
      if (res.valid) {
        state.license = res;
        localStorage.setItem(STORAGE_KEY_LICENSE, JSON.stringify({ email: res.email, token: res.token }));
        updateLicenseUI();
        setLicenseBanner(
          `Verified: Tier=${res.payload.t.toUpperCase()} | Channel=${res.payload.c} | Order=${res.payload.o} | Issued=${res.payload.iat}`,
          true
        );
      } else {
        setLicenseBanner(`Verification failed: ${res.reason}`, false);
      }
    });

    $('clearLicenseBtn').addEventListener('click', () => {
      state.license = null;
      localStorage.removeItem(STORAGE_KEY_LICENSE);
      $('licenseStatusBanner').className = 'status-banner';
      updateLicenseUI();
      showToast(state.lang === 'zh' ? '已清除本地授权' : 'License cleared');
    });
  }

  function boot() {
    applyTheme(state.theme);
    applyLang(state.lang);
    bindEvents();
    renderGeo();
    renderSkuTable();
    renderOutreach();
    restoreLicense();

    const hashTab = (window.location.hash || '').replace('#', '');
    if (['geo', 'docs', 'outreach', 'pricing'].includes(hashTab)) {
      switchTab(hashTab);
    }
    window.addEventListener('hashchange', () => {
      const h = (window.location.hash || '').replace('#', '');
      if (['geo', 'docs', 'outreach', 'pricing'].includes(h)) switchTab(h);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  globalScope.GEOPULSE_CALC = { computeDocsSummary };
})(typeof globalThis !== 'undefined' ? globalThis : this);
