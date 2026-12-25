/* ComplianceMark GPSR Studio v1.0.0 — Pure Static Offline Engine
 * SoloForge Labs (support@soloforgelabs.com)
 * Zero external dependencies. Native Web Crypto ECDSA P-256 (GPS1.).
 * ISO/IEC 15417 Code-128B mathematical SVG barcode generator (107 entries).
 */
(function () {
  'use strict';

  const CONFIG = window.GPSR_CONFIG || {
    productId: 'gpsr-compliance-studio',
    freeBatchPreviewLimit: 2,
    publicKeyJwk: null,
  };

  const STORAGE_KEYS = {
    theme: 'gpsr_studio_theme',
    lang: 'gpsr_studio_lang',
    license: 'gpsr_studio_license_v1',
  };

  // =========================================================================
  // 1. ISO/IEC 15417 Code-128 Complete 107-Pattern Table (0..106)
  //    Each 0..105 entry: 6 digits (B-S-B-S-B-S), total 11 modules.
  //    Entry 106 (Stop): 7 digits (B-S-B-S-B-S-B), total 13 modules.
  // =========================================================================
  const CODE128_PATTERNS = [
    '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
    '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
    '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
    '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
    '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
    '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
    '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
    '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
    '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
    '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
    '114131', '311141', '411131', '211412', '211214', '211232', '2331112',
  ];

  const CODE128_START_B = 104;
  const CODE128_STOP = 106;

  function encodeCode128B(rawText) {
    const input = String(rawText || '').trim() || 'SKU-001';
    let sanitized = '';
    let hadUnsupported = false;
    for (let i = 0; i < input.length; i += 1) {
      const code = input.charCodeAt(i);
      if (code >= 32 && code <= 126) {
        sanitized += input[i];
      } else {
        hadUnsupported = true;
      }
    }
    if (!sanitized) {
      sanitized = 'SKU-001';
      hadUnsupported = true;
    }

    const values = [CODE128_START_B];
    let checksumSum = CODE128_START_B;
    for (let i = 0; i < sanitized.length; i += 1) {
      const val = sanitized.charCodeAt(i) - 32;
      values.push(val);
      checksumSum += (i + 1) * val;
    }
    const checkDigit = checksumSum % 103;
    values.push(checkDigit);
    values.push(CODE128_STOP);

    const bars = [];
    let cursor = 0;
    for (let i = 0; i < values.length; i += 1) {
      const pattern = CODE128_PATTERNS[values[i]];
      for (let j = 0; j < pattern.length; j += 1) {
        const w = Number(pattern[j]);
        if (j % 2 === 0) {
          bars.push({ x: cursor, w });
        }
        cursor += w;
      }
    }

    return {
      text: sanitized,
      hadUnsupported,
      values,
      checkDigit,
      totalModules: cursor,
      bars,
    };
  }

  function renderBarcodeSvgGroup(encoded, x, y, width, height, opts) {
    const quietModules = 10;
    const fullModules = encoded.totalModules + quietModules * 2;
    const scaleX = width / fullModules;
    const textSpace = opts && opts.hideText ? 0 : Math.max(8, height * 0.34);
    const barHeight = Math.max(10, height - textSpace);

    let rects = '';
    for (let i = 0; i < encoded.bars.length; i += 1) {
      const b = encoded.bars[i];
      const bx = (x + (quietModules + b.x) * scaleX).toFixed(3);
      const bw = (b.w * scaleX).toFixed(3);
      rects += `<rect x="${bx}" y="${y.toFixed(3)}" width="${bw}" height="${barHeight.toFixed(3)}" fill="#000000"/>`;
    }

    const fontSize = Math.min(Math.max(height * 0.25, 6.2), 11.5);
    const textEl = opts && opts.hideText
      ? ''
      : `<text x="${(x + width / 2).toFixed(2)}" y="${(y + barHeight + fontSize * 0.96).toFixed(2)}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="${fontSize.toFixed(2)}" font-weight="600" letter-spacing="0.4" fill="#000000">${escapeXml(encoded.text)}</text>`;

    return `<g class="code128b-barcode">${rects}${textEl}</g>`;
  }

  // =========================================================================
  // 2. EU GPSR 6-Language Official Field Lexicon (EN / DE / FR / IT / ES / NL)
  // =========================================================================
  const LANG_ORDER = ['en', 'de', 'fr', 'it', 'es', 'nl'];

  const GPSR_FIELDS = {
    en: {
      name: 'EN',
      manufacturer: 'Manufacturer',
      ecRep: 'EU Responsible Person',
      model: 'Model',
      batch: 'Batch/Lot',
      origin: 'Origin',
      warning: 'Safety Warning',
    },
    de: {
      name: 'DE',
      manufacturer: 'Hersteller',
      ecRep: 'EU-Verantwortlicher',
      model: 'Modell',
      batch: 'Charge',
      origin: 'Herkunft',
      warning: 'Sicherheitshinweis',
    },
    fr: {
      name: 'FR',
      manufacturer: 'Fabricant',
      ecRep: 'Personne responsable UE',
      model: 'Modèle',
      batch: 'Lot',
      origin: 'Origine',
      warning: 'Avertissement',
    },
    it: {
      name: 'IT',
      manufacturer: 'Fabbricante',
      ecRep: 'Responsabile UE',
      model: 'Modello',
      batch: 'Lotto',
      origin: 'Origine',
      warning: 'Avvertenza',
    },
    es: {
      name: 'ES',
      manufacturer: 'Fabricante',
      ecRep: 'Responsable en la UE',
      model: 'Modelo',
      batch: 'Lote',
      origin: 'Origen',
      warning: 'Advertencia',
    },
    nl: {
      name: 'NL',
      manufacturer: 'Fabrikant',
      ecRep: 'EU-verantwoordelijke',
      model: 'Model',
      batch: 'Partij',
      origin: 'Herkomst',
      warning: 'Veiligheidswaarschuwing',
    },
  };

  // 6 Statutory Product Categories x 6 EU Languages
  const SAFETY_WARNINGS = {
    general: {
      labelZh: '通用消费品',
      labelEn: 'General Consumer Goods',
      en: 'Read instructions before use. Inspect before each use; discard if damaged. Keep away from fire and extreme heat.',
      de: 'Vor Gebrauch Anleitung lesen. Vor jeder Verwendung prüfen; bei Beschädigung entsorgen. Von Feuer fernhalten.',
      fr: 'Lire le mode d’emploi avant utilisation. Vérifier avant usage; jeter si endommagé. Tenir loin du feu.',
      it: 'Leggere le istruzioni prima dell’uso. Controllare prima dell’uso; scartare se danneggiato. Tenere lontano dal fuoco.',
      es: 'Lea las instrucciones antes de usar. Inspeccione antes de cada uso; deseche si está dañado. Mantener alejado del fuego.',
      nl: 'Lees voor gebruik de handleiding. Controleer vóór gebruik; bij beschadiging weggooien. Uit de buurt van vuur houden.',
    },
    toy: {
      labelZh: '玩具小零件防窒息',
      labelEn: 'Toys Small Parts (0-3)',
      en: 'WARNING! Not suitable for children under 36 months. Small parts. Choking hazard. Use under adult supervision.',
      de: 'ACHTUNG! Nicht geeignet für Kinder unter 36 Monaten. Kleine Teile. Erstickungsgefahr. Aufsicht durch Erwachsene.',
      fr: 'ATTENTION ! Ne convient pas aux enfants de moins de 36 mois. Petits éléments. Danger d’étouffement.',
      it: 'AVVERTENZA! Non adatto a bambini di età inferiore a 36 mesi. Piccole parti. Pericolo di soffocamento.',
      es: '¡ADVERTENCIA! No apto para niños menores de 36 meses. Piezas pequeñas. Peligro de asfixia.',
      nl: 'WAARSCHUWING! Niet geschikt voor kinderen jonger dan 36 maanden. Kleine onderdelen. Verstikkingsgevaar.',
    },
    polybag: {
      labelZh: '包装塑料袋防窒息',
      labelEn: 'Plastic Bag Suffocation',
      en: 'WARNING: To avoid danger of suffocation, keep this plastic bag away from babies and children. Do not use in cribs, beds or playpens.',
      de: 'WARNUNG: Erstickungsgefahr! Plastiktüte von Babys und Kindern fernhalten. Nicht in Kinderbetten oder Laufställen verwenden.',
      fr: 'AVERTISSEMENT : Pour éviter tout risque de suffocation, tenir ce sac hors de portée des bébés et enfants.',
      it: 'AVVERTENZA: Per evitare il pericolo di soffocamento, tenere questo sacchetto lontano da neonati e bambini.',
      es: 'ADVERTENCIA: Para evitar el riesgo de asfixia, mantenga esta bolsa alejada de bebés y niños.',
      nl: 'WAARSCHUWING: Houd deze plastic zak buiten bereik van baby’s en kinderen om verstikkingsgevaar te voorkomen.',
    },
    electronics: {
      labelZh: '带电 / 锂电池 3C',
      labelEn: 'Electronics & Lithium Battery',
      en: 'WARNING: Contains electronic/battery parts. Do not disassemble, crush, expose to water or dispose in fire. Recycle separately (WEEE).',
      de: 'WARNUNG: Enthält Elektronik/Akku. Nicht zerlegen, quetschen, ins Wasser oder Feuer werfen. Getrennt entsorgen (WEEE).',
      fr: 'AVERTISSEMENT : Contient batterie/électronique. Ne pas démonter, exposer à l’eau ou au feu. Recyclage séparé (DEEE).',
      it: 'AVVERTENZA: Contiene parti elettroniche/batteria. Non smontare, bagnare o gettare nel fuoco. Smaltire separatamente.',
      es: 'ADVERTENCIA: Contiene batería/electrónica. No desmontar, mojar ni arrojar al fuego. Reciclar por separado (RAEE).',
      nl: 'WAARSCHUWING: Bevat elektronica/batterij. Niet demonteren, nat maken of in vuur gooien. Gescheiden inzamelen (AEEA).',
    },
    cosmetics: {
      labelZh: '美妆日化',
      labelEn: 'Cosmetics & Personal Care',
      en: 'For external use only. Avoid contact with eyes. Discontinue use if irritation occurs. Keep out of reach of children.',
      de: 'Nur zur äußerlichen Anwendung. Augenkontakt vermeiden. Bei Reizung Anwendung abbrechen. Für Kinder unzugänglich aufbewahren.',
      fr: 'Usage externe uniquement. Éviter tout contact avec les yeux. Cesser l’utilisation en cas d’irritation. Tenir hors de portée des enfants.',
      it: 'Solo per uso esterno. Evitare il contatto con gli occhi. Sospendere l’uso in caso di irritazione. Tenere fuori dalla portata dei bambini.',
      es: 'Solo para uso externo. Evite el contacto con los ojos. Suspenda su uso si hay irritación. Mantener fuera del alcance de los niños.',
      nl: 'Alleen voor uitwendig gebruik. Vermijd contact met de ogen. Stop bij irritatie. Buiten bereik van kinderen houden.',
    },
    textile: {
      labelZh: '纺织服饰',
      labelEn: 'Textiles & Apparel',
      en: 'Keep away from fire and open flames. Wash inside out with similar colors at 30°C. Do not bleach or tumble dry.',
      de: 'Von Feuer und offenen Flammen fernhalten. Auf links mit ähnlichen Farben bei 30°C waschen. Nicht bleichen.',
      fr: 'Tenir éloigné du feu et des flammes. Laver sur l’envers à 30°C avec couleurs similaires. Ne pas javelliser.',
      it: 'Tenere lontano dal fuoco e dalle fiamme. Lavare a rovescio a 30°C con colori simili. Non candeggiare.',
      es: 'Mantener alejado del fuego y llamas. Lavar del revés a 30°C con colores similares. No usar lejía.',
      nl: 'Uit de buurt van vuur en open vlammen houden. Binnenstebuiten wassen op 30°C. Niet bleken.',
    },
  };

  // =========================================================================
  // 3. Standard Vector Compliance Symbol Renderers (Pure Geometric SVG)
  // =========================================================================
  function symbolCE(x, y, h) {
    // Authentic EU CE proportion: two circles of diameter h, gap between C and E >= 0.4*h
    const stroke = (h * 0.14).toFixed(2);
    const r = h * 0.43;
    const cy = y + h * 0.5;
    const cx1 = x + r + Number(stroke) * 0.5;
    const cx2 = cx1 + r * 2.02;
    const midBarEnd = cx2 + r * 0.72;
    return `
      <g fill="none" stroke="#000000" stroke-width="${stroke}" stroke-linecap="butt">
        <path d="M ${(cx1 + 0.01).toFixed(2)} ${(cy - r).toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(cx1 + 0.01).toFixed(2)} ${(cy + r).toFixed(2)}"/>
        <path d="M ${(cx2 + 0.01).toFixed(2)} ${(cy - r).toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(cx2 + 0.01).toFixed(2)} ${(cy + r).toFixed(2)}"/>
        <line x1="${(cx2 - r).toFixed(2)}" y1="${cy.toFixed(2)}" x2="${midBarEnd.toFixed(2)}" y2="${cy.toFixed(2)}"/>
      </g>`;
  }

  function symbolUKCA(x, y, h) {
    const w = h * 1.02;
    const s = (h / 40).toFixed(3);
    return `
      <g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${s})">
        <rect x="0" y="0" width="40" height="40" fill="none" stroke="#000000" stroke-width="1.2" opacity="0"/>
        <path d="M3 3h5.2v9.2c0 2.5 1.3 3.7 3.2 3.7s3.2-1.2 3.2-3.7V3H20v9.5c0 4.8-3 8.1-8.5 8.1S3 17.3 3 12.5V3z" fill="#000"/>
        <path d="M23.2 3h5v7l6.2-7h5.6l-7.2 7.8L40 20h-5.8l-5.1-6.5-1 1.1V20h-5V3z" fill="#000"/>
        <path d="M18.6 32.8c-1 1.8-2.9 2.9-5.3 2.9-4 0-6.7-3-6.7-7.1s2.7-7.1 6.7-7.1c2.5 0 4.4 1.1 5.4 3l-3.9 2c-.4-.8-1-1.3-1.8-1.3-1.4 0-2.3 1.4-2.3 3.4s.9 3.4 2.3 3.4c.9 0 1.6-.5 2-1.4l3.6 2.2z" fill="#000"/>
        <path d="M28.1 21.8h4.9l6.3 13.7h-5.3l-.9-2.2h-5.1l-.9 2.2h-5.2l6.2-13.7zm3.4 8l-1-2.8-1 2.8h2z" fill="#000"/>
      </g>`;
  }

  function symbolWEEE(x, y, h) {
    // EN 50419 crossed-out wheeled bin with solid bottom bar
    const s = (h / 44).toFixed(3);
    return `
      <g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${s})">
        <rect x="4" y="34.5" width="32" height="5.5" fill="#000000"/>
        <path d="M11 11h18l-2 19H13L11 11z" fill="none" stroke="#000000" stroke-width="2.1" stroke-linejoin="round"/>
        <rect x="9.5" y="7.5" width="21" height="3.2" fill="#000000"/>
        <rect x="17" y="5" width="6" height="2.6" fill="#000000"/>
        <circle cx="14.5" cy="30.5" r="2.2" fill="#000000"/>
        <circle cx="25.5" cy="30.5" r="2.2" fill="#000000"/>
        <line x1="5" y1="5" x2="35" y2="33" stroke="#000000" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="35" y1="5" x2="5" y2="33" stroke="#000000" stroke-width="2.4" stroke-linecap="round"/>
      </g>`;
  }

  function symbolRecycle(x, y, h, codeLabel) {
    const parts = String(codeLabel || 'PAP 21').split(/\s+/);
    const mat = parts[0] || 'PAP';
    const num = parts[1] || '21';
    const s = (h / 44).toFixed(3);
    return `
      <g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${s})">
        <polygon points="20,4 35,29 5,29" fill="none" stroke="#000000" stroke-width="2.1" stroke-linejoin="round"/>
        <polygon points="20,2 23,7.5 17,7.5" fill="#000000"/>
        <polygon points="36.5,29.5 31,30 33.5,25" fill="#000000"/>
        <polygon points="3.5,29.5 9,30 6.5,25" fill="#000000"/>
        <text x="20" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#000000">${escapeXml(num)}</text>
        <text x="20" y="40.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.6" font-weight="800" fill="#000000">${escapeXml(mat)}</text>
      </g>`;
  }

  function symbolIsoWarn(x, y, h) {
    // ISO 7010 W001 general warning triangle
    const s = (h / 40).toFixed(3);
    return `
      <g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${s})">
        <polygon points="20,3 38,35 2,35" fill="#facc15" stroke="#000000" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M18.2 13.5h3.6l-.8 12.2h-2z" fill="#000000"/>
        <circle cx="20" cy="30" r="2.2" fill="#000000"/>
      </g>`;
  }

  function symbolAge03(x, y, h) {
    // EU Toy Safety Directive 0-3 prohibition circle
    const s = (h / 40).toFixed(3);
    return `
      <g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${s})">
        <circle cx="20" cy="20" r="17" fill="#ffffff" stroke="#dc2626" stroke-width="3.6"/>
        <text x="20" y="24.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="900" fill="#000000">0-3</text>
        <line x1="8" y1="8" x2="32" y2="32" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/>
      </g>`;
  }

  function symbolEcRepBox(x, y, h) {
    const w = h * 1.45;
    const fs = (h * 0.44).toFixed(2);
    return `
      <g>
        <rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="#ffffff" stroke="#000000" stroke-width="${Math.max(0.7, h * 0.065).toFixed(2)}"/>
        <line x1="${(x + w * 0.44).toFixed(2)}" y1="${y.toFixed(2)}" x2="${(x + w * 0.44).toFixed(2)}" y2="${(y + h).toFixed(2)}" stroke="#000000" stroke-width="${Math.max(0.7, h * 0.055).toFixed(2)}"/>
        <text x="${(x + w * 0.22).toFixed(2)}" y="${(y + h * 0.67).toFixed(2)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fs}" font-weight="800" fill="#000000">EC</text>
        <text x="${(x + w * 0.72).toFixed(2)}" y="${(y + h * 0.67).toFixed(2)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fs}" font-weight="800" fill="#000000">REP</text>
      </g>`;
  }

  // =========================================================================
  // 4. Label Size Presets & SVG Vector Layout Renderer
  // =========================================================================
  const SIZE_PRESETS = {
    '50x30': { id: '50x30', wMm: 50, hMm: 30, label: '50×30mm', isA4: false },
    '60x40': { id: '60x40', wMm: 60, hMm: 40, label: '60×40mm', isA4: false },
    '70x50': { id: '70x50', wMm: 70, hMm: 50, label: '70×50mm', isA4: false },
    '100x60': { id: '100x60', wMm: 100, hMm: 60, label: '100×60mm', isA4: false },
    'a4-8up': { id: 'a4-8up', wMm: 96, hMm: 68, label: 'A4 8-up', isA4: true },
  };

  function wrapLines(text, maxChars, maxLines) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const words = clean.split(' ');
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i += 1) {
      const word = words[i];
      if (!current) {
        current = word;
      } else if ((current.length + 1 + word.length) <= maxChars) {
        current += ' ' + word;
      } else {
        lines.push(current);
        current = word;
        if (lines.length === maxLines - 1) break;
      }
    }
    if (lines.length < maxLines && current) {
      let tail = current;
      const usedCount = lines.join(' ').split(' ').filter(Boolean).length;
      if (usedCount + current.split(' ').length < words.length) {
        const rest = words.slice(usedCount).join(' ');
        tail = rest.length > maxChars ? rest.slice(0, Math.max(4, maxChars - 1)) + '…' : rest;
      } else if (tail.length > maxChars) {
        tail = tail.slice(0, Math.max(4, maxChars - 1)) + '…';
      }
      lines.push(tail);
    }
    return lines;
  }

  function joinFieldLabel(langs, fieldKey) {
    return langs.map((l) => GPSR_FIELDS[l][fieldKey]).join(' / ');
  }

  function renderLabelSvg(item, options) {
    const preset = SIZE_PRESETS[options.sizeId] || SIZE_PRESETS['70x50'];
    const langs = (options.langs && options.langs.length > 0) ? options.langs : ['en'];
    const syms = options.symbols || {};
    const recycleCode = options.recycleCode || 'PAP 21';
    const barcodeTall = options.barcodeMode === 'tall';

    // Use a 10x millimeter coordinate system for crisp vector precision
    const W = preset.wMm * 10;
    const H = preset.hMm * 10;
    const pad = Math.round(Math.min(W, H) * 0.042);
    const innerW = W - pad * 2;
    const compact = preset.wMm <= 60;
    const ultraCompact = preset.wMm <= 50;

    const encoded = encodeCode128B(item.sku || 'SF-EU-2026-001');

    // Vertical band allocation
    const headerH = ultraCompact ? 42 : compact ? 52 : 66;
    const barcodeH = barcodeTall
      ? Math.round(H * (ultraCompact ? 0.25 : 0.21))
      : Math.round(H * (ultraCompact ? 0.21 : 0.165));
    const symRowH = ultraCompact ? 46 : compact ? 54 : 66;
    const footerY = H - pad - barcodeH - symRowH - 6;

    const fsTitle = ultraCompact ? 20 : compact ? 24 : preset.wMm >= 95 ? 31 : 27;
    const fsMeta = ultraCompact ? 11.2 : compact ? 13 : preset.wMm >= 95 ? 16 : 14;
    const fsBody = ultraCompact ? 10.2 : compact ? 11.6 : preset.wMm >= 95 ? 14 : 12.6;
    const fsWarn = ultraCompact ? 8.6 : compact ? 9.8 : preset.wMm >= 95 ? 11.8 : 10.8;

    const borderW = ultraCompact ? 2.4 : 3;
    let out = '';

    // Background & outer compliance frame
    out += `<rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>`;
    out += `<rect x="${(pad * 0.5).toFixed(1)}" y="${(pad * 0.5).toFixed(1)}" width="${(W - pad).toFixed(1)}" height="${(H - pad).toFixed(1)}" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="${borderW}"/>`;

    // Top bar: Product title + Origin pill
    let cy = pad + fsTitle * 0.92;
    const titleMaxChars = ultraCompact ? 28 : compact ? 33 : 42;
    const titleText = wrapLines(item.productName || 'Consumer Product', titleMaxChars, 1)[0] || '';
    out += `<text x="${pad + 6}" y="${cy.toFixed(1)}" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif" font-size="${fsTitle}" font-weight="800" fill="#000000">${escapeXml(titleText)}</text>`;

    // GPSR tag badge on top right
    const badgeW = ultraCompact ? 68 : 88;
    const badgeH = ultraCompact ? 20 : 25;
    out += `<rect x="${(W - pad - badgeW - 4).toFixed(1)}" y="${(pad + 2).toFixed(1)}" width="${badgeW}" height="${badgeH}" rx="4" fill="#0f172a"/>`;
    out += `<text x="${(W - pad - badgeW / 2 - 4).toFixed(1)}" y="${(pad + 2 + badgeH * 0.72).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${(badgeH * 0.54).toFixed(1)}" font-weight="800" fill="#ffffff">EU GPSR</text>`;

    // Meta line: Model | Batch | Origin
    const metaY = pad + headerH - 8;
    const metaParts = [
      `${GPSR_FIELDS[langs[0]].model}: ${item.model || '-'}`,
      `${GPSR_FIELDS[langs[0]].batch}: ${item.batch || '-'}`,
      item.origin || 'Made in China',
    ];
    out += `<text x="${pad + 6}" y="${metaY.toFixed(1)}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="${fsMeta}" font-weight="600" fill="#1e293b">${escapeXml(metaParts.join('  |  '))}</text>`;
    out += `<line x1="${pad}" y1="${(pad + headerH).toFixed(1)}" x2="${(W - pad).toFixed(1)}" y2="${(pad + headerH).toFixed(1)}" stroke="#0f172a" stroke-width="1.8"/>`;

    // Middle compliance info area: Manufacturer, EU RP (EC REP), Multilingual Warnings
    let y = pad + headerH + fsBody + 5;
    const maxBodyY = footerY - 4;
    const charsPerLine = Math.floor((innerW - 14) / (fsBody * 0.54));

    const mfgLabel = langs.length > 3 ? 'Mfg / Hersteller / Fabricant' : joinFieldLabel(langs, 'manufacturer');
    const mfgLines = wrapLines(`${mfgLabel}: ${item.manufacturer || '-'}`, charsPerLine, ultraCompact ? 1 : 2);
    for (let i = 0; i < mfgLines.length && y < maxBodyY; i += 1) {
      out += `<text x="${pad + 6}" y="${y.toFixed(1)}" font-family="Arial, sans-serif" font-size="${fsBody}" font-weight="${i === 0 ? '700' : '400'}" fill="#000000">${escapeXml(mfgLines[i])}</text>`;
      y += fsBody * 1.24;
    }

    y += 3;
    const rpLabel = langs.length > 3 ? 'EC REP / EU-Verantw. / Resp. UE' : joinFieldLabel(langs, 'ecRep');
    const rpLines = wrapLines(`${rpLabel}: ${item.ecRep || '-'}`, charsPerLine, ultraCompact ? 1 : 2);
    if (y < maxBodyY - fsBody * 0.6) {
      const rpBoxH = rpLines.length * fsBody * 1.24 + 8;
      out += `<rect x="${pad + 4}" y="${(y - fsBody + 1).toFixed(1)}" width="${(innerW - 8).toFixed(1)}" height="${rpBoxH.toFixed(1)}" rx="3" fill="#f8fafc" stroke="#334155" stroke-width="1.2"/>`;
      for (let i = 0; i < rpLines.length && y < maxBodyY; i += 1) {
        out += `<text x="${pad + 10}" y="${(y + 4).toFixed(1)}" font-family="Arial, sans-serif" font-size="${fsBody}" font-weight="${i === 0 ? '700' : '500'}" fill="#000000">${escapeXml(rpLines[i])}</text>`;
        y += fsBody * 1.24;
      }
      y += 9;
    }

    // Divider before warnings
    if (y < maxBodyY - fsWarn) {
      out += `<line x1="${pad + 4}" y1="${(y - fsBody * 0.7).toFixed(1)}" x2="${(W - pad - 4).toFixed(1)}" y2="${(y - fsBody * 0.7).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.2"/>`;
    }

    // Multilingual Safety Warnings
    const cat = SAFETY_WARNINGS[item.category] || SAFETY_WARNINGS.general;
    const warnChars = Math.floor((innerW - 14) / (fsWarn * 0.54));
    const remainingH = maxBodyY - y + fsWarn * 0.5;
    const maxWarnLines = Math.max(1, Math.floor(remainingH / (fsWarn * 1.22)));
    const warnRows = [];

    if (item.customWarning && item.customWarning.trim()) {
      warnRows.push(`NOTE: ${item.customWarning.trim()}`);
    }
    const perLangLineCap = langs.length <= 2 ? 2 : 1;
    for (let i = 0; i < langs.length; i += 1) {
      const code = langs[i];
      const prefix = `${code.toUpperCase()}: `;
      const lines = wrapLines(prefix + cat[code], warnChars, perLangLineCap);
      for (let k = 0; k < lines.length; k += 1) {
        warnRows.push(lines[k]);
      }
    }

    const drawnRows = warnRows.slice(0, maxWarnLines);
    for (let i = 0; i < drawnRows.length; i += 1) {
      out += `<text x="${pad + 6}" y="${y.toFixed(1)}" font-family="Arial, sans-serif" font-size="${fsWarn}" font-weight="${drawnRows[i].startsWith('NOTE:') ? '700' : '400'}" fill="#0f172a">${escapeXml(drawnRows[i])}</text>`;
      y += fsWarn * 1.22;
    }

    // Symbol row
    const symTop = H - pad - barcodeH - symRowH - 2;
    out += `<line x1="${pad}" y1="${(symTop - 4).toFixed(1)}" x2="${(W - pad).toFixed(1)}" y2="${(symTop - 4).toFixed(1)}" stroke="#0f172a" stroke-width="1.5"/>`;

    const iconH = Math.round(symRowH * 0.72);
    const symY = symTop + (symRowH - iconH) / 2;
    let sx = pad + 8;
    const gap = ultraCompact ? 10 : 14;

    if (syms.ecRepBox) {
      out += symbolEcRepBox(sx, symY + iconH * 0.12, iconH * 0.76);
      sx += iconH * 0.76 * 1.45 + gap;
    }
    if (syms.ce) {
      out += symbolCE(sx, symY, iconH);
      sx += iconH * 1.85 + gap;
    }
    if (syms.ukca) {
      out += symbolUKCA(sx, symY, iconH);
      sx += iconH * 1.02 + gap;
    }
    if (syms.weee) {
      out += symbolWEEE(sx, symY, iconH);
      sx += iconH * 0.92 + gap;
    }
    if (syms.recycle) {
      out += symbolRecycle(sx, symY, iconH, recycleCode);
      sx += iconH * 0.92 + gap;
    }
    if (syms.isoWarn) {
      out += symbolIsoWarn(sx, symY, iconH);
      sx += iconH * 1.02 + gap;
    }
    if (syms.age03) {
      out += symbolAge03(sx, symY, iconH);
      sx += iconH * 1.02 + gap;
    }

    // Active languages tag on right of symbol row
    const langTag = langs.map((l) => l.toUpperCase()).join('·');
    if (W - pad - sx > 90) {
      out += `<text x="${(W - pad - 8).toFixed(1)}" y="${(symTop + symRowH * 0.56).toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="${(fsWarn * 0.96).toFixed(1)}" font-weight="700" fill="#475569">${escapeXml(langTag)}</text>`;
    }

    // Bottom Barcode Zone (ISO/IEC 15417 Code-128B)
    const bcY = H - pad - barcodeH;
    out += `<line x1="${pad}" y1="${(bcY - 2).toFixed(1)}" x2="${(W - pad).toFixed(1)}" y2="${(bcY - 2).toFixed(1)}" stroke="#cbd5e1" stroke-width="1"/>`;
    out += renderBarcodeSvgGroup(encoded, pad + 8, bcY + 3, innerW - 16, barcodeH - 6);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${preset.wMm}mm" height="${preset.hMm}mm" viewBox="0 0 ${W} ${H}" shape-rendering="geometricPrecision">${out}</svg>`;
    return { svg, encoded, preset };
  }

  // =========================================================================
  // 5. Cross-Border TRO Trademark & Platform Policy Violation Lexicon (84 terms)
  // =========================================================================
  const TRO_LEXICON = [
    // --- HIGH-RISK TRO / Genericized Trademarks (40) ---
    { term: 'Velcro', severity: 'tro', category: 'TRO 商标', reason: 'Velcro 为注册商标（非通用词），律所高频维权取证，标题/五点直接使用易触发 TRO 冻结资金。', reasonEn: 'Velcro is a registered trademark actively enforced via TRO filings.', replacement: 'hook and loop fastener' },
    { term: 'Onesie', severity: 'tro', category: 'TRO 商标', reason: 'Onesie 归属 Gerber Childrenswear 商标，婴童服饰卖家极易中招。', reasonEn: 'Owned by Gerber Childrenswear; frequent Amazon/TikTok takedowns.', replacement: 'baby bodysuit / infant romper' },
    { term: 'Popsocket', severity: 'tro', category: 'TRO 商标', reason: 'PopSockets 长期发起批量 TRO 案件，手机支架类目绝对禁词。', reasonEn: 'Actively litigated trademark for phone grips.', replacement: 'collapsible phone grip / phone stand' },
    { term: 'Frisbee', severity: 'tro', category: 'TRO 商标', reason: 'Frisbee 为 Wham-O 注册商标，飞盘户外类目高频投诉词。', reasonEn: 'Registered trademark of Wham-O.', replacement: 'flying disc' },
    { term: 'Hula Hoop', severity: 'tro', category: 'TRO 商标', reason: 'Hula Hoop 为 Wham-O 商标，健身呼啦圈类目易被下架。', reasonEn: 'Registered trademark of Wham-O.', replacement: 'fitness hoop / exercise hoop' },
    { term: 'Tupperware', severity: 'tro', category: 'TRO 商标', reason: 'Tupperware 为知名餐盒品牌注册商标。', reasonEn: 'Registered trademark for food storage containers.', replacement: 'food storage container' },
    { term: 'Jeep', severity: 'tro', category: 'TRO 商标', reason: 'FCA / Stellantis 强力维权商标，汽配饰品未获授权严禁出现（须用 fits... 规范）。', reasonEn: 'Strictly enforced automotive trademark.', replacement: 'compatible with off-road SUV (check nominative fair use)' },
    { term: 'Bubble Wrap', severity: 'tro', category: 'TRO 商标', reason: 'Bubble Wrap 为 Sealed Air 注册商标，包材类目易忽略踩雷。', reasonEn: 'Registered trademark of Sealed Air.', replacement: 'bubble cushioning wrap / air bubble roll' },
    { term: 'Ping Pong', severity: 'tro', category: 'TRO 商标', reason: 'Ping-Pong 在美为 Escalade Sports 注册商标，球类文案慎用。', reasonEn: 'Registered trademark in the US for table tennis gear.', replacement: 'table tennis' },
    { term: 'Jacuzzi', severity: 'tro', category: 'TRO 商标', reason: 'Jacuzzi 为卫浴品牌注册商标，不能泛指所有按摩浴缸。', reasonEn: 'Registered trademark for whirlpool tubs.', replacement: 'hot tub / whirlpool bath' },
    { term: 'Band-Aid', severity: 'tro', category: 'TRO 商标', reason: 'Band-Aid 归强生/Kenvue 持有，急救护理类目高频违规词。', reasonEn: 'Registered trademark of Kenvue (formerly J&J).', replacement: 'adhesive bandage' },
    { term: 'Thermos', severity: 'tro', category: 'TRO 商标', reason: 'Thermos 在欧盟及多国仍受强商标保护，保温杯类目高危。', reasonEn: 'Protected trademark for insulated flasks.', replacement: 'vacuum insulated flask / insulated bottle' },
    { term: 'Crock-Pot', severity: 'tro', category: 'TRO 商标', reason: 'Crock-Pot 为 Newell Brands 注册商标，小家电高频替代失误词。', reasonEn: 'Registered trademark for slow cookers.', replacement: 'slow cooker' },
    { term: 'Post-it', severity: 'tro', category: 'TRO 商标', reason: 'Post-it 为 3M 核心注册商标，文具便利贴卖家高频踩雷。', reasonEn: 'Registered trademark of 3M.', replacement: 'sticky notes / self-stick note pads' },
    { term: 'Ziploc', severity: 'tro', category: 'TRO 商标', reason: 'Ziploc 为庄臣（SC Johnson）商标，密封袋类目严禁泛用。', reasonEn: 'Registered trademark of SC Johnson.', replacement: 'resealable zipper bag / grip seal bag' },
    { term: 'Kleenex', severity: 'tro', category: 'TRO 商标', reason: 'Kleenex 为金佰利注册商标，纸巾类目禁词。', reasonEn: 'Registered trademark of Kimberly-Clark.', replacement: 'facial tissue' },
    { term: 'Styrofoam', severity: 'tro', category: 'TRO 商标', reason: 'Styrofoam 为杜邦注册商标，包装填充描述需改通用词。', reasonEn: 'Registered trademark of DuPont.', replacement: 'EPS foam / expanded polystyrene foam' },
    { term: 'Sharpie', severity: 'tro', category: 'TRO 商标', reason: 'Sharpie 为 Newell Brands 商标，不可用于描述普通记号笔。', reasonEn: 'Registered trademark for permanent markers.', replacement: 'permanent marker' },
    { term: 'Rollerblade', severity: 'tro', category: 'TRO 商标', reason: 'Rollerblade 为注册商标，轮滑类目高频投诉。', reasonEn: 'Registered trademark for inline skates.', replacement: 'inline skates' },
    { term: 'Slinky', severity: 'tro', category: 'TRO 商标', reason: 'Slinky 为玩具品牌注册商标，弹簧玩具禁止使用。', reasonEn: 'Registered trademark for coiled spring toy.', replacement: 'coiled spring toy / rainbow spring' },
    { term: 'Barbie', severity: 'tro', category: 'TRO 商标', reason: 'Mattel 核心高危维权 IP，玩具与娃娃服饰律所重灾区。', reasonEn: 'Heavily litigated Mattel IP.', replacement: '11.5-inch fashion doll' },
    { term: 'LEGO', severity: 'tro', category: 'TRO 商标', reason: 'LEGO 集团全球强维权，积木类目写 “LEGO compatible” 仍易封店。', reasonEn: 'Strictly enforced toy IP worldwide.', replacement: 'building blocks / brick construction set' },
    { term: 'Stanley', severity: 'tro', category: 'TRO 商标', reason: 'Stanley 保温杯近年来频繁发起品牌与外观维权。', reasonEn: 'Actively enforced drinkware trademark.', replacement: 'insulated tumbler with handle' },
    { term: 'Yeti', severity: 'tro', category: 'TRO 商标', reason: 'YETI 长期委托律所打击保温杯及配件蹭词卖家。', reasonEn: 'Heavily litigated drinkware & cooler IP.', replacement: 'double-wall vacuum tumbler / hard cooler' },
    { term: 'Hydro Flask', severity: 'tro', category: 'TRO 商标', reason: 'Hydro Flask 为注册商标，水壶周边配件严禁借用。', reasonEn: 'Registered trademark for insulated bottles.', replacement: 'wide-mouth insulated water bottle' },
    { term: 'Crocs', severity: 'tro', category: 'TRO 商标', reason: 'Crocs 高频起诉洞洞鞋与鞋花（Jibbitz）侵权卖家。', reasonEn: 'Actively enforced footwear & charm IP.', replacement: 'foam clog shoes / garden clogs' },
    { term: 'Ugg', severity: 'tro', category: 'TRO 商标', reason: 'UGG（Deckers）在欧美拥有强商标权，雪地靴高频 TRO。', reasonEn: 'Strictly enforced by Deckers Outdoor.', replacement: 'sheepskin winter boots / plush ankle boots' },
    { term: 'Birkenstock', severity: 'tro', category: 'TRO 商标', reason: 'Birkenstock 对软木拖鞋词与版型维权极严。', reasonEn: 'Strictly enforced footwear brand.', replacement: 'cork footbed sandals' },
    { term: 'Swarovski', severity: 'tro', category: 'TRO 商标', reason: 'Swarovski 禁止无授权卖家标注 “Swarovski crystal”。', reasonEn: 'Restricted crystal brand trademark.', replacement: 'faceted glass crystal / rhinestone' },
    { term: 'WD-40', severity: 'tro', category: 'TRO 商标', reason: 'WD-40 为化工防锈润滑品牌强商标。', reasonEn: 'Registered chemical lubricant trademark.', replacement: 'multi-use penetrating lubricant spray' },
    { term: 'ChapStick', severity: 'tro', category: 'TRO 商标', reason: 'ChapStick 为注册润唇膏商标，美妆类目需改通用名。', reasonEn: 'Registered trademark for lip balm.', replacement: 'moisturizing lip balm' },
    { term: 'Q-Tip', severity: 'tro', category: 'TRO 商标', reason: 'Q-tips 为联合利华注册商标，个护棉签类目高频踩雷。', reasonEn: 'Registered trademark of Unilever.', replacement: 'cotton swabs' },
    { term: 'Vaseline', severity: 'tro', category: 'TRO 商标', reason: 'Vaseline 为联合利华商标，不可泛指凡士林原料。', reasonEn: 'Registered trademark of Unilever.', replacement: 'petroleum jelly' },
    { term: 'Scotch Tape', severity: 'tro', category: 'TRO 商标', reason: 'Scotch 为 3M 强保护商标，胶带类目禁用。', reasonEn: 'Registered trademark of 3M.', replacement: 'transparent adhesive tape' },
    { term: 'Super Glue', severity: 'tro', category: 'TRO 商标', reason: 'Super Glue 在美涉及特定注册商标风险，建议使用化学通用词。', reasonEn: 'Trademark risk in US retail listings.', replacement: 'cyanoacrylate instant adhesive' },
    { term: 'Dremel', severity: 'tro', category: 'TRO 商标', reason: 'Dremel 为博世旗下电动工具商标，配件类目高发侵权。', reasonEn: 'Registered Bosch power tool trademark.', replacement: 'rotary tool kit' },
    { term: 'Roomba', severity: 'tro', category: 'TRO 商标', reason: 'iRobot 对扫地机配件及文案强力维权。', reasonEn: 'Registered trademark of iRobot.', replacement: 'robotic vacuum cleaner' },
    { term: 'GoPro', severity: 'tro', category: 'TRO 商标', reason: 'GoPro 长期打击运动相机配件未授权标牌词。', reasonEn: 'Strictly enforced action camera trademark.', replacement: 'action camera mount / waterproof camera' },
    { term: 'MagSafe', severity: 'tro', category: 'TRO 商标', reason: 'MagSafe 为 Apple 注册商标，未通过 MFi 认证的手机壳/充电器禁标。', reasonEn: 'Apple trademark; requires authorization.', replacement: 'magnetic wireless charging compatible' },
    { term: 'Teflon', severity: 'tro', category: 'TRO 商标', reason: 'Teflon 为科慕（Chemours）商标，厨具不粘涂层需用通用表述。', reasonEn: 'Registered trademark of Chemours.', replacement: 'PTFE non-stick coating' },
    { term: 'Gore-Tex', severity: 'tro', category: 'TRO 商标', reason: 'Gore-Tex 为高门槛认证面料商标，未采购认证面料严禁标注。', reasonEn: 'Restricted membrane fabric trademark.', replacement: 'waterproof breathable membrane' },
    { term: 'Rubik\'s Cube', severity: 'tro', category: 'TRO 商标', reason: 'Rubik\'s 为 Spin Master 强维权魔方 IP。', reasonEn: 'Strictly enforced puzzle trademark.', replacement: '3x3 speed cube puzzle' },
    { term: 'Play-Doh', severity: 'tro', category: 'TRO 商标', reason: 'Play-Doh 为 Hasbro 孩之宝商标，彩泥玩具高危。', reasonEn: 'Registered trademark of Hasbro.', replacement: 'modeling dough / craft clay' },
    { term: 'Nerf', severity: 'tro', category: 'TRO 商标', reason: 'Nerf 为 Hasbro 商标，软弹枪玩具高频 TRO。', reasonEn: 'Actively enforced Hasbro IP.', replacement: 'foam dart blaster' },

    // --- POLICY / MEDICAL / REGULATORY VIOLATIONS (22) ---
    { term: 'FDA Approved', severity: 'violation', category: '合规下架', reason: 'FDA 仅对部分药品/III类医疗器械进行 Approved 审批，普货乱标直接下架并面临罚款。', reasonEn: 'Misleading FDA claim triggers immediate takedown.', replacement: 'food-contact safe material (with valid test report)' },
    { term: 'FDA Certified', severity: 'violation', category: '合规下架', reason: 'FDA 官方并不颁发所谓 “FDA Certificate” 给普通卖家，属虚假监管宣传。', reasonEn: 'FDA does not certify consumer products generally.', replacement: 'complies with applicable safety standards' },
    { term: 'Prevent Cancer', severity: 'violation', category: '合规下架', reason: '严重医疗功效宣称，Amazon/TikTok/欧盟直接删除 Listing 并记重罚。', reasonEn: 'Prohibited disease-prevention medical claim.', replacement: 'supports daily wellness routine' },
    { term: 'Cure', severity: 'violation', category: '合规下架', reason: '涉及治愈疾病宣称，非处方/非注册药品一律禁用。', reasonEn: 'Unapproved drug/cure claim.', replacement: 'helps soothe / designed for comfort' },
    { term: 'Treat', severity: 'violation', category: '合规下架', reason: '医疗治疗用语（尤其搭配病症名时），极易触发平台 AI 误杀下架。', reasonEn: 'Implies medical treatment claim.', replacement: 'helps relieve discomfort / supports skin care' },
    { term: '100% Antibacterial', severity: 'violation', category: '合规下架', reason: '涉及杀菌/抗菌农药监管（US EPA FIFRA / EU BPR），无登记号直接下架。', reasonEn: 'Regulated pesticide/biocide claim without registration.', replacement: 'easy-to-clean hygienic surface' },
    { term: 'Antibacterial', severity: 'violation', category: '合规下架', reason: '美国站抗菌属 EPA 管控词，欧盟属 BPR 管控词，需实证与注册。', reasonEn: 'Requires EPA/BPR substantiation.', replacement: 'fresh-feeling breathable fabric' },
    { term: 'Antiviral', severity: 'violation', category: '合规下架', reason: '抗病毒属严格药品/杀毒宣称，跨境平台红线词。', reasonEn: 'Strictly prohibited antiviral claim.', replacement: 'protective everyday cover' },
    { term: 'Antimicrobial', severity: 'violation', category: '合规下架', reason: '易触发 EPA 农药审核锁链接，须提供对应合规证明或删改。', reasonEn: 'Triggers EPA pesticide review flags.', replacement: 'odor-resistant finish (if tested)' },
    { term: 'Kills 99.9% of Germs', severity: 'violation', category: '合规下架', reason: '消毒杀菌量化宣称无 EPA/实验室编号必被移仓下架。', reasonEn: 'Unsubstantiated disinfectant claim.', replacement: 'helps maintain surface cleanliness' },
    { term: 'COVID-19', severity: 'violation', category: '合规下架', reason: '公共卫生敏感词，平台严禁借疫情宣称防护疗效。', reasonEn: 'Restricted public health keyword.', replacement: 'everyday dust and particle protection' },
    { term: 'Coronavirus', severity: 'violation', category: '合规下架', reason: '严禁关联特定病毒进行营销承诺。', reasonEn: 'Prohibited pandemic claim.', replacement: 'daily personal protection' },
    { term: 'Weight Loss Guaranteed', severity: 'violation', category: '合规下架', reason: 'TikTok Shop / Meta / Amazon 严打承诺减肥效果。', reasonEn: 'Prohibited guaranteed weight-loss claim.', replacement: 'supports active fitness habits' },
    { term: 'CE Approved', severity: 'violation', category: '合规下架', reason: 'EU 官方规则中 CE 是制造商符合性自我声明，不存在所谓 “CE Approved”。', reasonEn: 'Incorrect EU regulatory terminology.', replacement: 'CE-marked (conforms to applicable EU directives)' },
    { term: 'EPA Registered', severity: 'violation', category: '合规下架', reason: '若实际产品未完成 EPA 工厂/产品注册，属虚假政府背书。', reasonEn: 'Requires verifiable EPA registration number.', replacement: 'made without harsh chemical odors' },
    { term: 'Non-Toxic Certified', severity: 'violation', category: '合规下架', reason: '无明确标准号（如 EN71-3 / ASTM D-4236）泛标认证易被投诉。', reasonEn: 'Vague unsubstantiated certification claim.', replacement: 'tested to EN 71-3 / ASTM F963 (only if certified)' },
    { term: 'Cures Eczema', severity: 'violation', category: '合规下架', reason: '直接针对皮肤疾病治愈宣称，属严重违规医疗词。', reasonEn: 'Illegal disease treatment claim.', replacement: 'gentle moisturizing care for dry skin' },
    { term: 'Treats Acne', severity: 'violation', category: '合规下架', reason: '涉及 OTC 药妆管控，普通护肤品严禁宣称治疗痤疮。', reasonEn: 'Regulated OTC drug claim.', replacement: 'helps balance oily, blemish-prone skin' },
    { term: 'Kills Viruses', severity: 'violation', category: '合规下架', reason: '明确灭活病毒宣称需严苛监管批件，普通 3C/日用严禁使用。', reasonEn: 'Prohibited unapproved biocide claim.', replacement: 'keeps surfaces clean and tidy' },
    { term: 'Hypoallergenic Guaranteed', severity: 'violation', category: '合规下架', reason: '绝对化低敏保证缺乏医学依据，欧盟美妆法严控。', reasonEn: 'Unsubstantiated absolute hypoallergenic promise.', replacement: 'formulated for sensitive skin' },

    // --- CAUTION / EXAGGERATED / ABSOLUTE / GREENWASHING (20) ---
    { term: 'Best Seller', severity: 'caution', category: '夸大慎用', reason: 'Amazon 禁止在标题/五点自封 Best Seller（须以平台榜单徽章为准）。', reasonEn: 'Prohibited self-awarded ranking claim on Amazon.', replacement: 'popular customer favorite' },
    { term: '#1 Rated', severity: 'caution', category: '夸大慎用', reason: '无法证实的最高级排名宣称，易被广告平台拒审或对手举报。', reasonEn: 'Unsubstantiated superlative ranking.', replacement: 'highly rated by users' },
    { term: 'Guaranteed Results', severity: 'caution', category: '夸大慎用', reason: '绝对效果承诺易触发 FTC/EU 不公平商业行为审查及客诉退款。', reasonEn: 'Unsubstantiated outcome guarantee.', replacement: 'designed for consistent performance' },
    { term: 'Lifetime Warranty', severity: 'caution', category: '夸大慎用', reason: 'Amazon 限制无明确条款的保修话术，易引起长期履约争议。', reasonEn: 'Requires clear written warranty terms.', replacement: '12-month limited manufacturer support' },
    { term: 'Money Back Guarantee', severity: 'caution', category: '夸大慎用', reason: 'Amazon/TikTok 禁止卖家在文案中自定义退换货承诺（须走平台政策）。', reasonEn: 'Restricted promotional/policy language.', replacement: 'covered by platform return policy' },
    { term: '100% Satisfaction Guaranteed', severity: 'caution', category: '夸大慎用', reason: '绝对化营销话术，违反多平台 Listing 规范。', reasonEn: 'Avoid absolute promotional promises.', replacement: 'responsive customer support included' },
    { term: 'Eco-friendly', severity: 'caution', category: '夸大慎用', reason: '欧盟 Empowering Consumers Directive (ECGT) 与 FTC 绿色指南严打无实证泛环保宣称。', reasonEn: 'EU/FTC green-claims scrutiny without proof.', replacement: 'made with recycled PET / FSC-certified paper (with proof)' },
    { term: 'Biodegradable', severity: 'caution', category: '夸大慎用', reason: '未注明降解条件与时限（如 EN 13432 工业堆肥）构成漂绿风险。', reasonEn: 'Requires specific standard and timeframe.', replacement: 'compostable under EN 13432 (if certified)' },
    { term: 'Zero Carbon', severity: 'caution', category: '夸大慎用', reason: '欧盟将全面禁止无第三方生命周期核证的“零碳/碳中和”宣称。', reasonEn: 'Prohibited without third-party lifecycle verification.', replacement: 'lower-impact packaging design' },
    { term: 'World\'s Best', severity: 'caution', category: '夸大慎用', reason: '最高级绝对化用语，不符合平台规范与广告法。', reasonEn: 'Absolute superlative claim.', replacement: 'premium-quality craftsmanship' },
    { term: 'Cheapest', severity: 'caution', category: '夸大慎用', reason: 'Amazon 等平台严禁价格比较或引流促销词进入主体文案。', reasonEn: 'Prohibited pricing claim in product detail.', replacement: 'value-packed everyday option' },
    { term: 'Free Shipping', severity: 'caution', category: '夸大慎用', reason: '履约信息禁止写进标题/五点，会因配送变更导致违规。', reasonEn: 'Fulfillment claims prohibited in listing copy.', replacement: 'compact lightweight packaging' },
    { term: 'Limited Time Offer', severity: 'caution', category: '夸大慎用', reason: '紧迫性促销词禁止常驻商品详情页。', reasonEn: 'Promotional urgency language prohibited.', replacement: 'seasonal gift-ready set' },
    { term: 'Medical Grade', severity: 'caution', category: '夸大慎用', reason: '无医疗器械注册却宣称医用级，欧美市场极易被审查下架。', reasonEn: 'Implies regulated medical-device grading.', replacement: 'high-purity food-grade silicone (if tested)' },
    { term: 'Clinically Proven', severity: 'caution', category: '夸大慎用', reason: '缺乏公开可验证临床试验报告不得使用，Meta/TikTok 必拒审。', reasonEn: 'Requires documented clinical study.', replacement: 'developed for daily skincare routines' },
    { term: 'Dermatologist Recommended', severity: 'caution', category: '夸大慎用', reason: 'FTC 要求可追溯真实皮肤科医生调查数据，否则构成虚假背书。', reasonEn: 'Requires substantiated survey evidence.', replacement: 'gentle, dermatologist-inspired formula' },
    { term: 'Miracle', severity: 'caution', category: '夸大慎用', reason: '夸大疗效词汇，在美妆/健康类目极易限流拒审。', reasonEn: 'Sensationalized exaggerated claim.', replacement: 'refreshing / visibly smooth finish' },
    { term: 'Instant Results', severity: 'caution', category: '夸大慎用', reason: '即时见效夸大承诺易触发客诉与平台广告风控。', reasonEn: 'Exaggerated performance timeline.', replacement: 'designed for fast, convenient use' },
    { term: 'Unbreakable', severity: 'caution', category: '夸大慎用', reason: '物理绝对词，跌落损坏易引发“描述不符”退货与差评。', reasonEn: 'Absolute durability claim invites disputes.', replacement: 'impact-resistant / shatter-resistant' },
    { term: 'Fireproof', severity: 'caution', category: '夸大慎用', reason: '绝对防火承诺存在法律责任隐患，通常应使用阻燃/耐高温。', reasonEn: 'Absolute safety term carries liability.', replacement: 'flame-retardant / heat-resistant' },
  ];

  // =========================================================================
  // 6. Bilingual UI Dictionary (ZH / EN)
  // =========================================================================
  const I18N = {
    zh: {
      brandSub: 'SoloForge Labs · 欧盟合规精密引擎',
      navLabel: '6语种标签',
      navBatch: 'CSV 批量出标',
      navTro: 'TRO 词库扫描',
      navPricing: '定价与授权',
      statusFree: '免费版',
      statusPro: 'Pro 已激活',
      heroEyebrow: 'Regulation (EU) 2023/988 · 100% 离线浏览器本地处理',
      heroTitle: '欧盟 GPSR 六语种矢量标签 & TRO 违规词合规工作台',
      heroLead: '纯原生数学绘制 ISO/IEC 15417 可扫描 Code-128B 矢量条码、标准 CE/UKCA/WEEE/ISO 警告符号与热敏/A4 毫米级打印排版；内置 6 国法定字段、6 大品类警示语与 80+ 高危 TRO 律所商标词库，数据永不上传第三方服务器。',
      heroCtaLabel: '立即生成矢量标签',
      heroCtaBatch: 'CSV 批量导标',
      heroCtaTro: '扫描 Listing TRO 风险',
      metricLangs: '欧盟法定语种 (EN/DE/FR/IT/ES/NL)',
      metricCode: 'Code-128B 官方全码值校验位',
      metricTro: '高危 TRO / 平台违规词条',
      metricCloud: 'SKU / 欧代信息上传流量',
      e1Kicker: '引擎 01 · 欧盟 GPSR 矢量标签生成器',
      e1Title: '6 国语种合规标签与 ISO Code-128B 条码工作台',
      e1Desc: '勾选目标销售国语言组合与法定警示语品类，实时生成无损放大矢量 SVG 与热敏/A4 毫米级打印稿。',
      btnDownloadSvg: '下载单张 SVG',
      btnPrintSingle: '打印 / 导出矢量 PDF',
      labelParamsTitle: '标签参数与法定信息',
      btnResetSample: '重置标准示例',
      lblProductName: '产品名称 (Product Name)',
      lblSku: '条码 / SKU (Code-128B ASCII)',
      lblModel: '型号 (Model / Type)',
      lblBatch: '批次号 (Batch / Lot)',
      lblOrigin: '原产国 (Origin)',
      lblManufacturer: '制造商名称、邮政地址及电子邮箱 (Manufacturer)',
      lblEcRep: '欧盟责任人 / 欧代信息 (EU Responsible Person · EC REP)',
      lblCategory: '法定安全警示语品类 (6 大类官方多语种词库)',
      lblCustomWarning: '补充警示或规格备注（可选，留空自动使用多语种法定词库）',
      lblLangSelect: '打印语种组合 (EN / DE / FR / IT / ES / NL)',
      btnSelectAllLangs: '全选 6 语',
      lblSymbols: '标准 SVG 矢量合规符号开关',
      lblSymbolsHint: '按类目法定要求勾选',
      lblRecycleCode: '回收材质标代码',
      lblBarcodeScale: '条码模块密度提示',
      lblSizePreset: '标签物理尺寸 / 排版模板',
      previewTitle: '实时矢量印刷预览 (300/600 DPI 无损)',
      e2Kicker: '引擎 02 · CSV 批量多 SKU 导标流水线',
      e2Title: '一键解析表格，批量生成独立条码矢量标签',
      e2Desc: '支持下载标准 CSV 模板、拖入表格文件或直接粘贴多行 SKU。免费版预览前 2 张，激活 Pro 离线授权后解除数量限制并一键分页打印/导出。',
      btnCsvTpl: '下载 CSV 模板',
      btnLoadSampleCsv: '载入 5 款示例 SKU',
      btnPrintBatch: '批量打印 / 导出 PDF',
      batchUploadTitle: '上传 .csv 文件（UTF-8 / Excel 导出兼容）',
      dropTitle: '拖拽 CSV 文件到此处，或点击选择',
      dropSub: '支持字段: sku, product_name, model, batch, origin, category, manufacturer, ec_rep, warning',
      btnChooseFile: '选择本地 CSV',
      batchPasteTitle: '或直接粘贴 CSV 多行文本',
      btnParseCsv: '解析并生成预览',
      batchSyncHint: '批量标签自动继承上方选定的语言组合、合规图标与物理尺寸',
      btnUnlockPro: '输入 GPS1. 授权码解锁',
      e3Kicker: '引擎 03 · 跨境 Listing 风险离线扫描器',
      e3Title: '高危 TRO 商标词 & 平台医疗/绝对化违规词毫秒级体检',
      e3Desc: '粘贴 Amazon / TikTok Shop / 独立站英文 Title、Bullet Points 或 Description，离线比对 80+ 真实高频踩雷词库，分级高亮并提供地道合规英文替换词与整改清单。',
      btnLoadSampleListing: '载入高危示例文案',
      btnExportTroMd: '导出整改清单 (.md)',
      troInputTitle: '粘贴英文 Listing 文案（Title / Bullets / Description）',
      btnClear: '清空',
      btnScanNow: '立即扫描',
      troHighlightTitle: '命中片段分级高亮',
      troLegend: '红=TRO高危 · 琥珀=违规下架 · 蓝=夸大慎用',
      scoreUnit: '安全分',
      sevTro: '高危 TRO',
      sevViolation: '违规下架',
      sevCaution: '夸大慎用',
      e4Kicker: '定价与授权 · 透明一次性买断',
      e4Title: '按需选择：单张免费体验、人工快出救急、或离线 Pro 永久版',
      e4Desc: '无强制月费订阅。离线 ECDSA P-256 签名授权（GPS1.）一次激活，本地永久可用，断网也能正常打印发货标签。',
      tierFreeBadge: '零门槛体验',
      tierFreeName: '免费体验版',
      fFree1: '6 国语种单张 GPSR 矢量标签无限生成与 SVG 下载',
      fFree2: 'ISO/IEC 15417 标准可扫描 Code-128B 条码',
      fFree3: 'CSV 批量解析预览前 2 张标签',
      fFree4: '80+ 高危 TRO / 违规词离线扫描与整改导出',
      ctaFree: '继续免费使用',
      tierExpBadge: '上新救急 · 代出快车',
      tierExpName: '人工快出救急包',
      tierExpUnit: '/ 次（≤ 50 款 SKU）',
      fExp1: '提交 Excel / 表格，≤ 50 款 SKU 一站式排版交付',
      fExp2: '输出热敏单张 + A4 8-up 高清矢量 PDF',
      fExp3: '人工核对欧代地址、品类警示语与条码校验位',
      fExp4: '附赠 1 次核心 Listing 文案 TRO 风险体检报告',
      ctaExpress: '联系代出邮箱下单',
      tierProBadge: '卖家主力 · 永久买断',
      tierProName: '离线专业版 Pro',
      tierProAlt: '/ 出海 $29 · 永久买断',
      fPro1: '解锁 CSV 无限 SKU 批量渲染与独立条码生成',
      fPro2: '一键分页打印全量热敏标签或 A4 8-up 矢量 PDF',
      fPro3: '独立 GPS1. ECDSA P-256 离线签名激活，永不依赖云端',
      fPro4: '支持多店铺高频上新与单张 SKU 快速归档导出',
      ctaPro: '输入 GPS1. 授权码激活',
      railTitle: '合规收款通道说明（2026 标准）',
      railDesc: '国内支持面包多 / 微信商户；出海美元统一使用 Polar.sh / Creem / Paddle (MoR) 合规代扣税结汇。',
      footerDisclaimer: '本工具基于欧盟 GPSR (EU 2023/988) 与公开商标/平台规范提供离线辅助排版与词条自检，不构成正式法律意见。',
      linkPrivacy: '隐私政策',
      linkTerms: '服务条款',
      linkRefund: '退款政策',
      effectiveDateLbl: '生效日期：2026-12-25',
      modalTitle: '激活离线专业版授权 (GPS1.)',
      modalDesc: '采用浏览器原生 Web Crypto ECDSA P-256 公钥本地验签，无需联网。请输入购买时预留的邮箱及以 GPS1. 开头的授权码。',
      modalEmail: '授权绑定邮箱 (Email)',
      modalKey: '授权码 (GPS1.xxx.xxx)',
      btnDeactivate: '退出当前授权',
      btnCancel: '取消',
      btnVerifyActivate: '验签并激活',
    },
    en: {
      brandSub: 'SoloForge Labs · EU Compliance Engine',
      navLabel: '6-Lang Labels',
      navBatch: 'CSV Batch',
      navTro: 'TRO Scanner',
      navPricing: 'Pricing',
      statusFree: 'Free Tier',
      statusPro: 'Pro Active',
      heroEyebrow: 'Regulation (EU) 2023/988 · 100% Offline Local Processing',
      heroTitle: 'EU GPSR 6-Language Vector Labels & TRO Risk Scanner',
      heroLead: 'Pure mathematical ISO/IEC 15417 scannable Code-128B vector barcodes, standard CE/UKCA/WEEE/ISO marks, and thermal/A4 millimeter print layouts. Built-in 6-language regulatory lexicon and 80+ high-risk TRO trademark rules — zero data leaves your browser.',
      heroCtaLabel: 'Generate Vector Label',
      heroCtaBatch: 'Batch CSV Pipeline',
      heroCtaTro: 'Scan Listing for TRO',
      metricLangs: 'EU Official Languages (EN/DE/FR/IT/ES/NL)',
      metricCode: 'Code-128B Standard Checksum Table',
      metricTro: 'High-Risk TRO & Policy Rules',
      metricCloud: 'SKU / EU RP Data Uploaded',
      e1Kicker: 'Engine 01 · EU GPSR Vector Label Generator',
      e1Title: '6-Language Compliance Label & ISO Code-128B Studio',
      e1Desc: 'Select target EU languages and statutory warning category to render lossless vector SVG and thermal/A4 print sheets.',
      btnDownloadSvg: 'Download SVG',
      btnPrintSingle: 'Print / Vector PDF',
      labelParamsTitle: 'Label Parameters & Regulatory Info',
      btnResetSample: 'Reset Sample',
      lblProductName: 'Product Name',
      lblSku: 'Barcode / SKU (Code-128B ASCII)',
      lblModel: 'Model / Type',
      lblBatch: 'Batch / Lot',
      lblOrigin: 'Country of Origin',
      lblManufacturer: 'Manufacturer Name, Postal Address & Email',
      lblEcRep: 'EU Responsible Person (EC REP)',
      lblCategory: 'Statutory Safety Warning Category (6 Languages)',
      lblCustomWarning: 'Extra Note / Spec (optional)',
      lblLangSelect: 'Print Languages (EN / DE / FR / IT / ES / NL)',
      btnSelectAllLangs: 'Select All 6',
      lblSymbols: 'Standard Vector Compliance Symbols',
      lblSymbolsHint: 'Toggle per product directive',
      lblRecycleCode: 'Recycling Material Code',
      lblBarcodeScale: 'Barcode Density Mode',
      lblSizePreset: 'Physical Label Size / Sheet Layout',
      previewTitle: 'Live Vector Print Preview (300/600 DPI)',
      e2Kicker: 'Engine 02 · CSV Batch Multi-SKU Pipeline',
      e2Title: 'Parse CSV & Generate Independent Barcode Labels at Scale',
      e2Desc: 'Download the CSV template, drop a file, or paste rows. Free tier previews the first 2 labels; Pro unlocks unlimited SKUs and paginated PDF printing.',
      btnCsvTpl: 'CSV Template',
      btnLoadSampleCsv: 'Load 5 Sample SKUs',
      btnPrintBatch: 'Batch Print / PDF',
      batchUploadTitle: 'Upload .csv file (UTF-8 / Excel compatible)',
      dropTitle: 'Drop a CSV file here, or click to browse',
      dropSub: 'Columns: sku, product_name, model, batch, origin, category, manufacturer, ec_rep, warning',
      btnChooseFile: 'Choose CSV File',
      batchPasteTitle: 'Or paste multiline CSV directly',
      btnParseCsv: 'Parse & Preview',
      batchSyncHint: 'Batch cards inherit the languages, symbols, and physical size selected above',
      btnUnlockPro: 'Unlock with GPS1. Key',
      e3Kicker: 'Engine 03 · Offline Listing Risk Scanner',
      e3Title: 'High-Risk TRO Trademark & Policy Violation Scanner',
      e3Desc: 'Paste your Amazon, TikTok Shop, or store English Title, Bullets, or Description to highlight 80+ risky terms with compliant English alternatives and a Markdown checklist export.',
      btnLoadSampleListing: 'Load Risky Sample',
      btnExportTroMd: 'Export Checklist (.md)',
      troInputTitle: 'Paste English Listing Copy (Title / Bullets / Description)',
      btnClear: 'Clear',
      btnScanNow: 'Scan Now',
      troHighlightTitle: 'Highlighted Risk Spans',
      troLegend: 'Red=TRO High · Amber=Policy Violation · Blue=Caution',
      scoreUnit: 'Safety',
      sevTro: 'High TRO',
      sevViolation: 'Violation',
      sevCaution: 'Caution',
      e4Kicker: 'Pricing & Licensing · One-Time Purchase',
      e4Title: 'Free Single Label, Express Service, or Offline Pro Forever',
      e4Desc: 'No forced subscriptions. Offline ECDSA P-256 (GPS1.) license verification works permanently even without internet.',
      tierFreeBadge: 'Start Free',
      tierFreeName: 'Free Edition',
      fFree1: 'Unlimited single 6-language GPSR vector label & SVG downloads',
      fFree2: 'ISO/IEC 15417 scannable Code-128B barcodes',
      fFree3: 'CSV batch preview for the first 2 SKUs',
      fFree4: '80+ TRO / policy scanner with Markdown export',
      ctaFree: 'Use Free Now',
      tierExpBadge: 'Express Service',
      tierExpName: 'Done-For-You Pack',
      tierExpUnit: '/ batch (up to 50 SKUs)',
      fExp1: 'Submit Excel/CSV for up to 50 SKUs formatted for print',
      fExp2: 'Thermal single-up + A4 8-up vector PDF deliverables',
      fExp3: 'Manual check of EU RP info, warnings & barcode checksums',
      fExp4: 'Includes 1 core Listing TRO compliance check report',
      ctaExpress: 'Request via Email',
      tierProBadge: 'Best Value · Lifetime',
      tierProName: 'Offline Pro License',
      tierProAlt: '/ ¥99 CN · One-time',
      fPro1: 'Unlimited CSV batch SKU rendering & unique barcodes',
      fPro2: 'Paginated thermal & A4 8-up vector PDF batch printing',
      fPro3: 'Independent GPS1. ECDSA P-256 offline verification',
      fPro4: 'Ideal for multi-store launches & quick SKU archival',
      ctaPro: 'Activate GPS1. Key',
      railTitle: 'Compliant Payment Rails (2026)',
      railDesc: 'Global USD payments via Polar.sh / Creem / Paddle (MoR). Domestic CNY via Mianbaoduo / WeChat Merchant.',
      footerDisclaimer: 'Offline formatting and keyword screening based on Regulation (EU) 2023/988 and public trademark guidance; not legal advice.',
      linkPrivacy: 'Privacy Policy',
      linkTerms: 'Terms of Service',
      linkRefund: 'Refund Policy',
      effectiveDateLbl: 'Effective: 2026-12-25',
      modalTitle: 'Activate Offline Pro License (GPS1.)',
      modalDesc: 'Verified locally with native Web Crypto ECDSA P-256. Enter your purchase email and GPS1. license key.',
      modalEmail: 'Licensed Email',
      modalKey: 'License Key (GPS1.xxx.xxx)',
      btnDeactivate: 'Remove License',
      btnCancel: 'Cancel',
      btnVerifyActivate: 'Verify & Activate',
    },
  };

  // =========================================================================
  // 7. Sample Datasets
  // =========================================================================
  const SAMPLE_SINGLE = {
    productName: 'Magnetic Silicone Cable Organizer (4-Pack)',
    sku: 'SF-EU-2026-001',
    model: 'CBO-M4-BLK',
    batch: 'LOT-2026W52',
    origin: 'Made in China',
    manufacturer: 'Shenzhen Apex Smart Co., Ltd. | Bldg B, Nanshan Tech Park, Shenzhen 518057, CN | support@apexsmart.example',
    ecRep: 'EuroTrust Compliance GmbH | Friedrichstrasse 123, 10117 Berlin, DE | eurep@eurotrust-example.eu',
    category: 'general',
    customWarning: '',
  };

  const SAMPLE_CSV = [
    'sku,product_name,model,batch,origin,category,manufacturer,ec_rep,warning',
    'SF-EU-1001,"Silicone Cable Organizer 4-Pack",CBO-M4,LOT-2652A,"Made in China",general,"Shenzhen Apex Smart Co., Ltd., Shenzhen 518057, CN","EuroTrust GmbH, Friedrichstrasse 123, 10117 Berlin, DE",""',
    'SF-EU-1002,"Wooden Stacking Rings Toy Set",TOY-R08,LOT-2652B,"Made in China",toy,"Ningbo Bright Kids Co., Ltd., Ningbo 315000, CN","EuroTrust GmbH, Friedrichstrasse 123, 10117 Berlin, DE",""',
    'SF-EU-1003,"LDPE Garment Protective Polybags",BAG-LD40,LOT-2652C,"Made in China",polybag,"Dongguan EcoPack Ltd., Dongguan 523000, CN","EuroTrust GmbH, Friedrichstrasse 123, 10117 Berlin, DE",""',
    'SF-EU-1004,"USB-C Rechargeable LED Desk Lamp",LAMP-L12,LOT-2652D,"Made in China",electronics,"Zhongshan LightTech Co., Ltd., Zhongshan 528400, CN","EuroTrust GmbH, Friedrichstrasse 123, 10117 Berlin, DE","Input: 5V DC 2A | Li-ion 2000mAh"',
    'SF-EU-1005,"Organic Cotton Knit Baby Blanket",TEX-B30,LOT-2652E,"Made in China",textile,"Hangzhou SoftWeave Mill, Hangzhou 310000, CN","EuroTrust GmbH, Friedrichstrasse 123, 10117 Berlin, DE","100% Cotton"',
  ].join('\n');

  const SAMPLE_LISTING = `Title: Best Seller! Heavy Duty Velcro Phone Grip & Popsocket Mount - FDA Approved, 100% Antibacterial Silicone, Fits Stanley & Yeti Cups

Bullet Points:
• #1 Rated MagSafe-ready adhesive grip with Lifetime Warranty and Money Back Guarantee!
• Eco-friendly biodegradable packaging, zero carbon shipping, and Free Shipping today!
• Includes bonus Ziploc pouch and Post-it reminder pads; safer than Band-Aid or Q-Tip plastic holders.
• CE Approved & Medical Grade finish that kills 99.9% of germs and delivers Instant Results!

Description:
Unlike cheap Styrofoam or Tupperware knockoffs, our miracle unbreakable organizer is clinically proven for everyday travel. Comes with Bubble Wrap protection and Sharpie-compatible waterproof label tags. Great alternative to Crock-Pot kitchen hooks or Velcro straps.`;

  // =========================================================================
  // 8. State
  // =========================================================================
  const state = {
    theme: localStorage.getItem(STORAGE_KEYS.theme) || 'dark',
    lang: localStorage.getItem(STORAGE_KEYS.lang) || 'zh',
    sizeId: '70x50',
    langs: ['en', 'de', 'fr', 'it', 'es', 'nl'],
    symbols: {
      ce: true,
      ukca: false,
      weee: true,
      recycle: true,
      isoWarn: true,
      age03: false,
      ecRepBox: true,
    },
    recycleCode: 'PAP 21',
    barcodeMode: 'compact',
    batchItems: [],
    troFilter: 'all',
    lastTroReport: null,
    license: null, // { valid: true, email, key, payload }
  };

  // =========================================================================
  // 9. Utilities
  // =========================================================================
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeXml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function isProActive() {
    return Boolean(state.license && state.license.valid);
  }

  // =========================================================================
  // 10. Offline Web Crypto ECDSA P-256 License Verification (GPS1.)
  // =========================================================================
  const textEncoder = new TextEncoder();
  const textDecoder = new TextDecoder('utf-8', { fatal: true });

  function base64urlToBytes(str) {
    if (typeof str !== 'string' || !str || !/^[A-Za-z0-9_-]+$/.test(str)) {
      throw new Error('INVALID_BASE64URL');
    }
    const mod = str.length % 4;
    if (mod === 1) throw new Error('INVALID_BASE64URL_LENGTH');
    const padded = str.replace(/-/g, '+').replace(/_/g, '/') + (mod ? '='.repeat(4 - mod) : '');
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function bytesToHex(bytes) {
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function sha256Prefix8(email) {
    const normalized = String(email || '').trim().toLowerCase();
    const digest = new Uint8Array(
      await globalThis.crypto.subtle.digest('SHA-256', textEncoder.encode(normalized))
    );
    return bytesToHex(digest).slice(0, 8);
  }

  async function verifyGpsrLicense(token, email) {
    if (!globalThis.crypto || !globalThis.crypto.subtle) {
      return { valid: false, reason: 'Web Crypto API unavailable in this browser context.' };
    }
    if (!CONFIG.publicKeyJwk || 'd' in CONFIG.publicKeyJwk) {
      return { valid: false, reason: 'Public verification key configuration error.' };
    }
    const trimmed = String(token || '').trim();
    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      return { valid: false, reason: state.lang === 'zh' ? '请输入有效的授权邮箱。' : 'Please enter a valid email address.' };
    }
    const parts = trimmed.split('.');
    if (parts.length !== 3 || parts[0] !== 'GPS1') {
      return { valid: false, reason: state.lang === 'zh' ? '授权码格式错误：必须为 GPS1.xxx.xxx。' : 'Invalid license format: must start with GPS1.' };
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

    let publicKey;
    try {
      publicKey = await globalThis.crypto.subtle.importKey(
        'jwk',
        {
          kty: CONFIG.publicKeyJwk.kty,
          crv: CONFIG.publicKeyJwk.crv,
          x: CONFIG.publicKeyJwk.x,
          y: CONFIG.publicKeyJwk.y,
        },
        { name: 'ECDSA', namedCurve: 'P-256' },
        false,
        ['verify']
      );
    } catch {
      return { valid: false, reason: 'PUBLIC_KEY_IMPORT_FAILED' };
    }

    const signingInput = textEncoder.encode(`GPS1.${parts[1]}`);
    const cryptoOk = await globalThis.crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      publicKey,
      sigBytes,
      signingInput
    );
    if (!cryptoOk) {
      return { valid: false, reason: state.lang === 'zh' ? 'ECDSA 签名验签失败，授权码已被篡改或无效。' : 'Signature verification failed.' };
    }

    let payload;
    try {
      payload = JSON.parse(textDecoder.decode(payloadBytes));
    } catch {
      return { valid: false, reason: 'INVALID_PAYLOAD_JSON' };
    }

    if (payload.v !== 1 || payload.p !== CONFIG.productId) {
      return { valid: false, reason: state.lang === 'zh' ? '产品标识不匹配，禁止跨产品混用授权码。' : 'Product ID mismatch.' };
    }
    if (payload.t !== 'pro' && payload.t !== 'team') {
      return { valid: false, reason: 'INVALID_TIER' };
    }
    const emailHash = await sha256Prefix8(normalizedEmail);
    if (payload.h !== emailHash) {
      return { valid: false, reason: state.lang === 'zh' ? '绑定邮箱与授权码哈希不匹配。' : 'Email does not match this license key.' };
    }

    return { valid: true, payload, email: normalizedEmail, key: trimmed };
  }

  function updateLicenseUi() {
    const pill = document.getElementById('licenseStatusBtn');
    const txt = document.getElementById('licenseStatusText');
    const deact = document.getElementById('deactivateLicenseBtn');
    if (isProActive()) {
      pill.classList.add('is-pro');
      txt.textContent = state.lang === 'zh'
        ? `Pro · ${state.license.payload.t.toUpperCase()}`
        : `Pro · ${state.license.payload.t.toUpperCase()}`;
      if (deact) deact.style.display = 'inline-flex';
    } else {
      pill.classList.remove('is-pro');
      txt.textContent = I18N[state.lang].statusFree;
      if (deact) deact.style.display = 'none';
    }
    renderBatchGrid();
  }

  async function restoreSavedLicense() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.license);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved && saved.key && saved.email) {
        const res = await verifyGpsrLicense(saved.key, saved.email);
        if (res.valid) {
          state.license = res;
        } else {
          localStorage.removeItem(STORAGE_KEYS.license);
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEYS.license);
    }
    updateLicenseUi();
  }

  // =========================================================================
  // 11. RFC 4180 Quote-Aware CSV Parser
  // =========================================================================
  function parseCsv(rawText) {
    const text = String(rawText || '').replace(/^\uFEFF/, '');
    const rows = [];
    let row = [];
    let cell = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i += 1;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell.trim());
        cell = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = '';
        i += 1;
      } else if (ch === '\n' || ch === '\r') {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
    if (cell.length > 0 || row.length > 0) {
      row.push(cell.trim());
      rows.push(row);
    }

    const nonEmpty = rows.filter((r) => r.some((v) => v.length > 0));
    if (nonEmpty.length === 0) return [];

    const header = nonEmpty[0].map((h) => h.toLowerCase().replace(/[^a-z0-9_]/g, ''));
    const hasHeader = header.includes('sku') || header.includes('product_name') || header.includes('productname');

    const startIdx = hasHeader ? 1 : 0;
    const colIndex = (names, fallback) => {
      for (const n of names) {
        const idx = header.indexOf(n);
        if (idx !== -1) return idx;
      }
      return fallback;
    };

    const iSku = hasHeader ? colIndex(['sku', 'barcode', 'code'], 0) : 0;
    const iName = hasHeader ? colIndex(['product_name', 'productname', 'name', 'title'], 1) : 1;
    const iModel = hasHeader ? colIndex(['model', 'type'], 2) : 2;
    const iBatch = hasHeader ? colIndex(['batch', 'lot'], 3) : 3;
    const iOrigin = hasHeader ? colIndex(['origin', 'country'], 4) : 4;
    const iCat = hasHeader ? colIndex(['category', 'warning_category'], 5) : 5;
    const iMfg = hasHeader ? colIndex(['manufacturer', 'mfg'], 6) : 6;
    const iRep = hasHeader ? colIndex(['ec_rep', 'ecrep', 'eu_rep', 'responsible_person'], 7) : 7;
    const iWarn = hasHeader ? colIndex(['warning', 'note', 'custom_warning'], 8) : 8;

    const defaults = getSingleFormData();
    const items = [];
    for (let i = startIdx; i < nonEmpty.length; i += 1) {
      const r = nonEmpty[i];
      const catKey = (r[iCat] || defaults.category || 'general').toLowerCase();
      items.push({
        sku: r[iSku] || `SKU-${String(i).padStart(4, '0')}`,
        productName: r[iName] || defaults.productName,
        model: r[iModel] || defaults.model,
        batch: r[iBatch] || defaults.batch,
        origin: r[iOrigin] || defaults.origin,
        category: SAFETY_WARNINGS[catKey] ? catKey : 'general',
        manufacturer: r[iMfg] || defaults.manufacturer,
        ecRep: r[iRep] || defaults.ecRep,
        customWarning: r[iWarn] || '',
      });
    }
    return items;
  }

  // =========================================================================
  // 12. Engine 1 & 2 Rendering + Printing
  // =========================================================================
  function getSingleFormData() {
    return {
      productName: document.getElementById('fProductName').value.trim(),
      sku: document.getElementById('fSku').value.trim(),
      model: document.getElementById('fModel').value.trim(),
      batch: document.getElementById('fBatch').value.trim(),
      origin: document.getElementById('fOrigin').value.trim(),
      manufacturer: document.getElementById('fManufacturer').value.trim(),
      ecRep: document.getElementById('fEcRep').value.trim(),
      category: document.getElementById('fCategory').value,
      customWarning: document.getElementById('fCustomWarning').value.trim(),
    };
  }

  function getRenderOptions() {
    return {
      sizeId: state.sizeId,
      langs: state.langs.length ? state.langs : ['en'],
      symbols: state.symbols,
      recycleCode: state.recycleCode,
      barcodeMode: state.barcodeMode,
    };
  }

  function renderSinglePreview() {
    const item = getSingleFormData();
    const opts = getRenderOptions();
    const { svg, encoded, preset } = renderLabelSvg(item, opts);

    document.getElementById('singleLabelPreview').innerHTML = svg;
    document.getElementById('checksumBadge').textContent = `mod 103: ${encoded.checkDigit}`;
    document.getElementById('specSize').textContent = preset.isA4 ? 'A4 8-up (96×68mm)' : `${preset.wMm} × ${preset.hMm} mm`;
    document.getElementById('activeSizeHint').textContent = preset.isA4 ? 'A4 210×297mm (8-up)' : `${preset.wMm} × ${preset.hMm} mm`;
    document.getElementById('specModules').textContent = `${encoded.totalModules} modules`;
    document.getElementById('specLangCount').textContent = `${opts.langs.length} ${state.lang === 'zh' ? '语' : 'langs'}`;
    document.getElementById('batchSizeBadge').textContent = `${state.lang === 'zh' ? '当前排版' : 'Layout'}: ${preset.label}`;

    const warnEl = document.getElementById('specBarcodeWarn');
    if (encoded.hadUnsupported) {
      warnEl.style.display = 'inline-flex';
      warnEl.className = 'spec-badge warn';
      warnEl.textContent = state.lang === 'zh' ? '已过滤非 ASCII 字符' : 'Non-ASCII stripped';
    } else {
      warnEl.style.display = 'none';
    }
  }

  function renderBatchGrid() {
    const grid = document.getElementById('batchPreviewGrid');
    const lockBanner = document.getElementById('batchLockBanner');
    const total = state.batchItems.length;
    const limit = isProActive() ? total : Math.min(total, CONFIG.freeBatchPreviewLimit || 2);
    const opts = getRenderOptions();

    document.getElementById('batchTotalBadge').textContent = `${total} SKUs`;
    document.getElementById('batchShownBadge').textContent = state.lang === 'zh' ? `预览 ${limit} 张` : `Showing ${limit}`;

    if (total === 0) {
      grid.innerHTML = `<div class="alert-box" style="grid-column:1/-1">${state.lang === 'zh' ? '暂无解析记录，请上传 CSV 或点击“解析并生成预览”。' : 'No SKUs parsed yet. Upload a CSV or click Parse & Preview.'}</div>`;
      lockBanner.style.display = 'none';
      return;
    }

    let html = '';
    for (let i = 0; i < limit; i += 1) {
      const item = state.batchItems[i];
      const { svg, encoded } = renderLabelSvg(item, opts);
      html += `
        <article class="batch-card">
          <div class="batch-card-head">
            <strong class="mono">${escapeHtml(encoded.text)}</strong>
            <span class="spec-badge ok tabular">#${i + 1} · chk ${encoded.checkDigit}</span>
          </div>
          <div class="batch-card-body">${svg}</div>
          <div class="batch-card-foot">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-secondary)">${escapeHtml(item.productName)}</span>
            <button type="button" class="btn btn-sm" data-batch-dl="${i}">SVG</button>
          </div>
        </article>`;
    }
    grid.innerHTML = html;

    if (!isProActive() && total > limit) {
      const remaining = total - limit;
      lockBanner.style.display = 'flex';
      document.getElementById('batchLockTitle').textContent = state.lang === 'zh'
        ? `免费版仅预览前 ${limit} 张（还有 ${remaining} 张已锁定）`
        : `Free tier shows first ${limit} labels (${remaining} more locked)`;
      document.getElementById('batchLockSub').textContent = state.lang === 'zh'
        ? '输入 GPS1. 离线 Pro 授权码立即解锁全部 SKU 批量渲染、分页 PDF 打印与逐张归档导出。'
        : 'Enter your GPS1. offline Pro license key to unlock all SKUs, paginated PDF printing, and SVG exports.';
    } else {
      lockBanner.style.display = 'none';
    }
  }

  function printLabels(items) {
    if (!items || items.length === 0) return;
    const opts = getRenderOptions();
    const preset = SIZE_PRESETS[opts.sizeId] || SIZE_PRESETS['70x50'];
    const printSheet = document.getElementById('printSheet');

    // Inject dynamic @page rule matching exact physical mm size
    let pageStyle = document.getElementById('dynamicPrintPageStyle');
    if (!pageStyle) {
      pageStyle = document.createElement('style');
      pageStyle.id = 'dynamicPrintPageStyle';
      document.head.appendChild(pageStyle);
    }

    if (preset.isA4) {
      pageStyle.textContent = '@media print { @page { size: 210mm 297mm; margin: 0; } }';
      let html = '';
      for (let i = 0; i < items.length; i += 8) {
        const chunk = items.slice(i, i + 8);
        html += '<div class="print-a4-page">';
        for (let j = 0; j < chunk.length; j += 1) {
          const { svg } = renderLabelSvg(chunk[j], opts);
          html += `<div class="print-a4-cell">${svg}</div>`;
        }
        html += '</div>';
      }
      printSheet.innerHTML = html;
    } else {
      pageStyle.textContent = `@media print { @page { size: ${preset.wMm}mm ${preset.hMm}mm; margin: 0; } }`;
      let html = '';
      for (let i = 0; i < items.length; i += 1) {
        const { svg } = renderLabelSvg(items[i], opts);
        html += `<div class="print-label-page" style="width:${preset.wMm}mm;height:${preset.hMm}mm">${svg}</div>`;
      }
      printSheet.innerHTML = html;
    }

    window.print();
  }

  // =========================================================================
  // 13. Engine 3: TRO & Policy Violation Scanner Logic
  // =========================================================================
  const COMPILED_RULES = TRO_LEXICON.map((entry) => {
    const escaped = escapeRegExp(entry.term);
    const startsWord = /[A-Za-z0-9]/.test(entry.term[0]);
    const endsWord = /[A-Za-z0-9]/.test(entry.term[entry.term.length - 1]);
    const left = startsWord ? '\\b' : '';
    const right = endsWord ? '\\b' : '';
    return {
      ...entry,
      regex: new RegExp(`${left}${escaped}${right}`, 'gi'),
    };
  }).sort((a, b) => b.term.length - a.term.length);

  function scanListingText(text) {
    const src = String(text || '');
    const rawMatches = [];

    for (let i = 0; i < COMPILED_RULES.length; i += 1) {
      const rule = COMPILED_RULES[i];
      rule.regex.lastIndex = 0;
      let m;
      while ((m = rule.regex.exec(src)) !== null) {
        rawMatches.push({
          start: m.index,
          end: m.index + m[0].length,
          text: m[0],
          rule,
        });
        if (m[0].length === 0) break;
      }
    }

    // Deduplicate overlapping spans (prefer longer term, then higher severity)
    const sevRank = { tro: 3, violation: 2, caution: 1 };
    rawMatches.sort((a, b) => {
      if (a.start !== b.start) return a.start - b.start;
      const lenDiff = (b.end - b.start) - (a.end - a.start);
      if (lenDiff !== 0) return lenDiff;
      return sevRank[b.rule.severity] - sevRank[a.rule.severity];
    });

    const spans = [];
    let lastEnd = -1;
    for (let i = 0; i < rawMatches.length; i += 1) {
      const cur = rawMatches[i];
      if (cur.start >= lastEnd) {
        spans.push(cur);
        lastEnd = cur.end;
      }
    }

    // Aggregate unique rule findings
    const byTerm = new Map();
    for (const s of spans) {
      const existing = byTerm.get(s.rule.term);
      if (existing) {
        existing.count += 1;
      } else {
        byTerm.set(s.rule.term, { ...s.rule, count: 1 });
      }
    }

    const findings = Array.from(byTerm.values()).sort((a, b) => sevRank[b.severity] - sevRank[a.severity]);
    const counts = { tro: 0, violation: 0, caution: 0 };
    for (const f of findings) {
      counts[f.severity] += 1;
    }

    // Weighted Safety Score (0..100)
    const penalty = counts.tro * 14 + counts.violation * 9 + counts.caution * 4;
    const score = Math.max(0, 100 - penalty);

    return { text: src, spans, findings, counts, score };
  }

  function renderTroResults() {
    const input = document.getElementById('troInput').value;
    document.getElementById('troCharCount').textContent = `${input.length} chars · ${state.lang === 'zh' ? '离线毫秒级匹配' : 'Offline scan'}`;
    const report = scanListingText(input);
    state.lastTroReport = report;

    // Highlighted preview (XSS-safe HTML escaping)
    const hlEl = document.getElementById('troHighlighted');
    if (!input.trim()) {
      hlEl.innerHTML = `<span style="color:var(--text-muted)">${state.lang === 'zh' ? '请在上方粘贴英文文案以查看分级高亮结果。' : 'Paste English listing copy above to see highlighted risk spans.'}</span>`;
    } else {
      let html = '';
      let cursor = 0;
      for (let i = 0; i < report.spans.length; i += 1) {
        const s = report.spans[i];
        html += escapeHtml(input.slice(cursor, s.start));
        html += `<mark class="hl-${s.rule.severity}" title="${escapeHtml(s.rule.category + ' → ' + s.rule.replacement)}">${escapeHtml(s.text)}</mark>`;
        cursor = s.end;
      }
      html += escapeHtml(input.slice(cursor));
      hlEl.innerHTML = html;
    }

    // Score ring
    const ring = document.getElementById('scoreRingCircle');
    const circumference = 2 * Math.PI * 35;
    ring.setAttribute('stroke-dashoffset', (circumference * (1 - report.score / 100)).toFixed(2));
    const scoreColor = report.score >= 85 ? '#10b981' : report.score >= 60 ? '#f59e0b' : '#ef4444';
    ring.setAttribute('stroke', scoreColor);
    const valEl = document.getElementById('troScoreValue');
    valEl.textContent = String(report.score);
    valEl.style.color = scoreColor;

    document.getElementById('statTro').textContent = String(report.counts.tro);
    document.getElementById('statViolation').textContent = String(report.counts.violation);
    document.getElementById('statCaution').textContent = String(report.counts.caution);

    // Findings list
    const listEl = document.getElementById('troFindingsList');
    const filtered = state.troFilter === 'all'
      ? report.findings
      : report.findings.filter((f) => f.severity === state.troFilter);

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="alert-box ok">${state.lang === 'zh' ? '当前筛选下未检测到风险词条。' : 'No risky terms detected in this filter.'}</div>`;
      return;
    }

    const sevLabel = (sev) => {
      if (sev === 'tro') return { text: I18N[state.lang].sevTro, cls: 'danger' };
      if (sev === 'violation') return { text: I18N[state.lang].sevViolation, cls: 'warn' };
      return { text: I18N[state.lang].sevCaution, cls: '' };
    };

    listEl.innerHTML = filtered.map((f) => {
      const badge = sevLabel(f.severity);
      const reason = state.lang === 'zh' ? f.reason : f.reasonEn;
      return `
        <div class="finding-card sev-${f.severity}">
          <div class="finding-top">
            <span class="finding-term mono">${escapeHtml(f.term)}</span>
            <span style="display:flex;gap:6px;align-items:center">
              <span class="spec-badge ${badge.cls}">${escapeHtml(badge.text)}</span>
              <span class="spec-badge tabular">×${f.count}</span>
            </span>
          </div>
          <p class="finding-reason">${escapeHtml(reason)}</p>
          <div class="finding-fix"><strong>${state.lang === 'zh' ? '推荐替换：' : 'Use instead:'}</strong> <span class="mono">${escapeHtml(f.replacement)}</span></div>
        </div>`;
    }).join('');
  }

  function exportTroMarkdown() {
    const r = state.lastTroReport || scanListingText(document.getElementById('troInput').value);
    const lines = [
      '# ComplianceMark GPSR Studio — Listing TRO & Policy Remediation Checklist',
      '',
      `- Generated: ${new Date().toISOString().slice(0, 10)}`,
      `- Safety Score: **${r.score} / 100**`,
      `- Findings: High-Risk TRO = ${r.counts.tro} | Policy Violations = ${r.counts.violation} | Caution = ${r.counts.caution}`,
      '',
      '| Status | Severity | Matched Term | Hits | Compliant English Replacement | Risk Note |',
      '| :---: | :--- | :--- | :---: | :--- | :--- |',
    ];
    for (const f of r.findings) {
      const note = (state.lang === 'zh' ? f.reason : f.reasonEn).replace(/\|/g, '/');
      lines.push(`| [ ] | ${f.severity.toUpperCase()} | \`${f.term}\` | ${f.count} | \`${f.replacement}\` | ${note} |`);
    }
    if (r.findings.length === 0) {
      lines.push('| [x] | PASS | — | 0 | — | No flagged terms detected in the scanned copy. |');
    }
    lines.push('', '---', 'Generated offline by **ComplianceMark GPSR Studio** (SoloForge Labs · support@soloforgelabs.com).');
    downloadFile('listing-tro-remediation-checklist.md', lines.join('\n'), 'text/markdown;charset=utf-8');
    showToast(state.lang === 'zh' ? '已导出整改清单 .md' : 'Exported remediation checklist .md');
  }

  // =========================================================================
  // 14. Theme & Language Switching
  // =========================================================================
  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);
    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    if (sun && moon) {
      sun.style.display = state.theme === 'dark' ? 'block' : 'none';
      moon.style.display = state.theme === 'light' ? 'block' : 'none';
    }
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    localStorage.setItem(STORAGE_KEYS.lang, state.lang);
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    const dict = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.getElementById('langToggleBtn').textContent = state.lang === 'zh' ? 'EN' : '中文';
    document.getElementById('filterAllBtn').textContent = state.lang === 'zh' ? '全部命中' : 'All';
    document.getElementById('troDictCountBadge').textContent = state.lang === 'zh'
      ? `词库: ${TRO_LEXICON.length} 条`
      : `Rules: ${TRO_LEXICON.length}`;
    updateLicenseUi();
    renderSinglePreview();
    renderTroResults();
  }

  // =========================================================================
  // 15. Event Wiring & Initialization
  // =========================================================================
  function openLicenseModal() {
    const modal = document.getElementById('licenseModal');
    const fb = document.getElementById('licenseFeedback');
    fb.style.display = 'none';
    if (isProActive()) {
      document.getElementById('licEmailInput').value = state.license.email;
      document.getElementById('licKeyInput').value = state.license.key;
      fb.style.display = 'block';
      fb.className = 'alert-box ok';
      fb.textContent = state.lang === 'zh'
        ? `当前已激活：${state.license.payload.t.toUpperCase()}（订单 ${state.license.payload.o} · 渠道 ${state.license.payload.c} · 签发 ${state.license.payload.iat}）`
        : `Active: ${state.license.payload.t.toUpperCase()} (Order ${state.license.payload.o}, Channel ${state.license.payload.c}, Issued ${state.license.payload.iat})`;
    }
    modal.classList.add('open');
  }

  function closeLicenseModal() {
    document.getElementById('licenseModal').classList.remove('open');
  }

  function bindEvents() {
    // Theme & Lang
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
    document.getElementById('langToggleBtn').addEventListener('click', () => {
      applyLanguage(state.lang === 'zh' ? 'en' : 'zh');
    });

    // Single label inputs
    ['fProductName', 'fSku', 'fModel', 'fBatch', 'fOrigin', 'fManufacturer', 'fEcRep', 'fCategory', 'fCustomWarning']
      .forEach((id) => {
        document.getElementById(id).addEventListener('input', renderSinglePreview);
        document.getElementById(id).addEventListener('change', renderSinglePreview);
      });

    // Auto-suggest toy warning symbol when selecting toy category
    document.getElementById('fCategory').addEventListener('change', (e) => {
      if (e.target.value === 'toy') {
        state.symbols.age03 = true;
        const cb = document.querySelector('#symbolCheckGroup input[value="age03"]');
        if (cb) {
          cb.checked = true;
          cb.closest('.chip-check').classList.add('is-active');
        }
        renderSinglePreview();
      }
    });

    document.getElementById('fRecycleCode').addEventListener('change', (e) => {
      state.recycleCode = e.target.value;
      renderSinglePreview();
      renderBatchGrid();
    });
    document.getElementById('fBarcodeMode').addEventListener('change', (e) => {
      state.barcodeMode = e.target.value;
      renderSinglePreview();
      renderBatchGrid();
    });

    // Languages
    document.querySelectorAll('#langCheckGroup input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        cb.closest('.chip-check').classList.toggle('is-active', cb.checked);
        const selected = Array.from(document.querySelectorAll('#langCheckGroup input:checked')).map((el) => el.value);
        if (selected.length === 0) {
          cb.checked = true;
          cb.closest('.chip-check').classList.add('is-active');
          showToast(state.lang === 'zh' ? '至少保留 1 种欧盟语言' : 'Keep at least 1 language selected');
          return;
        }
        state.langs = LANG_ORDER.filter((l) => selected.includes(l));
        renderSinglePreview();
        renderBatchGrid();
      });
    });

    document.getElementById('toggleAllLangsBtn').addEventListener('click', () => {
      state.langs = [...LANG_ORDER];
      document.querySelectorAll('#langCheckGroup input[type="checkbox"]').forEach((cb) => {
        cb.checked = true;
        cb.closest('.chip-check').classList.add('is-active');
      });
      renderSinglePreview();
      renderBatchGrid();
    });

    // Symbols
    document.querySelectorAll('#symbolCheckGroup input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.symbols[cb.value] = cb.checked;
        cb.closest('.chip-check').classList.toggle('is-active', cb.checked);
        renderSinglePreview();
        renderBatchGrid();
      });
    });

    // Size presets
    document.querySelectorAll('#sizePresetRow .preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sizePresetRow .preset-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.sizeId = btn.getAttribute('data-size');
        renderSinglePreview();
        renderBatchGrid();
      });
    });

    // Reset sample label
    document.getElementById('resetSampleLabelBtn').addEventListener('click', () => {
      document.getElementById('fProductName').value = SAMPLE_SINGLE.productName;
      document.getElementById('fSku').value = SAMPLE_SINGLE.sku;
      document.getElementById('fModel').value = SAMPLE_SINGLE.model;
      document.getElementById('fBatch').value = SAMPLE_SINGLE.batch;
      document.getElementById('fOrigin').value = SAMPLE_SINGLE.origin;
      document.getElementById('fManufacturer').value = SAMPLE_SINGLE.manufacturer;
      document.getElementById('fEcRep').value = SAMPLE_SINGLE.ecRep;
      document.getElementById('fCategory').value = SAMPLE_SINGLE.category;
      document.getElementById('fCustomWarning').value = SAMPLE_SINGLE.customWarning;
      renderSinglePreview();
      showToast(state.lang === 'zh' ? '已重置为标准示例' : 'Reset to standard sample');
    });

    // Single download & print
    document.getElementById('downloadSingleSvgBtn').addEventListener('click', () => {
      const item = getSingleFormData();
      const { svg, encoded } = renderLabelSvg(item, getRenderOptions());
      const safeName = encoded.text.replace(/[^A-Za-z0-9_-]/g, '_');
      downloadFile(`gpsr-label-${safeName}-${state.sizeId}.svg`, svg, 'image/svg+xml;charset=utf-8');
      showToast(state.lang === 'zh' ? '已下载高清矢量 SVG' : 'Downloaded vector SVG');
    });

    document.getElementById('printSingleBtn').addEventListener('click', () => {
      printLabels([getSingleFormData()]);
    });

    // Batch CSV controls
    document.getElementById('downloadCsvTplBtn').addEventListener('click', () => {
      downloadFile('gpsr-batch-template.csv', '\uFEFF' + SAMPLE_CSV, 'text/csv;charset=utf-8');
      showToast(state.lang === 'zh' ? '已下载标准 CSV 模板' : 'Downloaded CSV template');
    });

    document.getElementById('loadSampleCsvBtn').addEventListener('click', () => {
      document.getElementById('csvTextarea').value = SAMPLE_CSV;
      state.batchItems = parseCsv(SAMPLE_CSV);
      renderBatchGrid();
      showToast(state.lang === 'zh' ? `已载入 ${state.batchItems.length} 款示例 SKU` : `Loaded ${state.batchItems.length} sample SKUs`);
    });

    document.getElementById('parseCsvBtn').addEventListener('click', () => {
      state.batchItems = parseCsv(document.getElementById('csvTextarea').value);
      renderBatchGrid();
      showToast(state.lang === 'zh' ? `解析完成：共 ${state.batchItems.length} 款 SKU` : `Parsed ${state.batchItems.length} SKUs`);
    });

    const csvInput = document.getElementById('csvFileInput');
    document.getElementById('chooseCsvBtn').addEventListener('click', () => csvInput.click());
    const loadFile = (file) => {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        document.getElementById('csvTextarea').value = text;
        state.batchItems = parseCsv(text);
        renderBatchGrid();
        showToast(state.lang === 'zh' ? `已导入 ${state.batchItems.length} 款 SKU` : `Imported ${state.batchItems.length} SKUs`);
      };
      reader.readAsText(file, 'utf-8');
    };
    csvInput.addEventListener('change', (e) => loadFile(e.target.files[0]));

    const dropzone = document.getElementById('csvDropzone');
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        loadFile(e.dataTransfer.files[0]);
      }
    });

    document.getElementById('batchPreviewGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-batch-dl]');
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-batch-dl'));
      const item = state.batchItems[idx];
      if (!item) return;
      const { svg, encoded } = renderLabelSvg(item, getRenderOptions());
      const safeName = encoded.text.replace(/[^A-Za-z0-9_-]/g, '_');
      downloadFile(`gpsr-batch-${idx + 1}-${safeName}.svg`, svg, 'image/svg+xml;charset=utf-8');
    });

    document.getElementById('printBatchBtn').addEventListener('click', () => {
      if (state.batchItems.length === 0) {
        showToast(state.lang === 'zh' ? '请先解析 CSV 数据' : 'Parse a CSV first');
        return;
      }
      const itemsToPrint = isProActive()
        ? state.batchItems
        : state.batchItems.slice(0, CONFIG.freeBatchPreviewLimit || 2);
      if (!isProActive() && state.batchItems.length > itemsToPrint.length) {
        showToast(state.lang === 'zh' ? '免费版打印前 2 张，激活 Pro 解锁全部' : 'Free tier prints first 2; activate Pro for all');
      }
      printLabels(itemsToPrint);
    });

    // TRO Scanner controls
    document.getElementById('troInput').addEventListener('input', renderTroResults);
    document.getElementById('runTroScanBtn').addEventListener('click', renderTroResults);
    document.getElementById('clearTroBtn').addEventListener('click', () => {
      document.getElementById('troInput').value = '';
      renderTroResults();
    });
    document.getElementById('loadSampleListingBtn').addEventListener('click', () => {
      document.getElementById('troInput').value = SAMPLE_LISTING;
      renderTroResults();
    });
    document.getElementById('exportTroMdBtn').addEventListener('click', exportTroMarkdown);

    document.querySelectorAll('[data-tro-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-tro-filter]').forEach((b) => b.classList.remove('btn-primary'));
        btn.classList.add('btn-primary');
        state.troFilter = btn.getAttribute('data-tro-filter');
        renderTroResults();
      });
    });

    // License Modal
    document.querySelectorAll('[data-action="open-license"]').forEach((el) => {
      el.addEventListener('click', openLicenseModal);
    });
    document.getElementById('closeModalBtn').addEventListener('click', closeLicenseModal);
    document.getElementById('cancelModalBtn').addEventListener('click', closeLicenseModal);
    document.getElementById('licenseModal').addEventListener('click', (e) => {
      if (e.target.id === 'licenseModal') closeLicenseModal();
    });

    document.getElementById('verifyLicenseBtn').addEventListener('click', async () => {
      const email = document.getElementById('licEmailInput').value.trim();
      const key = document.getElementById('licKeyInput').value.trim();
      const fb = document.getElementById('licenseFeedback');
      const res = await verifyGpsrLicense(key, email);
      fb.style.display = 'block';
      if (res.valid) {
        state.license = res;
        localStorage.setItem(STORAGE_KEYS.license, JSON.stringify({ email: res.email, key: res.key }));
        fb.className = 'alert-box ok';
        fb.textContent = state.lang === 'zh'
          ? `激活成功！已解锁全部批量导标与打印（${res.payload.t.toUpperCase()} · ${res.payload.o}）。`
          : `Activated! Full batch export & printing unlocked (${res.payload.t.toUpperCase()} · ${res.payload.o}).`;
        updateLicenseUi();
        showToast(state.lang === 'zh' ? 'GPS1. 离线授权已激活' : 'GPS1. Pro license activated');
      } else {
        fb.className = 'alert-box err';
        fb.textContent = res.reason || 'Verification failed.';
      }
    });

    document.getElementById('deactivateLicenseBtn').addEventListener('click', () => {
      state.license = null;
      localStorage.removeItem(STORAGE_KEYS.license);
      document.getElementById('licKeyInput').value = '';
      document.getElementById('licenseFeedback').style.display = 'none';
      updateLicenseUi();
      showToast(state.lang === 'zh' ? '已移除本地授权' : 'Local license removed');
    });

    // Smooth active nav highlight
    const sections = ['label', 'batch', 'tro', 'pricing'];
    window.addEventListener('scroll', () => {
      const pos = window.scrollY + 140;
      let current = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= pos) current = id;
      }
      document.querySelectorAll('.nav-link[data-nav]').forEach((a) => {
        a.classList.toggle('active', a.getAttribute('data-nav') === current);
      });
    }, { passive: true });
  }

  function init() {
    document.getElementById('heroTroCount').textContent = String(TRO_LEXICON.length);
    document.getElementById('csvTextarea').value = SAMPLE_CSV;
    state.batchItems = parseCsv(SAMPLE_CSV);
    document.getElementById('troInput').value = SAMPLE_LISTING;
    const allFilter = document.getElementById('filterAllBtn');
    if (allFilter) allFilter.classList.add('btn-primary');

    applyTheme(state.theme);
    bindEvents();
    applyLanguage(state.lang);
    restoreSavedLicense();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
