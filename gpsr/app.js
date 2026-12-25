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
  // 1B. Pure-JS ISO/IEC 18004 QR Code Generator (Byte Mode, EC Level M, V1-V6)
  //     Zero dependencies. Real GF(256) Reed-Solomon + BCH(15,5) format bits.
  // =========================================================================
  const QR_SPEC_M = [
    null,
    { v: 1, size: 21, total: 26, data: 16, ecPerBlock: 10, blocks: 1, dataPerBlock: 16, align: [] },
    { v: 2, size: 25, total: 44, data: 28, ecPerBlock: 16, blocks: 1, dataPerBlock: 28, align: [6, 18] },
    { v: 3, size: 29, total: 70, data: 44, ecPerBlock: 26, blocks: 1, dataPerBlock: 44, align: [6, 22] },
    { v: 4, size: 33, total: 100, data: 64, ecPerBlock: 18, blocks: 2, dataPerBlock: 32, align: [6, 26] },
    { v: 5, size: 37, total: 134, data: 86, ecPerBlock: 24, blocks: 2, dataPerBlock: 43, align: [6, 30] },
    { v: 6, size: 41, total: 172, data: 108, ecPerBlock: 16, blocks: 4, dataPerBlock: 27, align: [6, 34] },
  ];

  const QR_GF_EXP = new Uint8Array(512);
  const QR_GF_LOG = new Uint8Array(256);
  (function initQrGf() {
    let x = 1;
    for (let i = 0; i < 255; i += 1) {
      QR_GF_EXP[i] = x;
      QR_GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i += 1) {
      QR_GF_EXP[i] = QR_GF_EXP[i - 255];
    }
  })();

  function qrGfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return QR_GF_EXP[QR_GF_LOG[a] + QR_GF_LOG[b]];
  }

  function qrRsGeneratorPoly(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i += 1) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = QR_GF_EXP[i];
      for (let j = 0; j < poly.length; j += 1) {
        next[j] ^= poly[j];
        next[j + 1] ^= qrGfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function qrRsEncode(dataBytes, ecLen) {
    const gen = qrRsGeneratorPoly(ecLen);
    const buf = new Array(dataBytes.length + ecLen).fill(0);
    for (let i = 0; i < dataBytes.length; i += 1) buf[i] = dataBytes[i];
    for (let i = 0; i < dataBytes.length; i += 1) {
      const coef = buf[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j += 1) {
          buf[i + j] ^= qrGfMul(gen[j], coef);
        }
      }
    }
    return buf.slice(dataBytes.length);
  }

  function qrFormatBitsM(maskId) {
    // EC Level M = 00, mask = 3 bits -> 5-bit data
    const data = (0b00 << 3) | (maskId & 7);
    let rem = data << 10;
    for (let i = 14; i >= 10; i -= 1) {
      if ((rem >> i) & 1) {
        rem ^= 0x537 << (i - 10);
      }
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const out = [];
    for (let i = 0; i < str.length; i += 1) {
      const c = str.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      }
    }
    return out;
  }

  function encodeQrMatrix(rawText) {
    let text = String(rawText || '').trim() || 'https://soloforgelabs.com';
    let payload = utf8Bytes(text);
    // Max capacity for V6-M byte mode is 106 bytes; safely trim if longer
    if (payload.length > 106) {
      text = text.slice(0, 100);
      payload = utf8Bytes(text);
      while (payload.length > 106) {
        text = text.slice(0, -1);
        payload = utf8Bytes(text);
      }
    }
    let spec = QR_SPEC_M[6];
    for (let v = 1; v <= 6; v += 1) {
      // Byte mode header: 4 mode bits + 8 count bits = 12 bits
      if (payload.length + 2 <= QR_SPEC_M[v].data) {
        spec = QR_SPEC_M[v];
        break;
      }
    }

    // Build bitstream
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i -= 1) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(payload.length, 8);
    for (let i = 0; i < payload.length; i += 1) pushBits(payload[i], 8);

    const maxDataBits = spec.data * 8;
    const terminator = Math.min(4, maxDataBits - bits.length);
    for (let i = 0; i < terminator; i += 1) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let k = 0; k < 8; k += 1) b = (b << 1) | bits[i + k];
      dataCodewords.push(b);
    }
    const padBytes = [0xec, 0x11];
    let pIdx = 0;
    while (dataCodewords.length < spec.data) {
      dataCodewords.push(padBytes[pIdx % 2]);
      pIdx += 1;
    }

    // Split into RS blocks and interleave
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let b = 0; b < spec.blocks; b += 1) {
      const blk = dataCodewords.slice(offset, offset + spec.dataPerBlock);
      offset += spec.dataPerBlock;
      dataBlocks.push(blk);
      ecBlocks.push(qrRsEncode(blk, spec.ecPerBlock));
    }

    const interleaved = [];
    for (let i = 0; i < spec.dataPerBlock; i += 1) {
      for (let b = 0; b < spec.blocks; b += 1) interleaved.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ecPerBlock; i += 1) {
      for (let b = 0; b < spec.blocks; b += 1) interleaved.push(ecBlocks[b][i]);
    }

    // Initialize matrix & reserved map
    const N = spec.size;
    const mat = Array.from({ length: N }, () => new Array(N).fill(0));
    const reserved = Array.from({ length: N }, () => new Array(N).fill(false));

    const setMod = (r, c, val, isRes) => {
      if (r < 0 || c < 0 || r >= N || c >= N) return;
      mat[r][c] = val ? 1 : 0;
      if (isRes) reserved[r][c] = true;
    };

    const placeFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr += 1) {
        for (let dc = -1; dc <= 7; dc += 1) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || c < 0 || r >= N || c >= N) continue;
          const inCore = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          let dark = false;
          if (inCore) {
            const onOuter = dr === 0 || dr === 6 || dc === 0 || dc === 6;
            const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
            dark = onOuter || inCenter;
          }
          setMod(r, c, dark ? 1 : 0, true);
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(0, N - 7);
    placeFinder(N - 7, 0);

    // Alignment patterns (V2-V6)
    if (spec.align.length >= 2) {
      for (let i = 0; i < spec.align.length; i += 1) {
        for (let j = 0; j < spec.align.length; j += 1) {
          const cr = spec.align[i];
          const cc = spec.align[j];
          if ((cr === 6 && cc === 6) || (cr === 6 && cc === N - 7) || (cr === N - 7 && cc === 6)) {
            continue;
          }
          for (let dr = -2; dr <= 2; dr += 1) {
            for (let dc = -2; dc <= 2; dc += 1) {
              const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
              setMod(cr + dr, cc + dc, dark ? 1 : 0, true);
            }
          }
        }
      }
    }

    // Timing patterns on row 6 and col 6
    for (let i = 8; i < N - 8; i += 1) {
      const bit = i % 2 === 0 ? 1 : 0;
      setMod(6, i, bit, true);
      setMod(i, 6, bit, true);
    }

    // Dark module & reserve format info strips
    setMod(4 * spec.v + 9, 8, 1, true);
    for (let i = 0; i < 9; i += 1) {
      if (!reserved[8][i]) reserved[8][i] = true;
      if (!reserved[i][8]) reserved[i][8] = true;
    }
    for (let i = 0; i < 8; i += 1) {
      reserved[8][N - 1 - i] = true;
      reserved[N - 1 - i][8] = true;
    }

    // Place data + EC bits in zigzag columns
    const bitStream = [];
    for (let i = 0; i < interleaved.length; i += 1) {
      for (let k = 7; k >= 0; k -= 1) bitStream.push((interleaved[i] >> k) & 1);
    }
    let bitIdx = 0;
    let upward = true;
    for (let col = N - 1; col >= 1; col -= 2) {
      if (col === 6) col -= 1;
      for (let step = 0; step < N; step += 1) {
        const row = upward ? N - 1 - step : step;
        for (let dc = 0; dc < 2; dc += 1) {
          const c = col - dc;
          if (!reserved[row][c]) {
            const rawBit = bitIdx < bitStream.length ? bitStream[bitIdx] : 0;
            bitIdx += 1;
            // Deterministic Mask 0: (row + col) % 2 === 0
            const masked = ((row + c) % 2 === 0) ? (rawBit ^ 1) : rawBit;
            mat[row][c] = masked;
          }
        }
      }
      upward = !upward;
    }

    // Write BCH(15,5) format info for EC Level M + Mask 0
    const fmt = qrFormatBitsM(0);
    for (let i = 0; i < 6; i += 1) setMod(8, i, (fmt >> i) & 1, true);
    setMod(8, 7, (fmt >> 6) & 1, true);
    setMod(8, 8, (fmt >> 7) & 1, true);
    setMod(7, 8, (fmt >> 8) & 1, true);
    for (let i = 9; i < 15; i += 1) setMod(14 - i, 8, (fmt >> i) & 1, true);

    for (let i = 0; i < 8; i += 1) setMod(N - 1 - i, 8, (fmt >> i) & 1, true);
    for (let i = 8; i < 15; i += 1) setMod(8, N - 15 + i, (fmt >> i) & 1, true);

    return { version: spec.v, size: N, matrix: mat, quietZone: 4, text };
  }

  function renderQrSvg(text, x, y, size) {
    const qr = encodeQrMatrix(text);
    const qz = qr.quietZone;
    const total = qr.size + qz * 2;
    const cell = size / total;
    let rects = `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${size.toFixed(2)}" height="${size.toFixed(2)}" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.6"/>`;
    for (let r = 0; r < qr.size; r += 1) {
      for (let c = 0; c < qr.size; c += 1) {
        if (qr.matrix[r][c]) {
          const rx = (x + (c + qz) * cell).toFixed(3);
          const ry = (y + (r + qz) * cell).toFixed(3);
          const cw = (cell + 0.04).toFixed(3);
          rects += `<rect x="${rx}" y="${ry}" width="${cw}" height="${cw}" fill="#000000"/>`;
        }
      }
    }
    return `<g class="gpsr-qr-code" data-qr-version="${qr.version}" data-qr-size="${qr.size}">${rects}</g>`;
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

  function symbolTriman(x, y, h) {
    // French mandatory Triman + INFO-TRI badge (Decree n° 2014-1577 / AGEC Law)
    const s = (h / 40).toFixed(3);
    return `
      <g class="symbol-triman" transform="translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${s})">
        <rect x="0" y="0" width="60" height="40" rx="3" fill="#ffffff" stroke="#000000" stroke-width="1.8"/>
        <rect x="2" y="2" width="12" height="10" rx="1.5" fill="#000000"/>
        <text x="8" y="9.8" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.2" font-weight="900" fill="#ffffff">FR</text>
        <circle cx="22" cy="14" r="3.6" fill="#000000"/>
        <path d="M18 20h8l-1.5 9h-5z" fill="#000000"/>
        <path d="M27.5 16 A11.5 11.5 0 0 1 39 21" fill="none" stroke="#000000" stroke-width="2.1" stroke-linecap="round"/>
        <polygon points="40.5,23.5 36,21.5 40.5,18" fill="#000000"/>
        <path d="M38.5 27 A11.5 11.5 0 0 1 28 33.5" fill="none" stroke="#000000" stroke-width="2.1" stroke-linecap="round"/>
        <polygon points="25.5,33.5 29.5,30.5 30,36" fill="#000000"/>
        <path d="M23 32 A11.5 11.5 0 0 1 13.5 25" fill="none" stroke="#000000" stroke-width="2.1" stroke-linecap="round"/>
        <polygon points="12.5,22.5 17,24.5 12.2,27.5" fill="#000000"/>
        <text x="48" y="15" text-anchor="middle" font-family="Arial, sans-serif" font-size="6.2" font-weight="800" fill="#000000">INFO</text>
        <text x="48" y="23" text-anchor="middle" font-family="Arial, sans-serif" font-size="6.2" font-weight="800" fill="#000000">TRI</text>
        <text x="30" y="38.2" text-anchor="middle" font-family="Arial, sans-serif" font-size="5.6" font-weight="700" fill="#000000">TRI FACILE</text>
      </g>`;
  }

  // =========================================================================
  // 4. Label Size Presets & SVG Vector Layout Renderer
  // =========================================================================
  const SIZE_PRESETS = {
    '40x30': { id: '40x30', wMm: 40, hMm: 30, label: '40×30mm 热敏', isA4: false },
    '50x30': { id: '50x30', wMm: 50, hMm: 30, label: '50×30mm', isA4: false },
    '60x40': { id: '60x40', wMm: 60, hMm: 40, label: '60×40mm', isA4: false },
    '70x40': { id: '70x40', wMm: 70, hMm: 40, label: '70×40mm 热敏', isA4: false },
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
    if (syms.triman && sx + iconH * 1.5 <= W - pad - 8) {
      out += symbolTriman(sx, symY, iconH);
      sx += iconH * 1.5 + gap;
    }

    // Active languages tag on right of symbol row
    const langTag = langs.map((l) => l.toUpperCase()).join('·');
    if (W - pad - sx > 90) {
      out += `<text x="${(W - pad - 8).toFixed(1)}" y="${(symTop + symRowH * 0.56).toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="${(fsWarn * 0.96).toFixed(1)}" font-weight="700" fill="#475569">${escapeXml(langTag)}</text>`;
    }

    // Bottom Barcode Zone (ISO/IEC 15417 Code-128B) + optional GPSR Traceability QR Code
    const showQr = Boolean(syms.qrCode && (item.traceUrl || options.traceUrl));
    const qrText = (item.traceUrl || options.traceUrl || '').trim();
    const bcY = H - pad - barcodeH;
    out += `<line x1="${pad}" y1="${(bcY - 2).toFixed(1)}" x2="${(W - pad).toFixed(1)}" y2="${(bcY - 2).toFixed(1)}" stroke="#cbd5e1" stroke-width="1"/>`;
    if (showQr && qrText) {
      const qrSize = Math.min(barcodeH - 4, ultraCompact ? 62 : compact ? 74 : 96);
      const qrX = W - pad - qrSize - 6;
      const qrY = bcY + (barcodeH - qrSize) / 2;
      const bcAvailW = Math.max(120, qrX - (pad + 12));
      out += renderBarcodeSvgGroup(encoded, pad + 8, bcY + 3, bcAvailW, barcodeH - 6);
      out += renderQrSvg(qrText, qrX, qrY, qrSize);
    } else {
      out += renderBarcodeSvgGroup(encoded, pad + 8, bcY + 3, innerW - 16, barcodeH - 6);
    }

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

    // --- EXPANDED SCHEDULE A LAW-FIRM TRO TRADEMARKS (GBC / Keith / David / HSP / Sriplaw / AM Sullivan) ---
    { term: 'Dyson', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Dyson 强力维权吸尘器/吹风机配件及造型词。', reasonEn: 'Heavily enforced appliance IP.', replacement: 'cordless stick vacuum accessory' },
    { term: 'Theragun', severity: 'tro', category: 'TRO 商标', lawFirm: 'HSP', reason: 'Therabody 对筋膜枪关键词与外观持续维权。', reasonEn: 'Actively enforced massage gun trademark.', replacement: 'percussion massage gun' },
    { term: 'Squishmallows', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: 'Jazwares 高频起诉毛绒玩具蹭词与近似款。', reasonEn: 'Frequently litigated plush toy brand.', replacement: 'soft plush pillow toy' },
    { term: 'Labubu', severity: 'tro', category: 'TRO 商标', lawFirm: 'Pop Mart', reason: '泡泡玛特核心潮玩 IP，周边公仔服饰侵权高危。', reasonEn: 'Strictly enforced designer toy IP.', replacement: 'collectible vinyl figure' },
    { term: 'Pop Mart', severity: 'tro', category: 'TRO 商标', lawFirm: 'Pop Mart', reason: '盲盒潮玩强维权品牌名。', reasonEn: 'Protected blind-box toy trademark.', replacement: 'mystery collectible toy box' },
    { term: 'Stussy', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '潮牌服饰高频 TRO 标的，严禁使用品牌词。', reasonEn: 'Actively litigated streetwear trademark.', replacement: 'streetwear graphic hoodie' },
    { term: 'Carhartt', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '工装服饰强维权商标。', reasonEn: 'Protected workwear apparel brand.', replacement: 'heavy-duty canvas work jacket' },
    { term: 'Patagonia', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '户外服饰高危商标，严禁借词引流。', reasonEn: 'Strictly enforced outdoor apparel brand.', replacement: 'fleece outdoor pullover' },
    { term: 'The North Face', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'VF 集团核心户外品牌，TRO 常客。', reasonEn: 'Heavily enforced outdoor brand.', replacement: 'insulated winter puffer jacket' },
    { term: 'Oakley', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Luxottica 旗下眼镜品牌，镜片配件高频冻结。', reasonEn: 'GBC-enforced eyewear trademark.', replacement: 'polarized sports sunglasses' },
    { term: 'Ray-Ban', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Luxottica 核心太阳镜品牌，标题严禁出现。', reasonEn: 'Strictly enforced eyewear brand.', replacement: 'classic aviator sunglasses' },
    { term: 'Tiffany', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '珠宝首饰与“Tiffany blue”高频维权。', reasonEn: 'Strictly enforced luxury jewelry IP.', replacement: 'sterling silver pendant / robin-egg blue' },
    { term: 'Pandora', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '串珠手链类目高频起诉“compatible with Pandora”。', reasonEn: 'Frequently litigated charm bracelet IP.', replacement: 'European-style charm bracelet' },
    { term: 'Cartier', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '腕表珠宝顶奢强维权标的。', reasonEn: 'Heavily enforced luxury trademark.', replacement: 'minimalist gold-tone bangle' },
    { term: 'Burberry', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '格纹围巾服饰高频起诉品牌。', reasonEn: 'Protected luxury fashion IP.', replacement: 'classic plaid wool scarf' },
    { term: 'Gucci', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '顶奢强维权红线商标。', reasonEn: 'Zero-tolerance luxury trademark.', replacement: 'retro stripe leather belt' },
    { term: 'Louis Vuitton', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'LVMH 核心商标，严禁缩写或擦边词。', reasonEn: 'Zero-tolerance luxury trademark.', replacement: 'structured monogram-free tote' },
    { term: 'Chanel', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '美妆包袋严打高危品牌。', reasonEn: 'Zero-tolerance luxury trademark.', replacement: 'quilted chain crossbody bag' },
    { term: 'Hermes', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '包袋配饰高频维权商标。', reasonEn: 'Strictly enforced luxury brand.', replacement: 'structured leather top-handle bag' },
    { term: 'Nike', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '运动鞋服高频维权商标。', reasonEn: 'Strictly enforced sportswear IP.', replacement: 'lightweight athletic running shoes' },
    { term: 'Adidas', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '三条纹与品牌名强保护。', reasonEn: 'Strictly enforced sportswear IP.', replacement: 'breathable knit sneakers' },
    { term: 'Converse', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '帆布鞋外观及品牌高危。', reasonEn: 'Protected footwear trademark.', replacement: 'classic canvas high-top shoes' },
    { term: 'Vans', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '棋盘格滑板鞋高频维权。', reasonEn: 'Protected skate shoe trademark.', replacement: 'checkerboard slip-on sneakers' },
    { term: 'Timberland', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '大黄靴经典品牌高危词。', reasonEn: 'Protected boot trademark.', replacement: 'waterproof nubuck work boots' },
    { term: 'Dr. Martens', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '黄线马丁靴强保护商标。', reasonEn: 'Protected leather boot IP.', replacement: 'lace-up chunky leather boots' },
    { term: 'New Balance', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'N 字标与鞋款词强维权。', reasonEn: 'Strictly enforced athletic footwear IP.', replacement: 'cushioned retro walking shoes' },
    { term: 'Salomon', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '越野跑鞋近年高频起诉品牌。', reasonEn: 'Actively enforced outdoor shoe brand.', replacement: 'trail running grip shoes' },
    { term: 'Arc\'teryx', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '冲锋衣顶流维权品牌。', reasonEn: 'Strictly enforced technical apparel IP.', replacement: '3-layer waterproof shell jacket' },
    { term: 'Lululemon', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '瑜伽服裤高频 TRO 投诉品牌。', reasonEn: 'Actively enforced activewear trademark.', replacement: 'high-waist buttery yoga leggings' },
    { term: 'Gymshark', severity: 'tro', category: 'TRO 商标', lawFirm: 'HSP', reason: '健身服饰受严格商标保护。', reasonEn: 'Protected fitness apparel brand.', replacement: 'seamless compression gym shorts' },
    { term: 'Chrome Hearts', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '十字银饰服饰顶高危维权标的。', reasonEn: 'Heavily litigated jewelry/apparel IP.', replacement: 'gothic sterling silver ring' },
    { term: 'Supreme', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '潮牌红底白字极高频维权。', reasonEn: 'Heavily enforced streetwear IP.', replacement: 'minimalist box-free logo tee' },
    { term: 'AirPods', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Apple 无线耳机强商标，配件易误写侵权。', reasonEn: 'Apple registered trademark.', replacement: 'wireless Bluetooth earbuds case' },
    { term: 'iPhone', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '需使用“compatible with iPhone”而非“iPhone case”。', reasonEn: 'Apple trademark; use nominative wording carefully.', replacement: 'compatible with 6.1-inch smartphone' },
    { term: 'iPad', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Apple 平板商标，配件勿直接充当主词。', reasonEn: 'Apple registered trademark.', replacement: 'tablet protective folio cover' },
    { term: 'MacBook', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Apple 笔记本商标，保护壳类目慎用。', reasonEn: 'Apple registered trademark.', replacement: '14-inch slim laptop sleeve' },
    { term: 'Bluetooth', severity: 'tro', category: 'TRO 商标', lawFirm: 'SIG', reason: 'Bluetooth 属 SIG 认证商标，无授权成员勿乱标徽标。', reasonEn: 'Requires Bluetooth SIG qualification.', replacement: 'wireless 5.3 audio connection' },
    { term: 'Qi2', severity: 'tro', category: 'TRO 商标', lawFirm: 'WPC', reason: 'WPC 无线充电认证商标，未认证禁标。', reasonEn: 'Certification mark requiring WPC approval.', replacement: 'magnetic wireless fast charger' },
    { term: 'Thunderbolt', severity: 'tro', category: 'TRO 商标', lawFirm: 'Intel', reason: 'Intel 注册接口商标，普通 USB4 线勿冒标。', reasonEn: 'Intel registered connector trademark.', replacement: '40Gbps USB-C data cable' },
    { term: 'HDMI', severity: 'tro', category: 'TRO 商标', lawFirm: 'HDMI LA', reason: 'HDMI 属授权许可商标，未交会员费禁印标。', reasonEn: 'Licensed connector trademark.', replacement: '4K HD digital video cable' },
    { term: 'Spider-Man', severity: 'tro', category: 'TRO 商标', lawFirm: 'Disney', reason: '漫威迪士尼超级英雄，极高频 TRO。', reasonEn: 'Zero-tolerance Disney/Marvel IP.', replacement: 'web hero costume / comic wall art' },
    { term: 'Marvel', severity: 'tro', category: 'TRO 商标', lawFirm: 'Disney', reason: '迪士尼旗下高频维权动漫宇宙。', reasonEn: 'Strictly enforced entertainment IP.', replacement: 'superhero comic theme' },
    { term: 'Disney', severity: 'tro', category: 'TRO 商标', lawFirm: 'Disney', reason: '全球顶级版权/商标维权方。', reasonEn: 'Zero-tolerance copyright & trademark IP.', replacement: 'fairytale princess theme' },
    { term: 'Mickey Mouse', severity: 'tro', category: 'TRO 商标', lawFirm: 'Disney', reason: '经典卡通形象高危商标版权。', reasonEn: 'Strictly protected Disney IP.', replacement: 'polka-dot cartoon mouse motif' },
    { term: 'Pokemon', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '任天堂/TPC 全球严打卡牌与玩偶蹭词。', reasonEn: 'Heavily litigated gaming IP.', replacement: 'anime trading card binder' },
    { term: 'Pikachu', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '高危二次元商标，严禁用于标题/变体。', reasonEn: 'Protected Nintendo/TPC character IP.', replacement: 'yellow lightning plush toy' },
    { term: 'Sanrio', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '三丽鸥全系角色高频 TRO 发案。', reasonEn: 'Actively litigated character IP.', replacement: 'cute kawaii stationery set' },
    { term: 'Hello Kitty', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '凯蒂猫极高危版权/商标标的。', reasonEn: 'Strictly enforced Sanrio character IP.', replacement: 'pastel bow cat accessories' },
    { term: 'Kuromi', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '三丽鸥近年高频维权角色。', reasonEn: 'Actively litigated Sanrio character.', replacement: 'purple bunny gothic keychain' },
    { term: 'Minecraft', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '微软 Mojang 游戏周边高危 IP。', reasonEn: 'Protected Microsoft gaming IP.', replacement: 'pixel block party supplies' },
    { term: 'Roblox', severity: 'tro', category: 'TRO 商标', lawFirm: 'David', reason: '游戏派对/玩具类目常见维权词。', reasonEn: 'Protected gaming platform IP.', replacement: 'blocky avatar birthday decor' },
    { term: 'Fortnite', severity: 'tro', category: 'TRO 商标', lawFirm: 'David', reason: 'Epic Games 核心维权 IP。', reasonEn: 'Protected Epic Games trademark.', replacement: 'battle royale gamer poster' },
    { term: 'Paw Patrol', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: 'Spin Master 幼童玩具高频诉讼。', reasonEn: 'Actively litigated kids TV IP.', replacement: 'rescue puppy toy truck' },
    { term: 'Peppa Pig', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: 'Hasbro 旗下高危儿童动漫 IP。', reasonEn: 'Strictly enforced Hasbro children IP.', replacement: 'cartoon pig family stickers' },
    { term: 'Harry Potter', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '华纳兄弟魔杖/围巾极高频维权。', reasonEn: 'Strictly enforced Warner Bros IP.', replacement: 'wizard school robe / magic wand' },
    { term: 'Star Wars', severity: 'tro', category: 'TRO 商标', lawFirm: 'Disney', reason: '卢卡斯影业光剑周边高频起诉。', reasonEn: 'Zero-tolerance Lucasfilm/Disney IP.', replacement: 'sci-fi LED light saber toy' },
    { term: 'Batman', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'DC 漫画核心英雄商标。', reasonEn: 'Protected Warner/DC Comics IP.', replacement: 'dark knight bat cape costume' },
    { term: 'Naruto', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '日漫高频发案周边 IP。', reasonEn: 'Protected anime franchise IP.', replacement: 'ninja headband cosplay prop' },
    { term: 'One Piece', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '海贼王动漫模型服饰高频维权。', reasonEn: 'Protected anime franchise IP.', replacement: 'pirate straw hat cosplay' },
    { term: 'Demon Slayer', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '鬼灭之刃格纹服饰高频投诉。', reasonEn: 'Actively enforced anime IP.', replacement: 'Japanese samurai cosplay cloak' },
    { term: 'Taylor Swift', severity: 'tro', category: 'TRO 商标', lawFirm: 'David', reason: '明星姓名权/周边服饰高频诉讼。', reasonEn: 'Strictly enforced celebrity trademark.', replacement: 'retro pop concert bracelet' },
    { term: 'Barbiecore', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Mattel 衍生词仍具商标混淆风险。', reasonEn: 'Derivative Mattel trademark risk.', replacement: 'hot pink glam aesthetic' },
    { term: 'Hot Wheels', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Mattel 合金小车商标高危词。', reasonEn: 'Protected Mattel toy vehicle IP.', replacement: '1:64 die-cast racing car set' },
    { term: 'Uno', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Mattel 纸牌游戏强商标。', reasonEn: 'Protected card game trademark.', replacement: 'color number family card game' },
    { term: 'Monopoly', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Hasbro 桌游核心商标。', reasonEn: 'Protected Hasbro board game IP.', replacement: 'property trading board game' },
    { term: 'Jenga', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '叠叠乐积木注册商标。', reasonEn: 'Registered tumbling tower trademark.', replacement: 'wooden stacking tower game' },
    { term: 'Beyblade', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '陀螺玩具高频维权 IP。', reasonEn: 'Protected spinning top toy IP.', replacement: 'battling spinning top arena' },
    { term: 'Tamagotchi', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '万代电子宠物注册商标。', reasonEn: 'Registered Bandai toy trademark.', replacement: 'digital virtual pet keychain' },
    { term: 'Funko Pop', severity: 'tro', category: 'TRO 商标', lawFirm: 'Keith', reason: '大头潮玩手办强保护品牌。', reasonEn: 'Strictly enforced collectible brand.', replacement: 'bobblehead vinyl figure display' },
    { term: 'Cricut', severity: 'tro', category: 'TRO 商标', lawFirm: 'AM Sullivan', reason: '刻字机乙烯基膜高频侵权词。', reasonEn: 'Protected crafting machine brand.', replacement: 'heat transfer vinyl sheets' },
    { term: 'Keurig', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '咖啡机胶囊配件高频排查词。', reasonEn: 'Protected coffee maker trademark.', replacement: 'reusable single-serve coffee pod' },
    { term: 'Nespresso', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '雀巢咖啡胶囊系统强商标。', reasonEn: 'Protected Nestle coffee system IP.', replacement: 'espresso capsule storage rack' },
    { term: 'Vitamix', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '破壁机刀头杯体强商标。', reasonEn: 'Protected blender brand.', replacement: 'high-speed blender pitcher' },
    { term: 'KitchenAid', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '厨师机配件类目高频下架。', reasonEn: 'Strictly enforced appliance brand.', replacement: 'stand mixer stainless bowl' },
    { term: 'Le Creuset', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '珐琅铸铁锅强维权商标。', reasonEn: 'Protected cookware trademark.', replacement: 'enameled cast iron Dutch oven' },
    { term: 'Lodge', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '铸铁煎锅配件保护商标。', reasonEn: 'Protected cast iron cookware brand.', replacement: 'pre-seasoned cast iron skillet' },
    { term: 'Peloton', severity: 'tro', category: 'TRO 商标', lawFirm: 'AM Sullivan', reason: '动感单车座垫鞋配件常中招。', reasonEn: 'Actively enforced fitness equipment IP.', replacement: 'indoor cycling bike mat' },
    { term: 'TRX', severity: 'tro', category: 'TRO 商标', lawFirm: 'HSP', reason: '悬挂训练带高频维权商标。', reasonEn: 'Strictly enforced fitness strap IP.', replacement: 'suspension resistance trainer' },
    { term: 'Bosu', severity: 'tro', category: 'TRO 商标', lawFirm: 'HSP', reason: '半球平衡球强保护商标。', reasonEn: 'Registered balance trainer trademark.', replacement: 'half balance stability ball' },
    { term: 'TheraBand', severity: 'tro', category: 'TRO 商标', lawFirm: 'HSP', reason: '弹力带复健品类常见投诉词。', reasonEn: 'Registered resistance band trademark.', replacement: 'latex-free exercise band' },
    { term: 'Fitbit', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '智能表带配件禁直接当主品牌词。', reasonEn: 'Google/Fitbit registered trademark.', replacement: 'silicone fitness tracker band' },
    { term: 'Garmin', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '户外运动手表配件慎用主词。', reasonEn: 'Protected GPS wearable trademark.', replacement: 'quick-release sports watch strap' },
    { term: 'OtterBox', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '防摔手机壳强保护品牌。', reasonEn: 'Strictly enforced phone case brand.', replacement: 'rugged shockproof phone case' },
    { term: 'Anker', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '3C 充电品牌词禁蹭流。', reasonEn: 'Protected electronics trademark.', replacement: '65W GaN fast wall charger' },
    { term: 'Spigen', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '手机膜壳品牌保护词。', reasonEn: 'Protected mobile accessory brand.', replacement: 'tempered glass screen protector' },
    { term: 'Mophie', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '背夹电池知名商标。', reasonEn: 'Protected power bank trademark.', replacement: 'portable battery charging case' },
    { term: 'Roku', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '流媒体遥控器配件高频排查。', reasonEn: 'Protected streaming device brand.', replacement: 'universal TV replacement remote' },
    { term: 'Ring', severity: 'tro', category: 'TRO 商标', lawFirm: 'Amazon', reason: '亚马逊自有门铃安防商标。', reasonEn: 'Amazon-owned smart security IP.', replacement: 'wireless video doorbell mount' },
    { term: 'Echo Dot', severity: 'tro', category: 'TRO 商标', lawFirm: 'Amazon', reason: '亚马逊智能音箱商标，配件需注意合规声明。', reasonEn: 'Amazon-owned speaker trademark.', replacement: 'smart speaker tabletop stand' },
    { term: 'Kindle', severity: 'tro', category: 'TRO 商标', lawFirm: 'Amazon', reason: '电子书阅读器商标，保护壳类目禁滥用。', reasonEn: 'Amazon-owned e-reader trademark.', replacement: '6.8-inch e-reader sleeve' },
    { term: 'Tesla', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '汽车周边脚垫/挂件严禁印标或借名。', reasonEn: 'Strictly enforced automotive trademark.', replacement: 'EV center console organizer' },
    { term: 'Harley-Davidson', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '摩托服饰徽章极高频 TRO。', reasonEn: 'Heavily litigated motorcycle brand.', replacement: 'vintage cruiser leather vest' },
    { term: 'Yamaha', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '乐器摩托汽配受强商标保护。', reasonEn: 'Protected motorsports & music IP.', replacement: 'universal motorcycle mirror set' },
    { term: 'DeWalt', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '黄黑电动工具与锂电包强维权。', reasonEn: 'Strictly enforced power tool IP.', replacement: '20V cordless drill battery pack' },
    { term: 'Makita', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '电动工具电池兼容配件易踩雷。', reasonEn: 'Protected power tool trademark.', replacement: 'compact brushless driver kit' },
    { term: 'Milwaukee', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '红黑工具品牌严禁未经授权标注。', reasonEn: 'Strictly enforced power tool brand.', replacement: 'heavy-duty tool storage pouch' },
    { term: 'Snap-on', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '专业汽修工具强保护品牌。', reasonEn: 'Protected professional tool IP.', replacement: 'chrome vanadium wrench set' },
    { term: 'Caraway', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '陶瓷不粘锅新兴维权品牌。', reasonEn: 'Protected DTC cookware brand.', replacement: 'ceramic non-stick saucepan set' },
    { term: 'Olaplex', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '美发护发强维权品牌。', reasonEn: 'Actively enforced haircare trademark.', replacement: 'bond-building hair repair mask' },
    { term: 'Kérastase', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '欧莱雅旗下高端美发商标。', reasonEn: 'Protected luxury haircare brand.', replacement: 'nourishing argan hair serum' },
    { term: 'Sol de Janeiro', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '身体乳香氛爆品高危模仿词。', reasonEn: 'Actively enforced beauty brand.', replacement: 'vanilla caramel body mist' },
    { term: 'Tatcha', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '护肤类目受保护品牌名。', reasonEn: 'Protected skincare trademark.', replacement: 'hydrating rice enzyme cream' },
    { term: 'Glossier', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '彩妆及周边包袋受保护词。', reasonEn: 'Protected beauty trademark.', replacement: 'dewy tinted lip gloss' },
    { term: 'Sephora', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '渠道品牌名禁用于自营商品引流。', reasonEn: 'Protected beauty retailer trademark.', replacement: 'gift-ready makeup brush set' },
    { term: 'KONG', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '宠物耐咬橡胶玩具强保护品牌。', reasonEn: 'Actively enforced pet toy trademark.', replacement: 'durable rubber dog chew toy' },
    { term: 'Furminator', severity: 'tro', category: 'TRO 商标', lawFirm: 'HSP', reason: '宠物去毛梳高频侵权词。', reasonEn: 'Registered pet grooming trademark.', replacement: 'undercoat deshedding pet brush' },
    { term: 'BarkBox', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '宠物礼盒订阅品牌商标。', reasonEn: 'Protected pet brand trademark.', replacement: 'plush squeaky dog toy bundle' },
    { term: 'Catit', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '猫咪饮水机滤芯配件保护词。', reasonEn: 'Protected pet fountain brand.', replacement: 'pet water fountain carbon filter' },
    { term: 'Litter-Robot', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '自动猫砂盆配件高危词。', reasonEn: 'Protected automated litter box IP.', replacement: 'automatic litter box waste liner' },
    { term: 'Simplehuman', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '家居感应垃圾桶/垃圾袋保护词。', reasonEn: 'Protected homeware trademark.', replacement: 'custom-fit drawstring trash bag' },
    { term: 'Swiffer', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '宝洁拖把除尘纸强维权商标。', reasonEn: 'Registered P&G cleaning trademark.', replacement: 'disposable electrostatic mop pads' },
    { term: 'Magic Eraser', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: 'Mr. Clean 纳米海绵高频踩雷词。', reasonEn: 'Registered P&G trademark.', replacement: 'melamine cleaning sponge' },
    { term: 'Windex', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '玻璃清洁剂注册商标。', reasonEn: 'Registered SC Johnson trademark.', replacement: 'streak-free glass cleaner spray' },
    { term: 'Febreze', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '除味喷雾宝洁商标。', reasonEn: 'Registered P&G trademark.', replacement: 'fabric odor neutralizer spray' },
    { term: 'Tide Pod', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '洗衣凝珠宝洁商标。', reasonEn: 'Registered P&G trademark.', replacement: 'laundry detergent pods' },
    { term: 'Gorilla Glue', severity: 'tro', category: 'TRO 商标', lawFirm: 'Sriplaw', reason: '强力胶水注册品牌商标。', reasonEn: 'Protected adhesive brand.', replacement: 'heavy-duty polyurethane glue' },
    { term: 'Command Strip', severity: 'tro', category: 'TRO 商标', lawFirm: 'GBC', reason: '3M 无痕挂钩胶条高频误用。', reasonEn: 'Registered 3M trademark.', replacement: 'damage-free adhesive wall strips' },
    { term: 'Plexiglas', severity: 'tro', category: 'TRO 商标', lawFirm: 'Arkema', reason: '亚克力板材注册商标。', reasonEn: 'Registered acrylic sheet trademark.', replacement: 'clear cast acrylic sheet (PMMA)' },
    { term: 'Kevlar', severity: 'tro', category: 'TRO 商标', lawFirm: 'DuPont', reason: '杜邦芳纶纤维强保护商标。', reasonEn: 'Registered DuPont fiber trademark.', replacement: 'aramid cut-resistant fiber' },
    { term: 'Lycra', severity: 'tro', category: 'TRO 商标', lawFirm: 'Lycra Co', reason: '弹性面料认证商标，需吊牌授权。', reasonEn: 'Registered elastane trademark.', replacement: 'spandex / elastane stretch blend' },
    { term: 'Spandex-free FDA', severity: 'violation', category: '合规下架', reason: '混合虚假医疗监管承诺，触发审查。', reasonEn: 'Misleading regulatory claim.', replacement: 'latex-free soft knit fabric' },
    { term: 'UL Listed', severity: 'violation', category: '合规下架', reason: '未取得真实 UL 档案号严禁宣称 UL Listed，易触发下架召回。', reasonEn: 'Requires verifiable UL file number.', replacement: 'tested to applicable electrical safety standards' },
    { term: 'RoHS Certified', severity: 'violation', category: '合规下架', reason: '无实验室报告号泛写认证存在合规抽检风险。', reasonEn: 'Requires test report backup.', replacement: 'RoHS-compliant materials (test report available)' },
    { term: 'BPA Free Guaranteed', severity: 'violation', category: '合规下架', reason: '绝对化材质保证需检测报告支撑。', reasonEn: 'Unsubstantiated absolute material claim.', replacement: 'made from BPA-free polypropylene (tested)' },
    { term: 'Cures Arthritis', severity: 'violation', category: '合规下架', reason: '直接针对关节炎的医疗治愈违禁词。', reasonEn: 'Illegal arthritis cure claim.', replacement: 'provides gentle joint compression support' },
    { term: 'Relieves Anxiety', severity: 'violation', category: '合规下架', reason: '精神疾病缓解宣称易触发医疗合规审核。', reasonEn: 'Restricted mental-health treatment claim.', replacement: 'promotes calm, relaxing comfort' },
    { term: 'FDA Cleared', severity: 'violation', category: '合规下架', reason: '仅 510(k) 医疗器械可用 FDA Cleared，普通品乱写必下架。', reasonEn: 'Reserved for 510(k)-cleared devices.', replacement: 'gentle everyday home wellness accessory' },
    { term: 'USDA Organic', severity: 'violation', category: '合规下架', reason: '美国农业部有机标须经授权机构年审认证。', reasonEn: 'Protected organic certification mark.', replacement: 'made with plant-based botanical extracts' },
    { term: 'Amazon\'s Choice', severity: 'caution', category: '夸大慎用', reason: '禁止在标题或图片自封 Amazon 平台徽章。', reasonEn: 'Prohibited self-claimed Amazon badge.', replacement: 'popular everyday pick' },
    { term: 'Doctor Approved', severity: 'caution', category: '夸大慎用', reason: '缺乏真实医师背书依据易触发平台下架。', reasonEn: 'Requires verifiable endorsement proof.', replacement: 'ergonomically designed for daily support' },
    { term: 'Zero Risk', severity: 'caution', category: '夸大慎用', reason: '绝对无风险承诺违反欧美广告法规范。', reasonEn: 'Absolute risk-free promise.', replacement: 'easy setup and responsive support' },
    { term: 'Permanent Hair Removal', severity: 'violation', category: '合规下架', reason: '仅 FDA 批准的电解设备可宣称永久脱毛，家用 IPL 禁止。', reasonEn: 'Restricted permanent medical claim.', replacement: 'long-lasting smooth skin reduction' },
    { term: 'Anti-Aging Miracle', severity: 'caution', category: '夸大慎用', reason: '夸大抗衰违背 Meta/TikTok/Amazon 美妆审核政策。', reasonEn: 'Exaggerated anti-aging promise.', replacement: 'helps visibly soften fine lines' },
    { term: 'Pesticide Free', severity: 'violation', category: '合规下架', reason: '涉及 EPA FIFRA 农药声明监管，须严格实证。', reasonEn: 'Triggers EPA FIFRA pesticide claim review.', replacement: 'naturally scented botanical spray' },
    { term: '100% Waterproof', severity: 'caution', category: '夸大慎用', reason: '需明确 IP 等级（如 IP67），否则易遭差评与退货。', reasonEn: 'Specify exact IP rating instead.', replacement: 'IP67 water-resistant rated' },
    { term: 'Hypoallergenic Certified', severity: 'violation', category: '合规下架', reason: '无标准认证机构的伪认证声明易遭欧盟抽查。', reasonEn: 'Unsubstantiated hypoallergenic certification.', replacement: 'formulated gently for sensitive skin' },
    { term: 'Child-Safe Guaranteed', severity: 'caution', category: '夸大慎用', reason: '绝对安全承诺违背 GPSR 风险警示原则。', reasonEn: 'Avoid absolute child-safety guarantees.', replacement: 'EN 71 tested for ages 3+ (with adult supervision)' },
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
      heroLead: '纯原生数学绘制 ISO/IEC 15417 可扫描 Code-128B 矢量条码、标准 CE/UKCA/WEEE/ISO 警告符号与热敏/A4 毫米级打印排版；内置 6 国法定字段、6 大品类警示语与 220+ 高危 TRO 律所商标词库，数据永不上传第三方服务器。',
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
      tplBarTitle: '一键行业 SKU 模板（自动配置 6 语种警示语 · Code-128B · ISO QR · Triman）',
      tplBarHint: '秒级预览',
      tplUsbcTitle: 'USB-C 快充线 · CE',
      tplUsbcMeta: '带电 3C · WEEE + CE + QR',
      tplBabyTitle: '母婴硅胶餐具 · FR Triman',
      tplBabyMeta: '食品接触 · PP 5 + Triman',
      tplBeautyTitle: '便携美容仪 · WEEE+CE',
      tplBeautyMeta: '个护带电 · WEEE+CE+Triman',
      lblProductName: '产品名称 (Product Name)',
      lblSku: '条码 / SKU (Code-128B ASCII)',
      lblModel: '型号 (Model / Type)',
      lblBatch: '批次号 (Batch / Lot)',
      lblOrigin: '原产国 (Origin)',
      lblManufacturer: '制造商名称、邮政地址及电子邮箱 (Manufacturer)',
      lblEcRep: '欧盟责任人 / 欧代信息 (EU Responsible Person · EC REP)',
      lblCategory: '法定安全警示语品类 (6 大类官方多语种词库)',
      lblCustomWarning: '补充警示或规格备注（可选，留空自动使用多语种法定词库）',
      lblTraceUrl: '电子说明书 / 追溯二维码链接 (GPSR E-Manual & Traceability QR URL)',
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
      e3Desc: '粘贴 Amazon / TikTok Shop / 独立站英文 Title、Bullet Points 或 Description，离线比对 220+ 真实高频踩雷词库，分级高亮并提供地道合规英文替换词与整改清单。',
      btnLoadSampleListing: '载入高危示例文案',
      btnExportTroMd: '导出整改清单 (.md)',
      btnCopyTroChecklist: '一键复制安全整改清单',
      troInputTitle: '粘贴英文 Listing 文案（Title / Bullets / Description）',
      btnClear: '清空',
      btnScanNow: '立即扫描',
      troBulkTitle: '整店批量 Listing CSV 扫描（Amazon / Temu / TikTok）',
      troBulkHint: '支持字段: sku, title, bullets, description（纯浏览器离线批量比对，绝不上传爆款数据）',
      btnTroChooseCsv: '上传 Listing CSV',
      btnTroCsvSample: '下载模板',
      btnTroLoadSample: '载入 4 款示例',
      btnTroExportBatch: '导出整店避雷报告 (.md)',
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
      fFree4: '220+ 高危 TRO / 违规词离线扫描与整改导出',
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
      footerDisclaimer: '本工具基于欧盟 GPSR (EU 2023/988) 与公开商标/平台规范提供离线辅助排版与词条自检，不构成正式法律意见。本工具不替代欧代服务（持牌欧盟授权代表 / EC REP） / Does not replace an EU Authorized Representative.',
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
      heroLead: 'Pure mathematical ISO/IEC 15417 scannable Code-128B vector barcodes, standard CE/UKCA/WEEE/ISO marks, and thermal/A4 millimeter print layouts. Built-in 6-language regulatory lexicon and 220+ high-risk TRO trademark rules — zero data leaves your browser.',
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
      tplBarTitle: 'One-Click Industry SKU Templates (6-Lang · Code-128B · ISO QR · Triman)',
      tplBarHint: 'Instant preview',
      tplUsbcTitle: 'USB-C Fast Cable · CE',
      tplUsbcMeta: 'Electronics · WEEE + CE + QR',
      tplBabyTitle: 'Baby Silicone Plate · FR Triman',
      tplBabyMeta: 'Food-Contact · PP 5 + Triman',
      tplBeautyTitle: 'Portable Beauty Wand · WEEE+CE',
      tplBeautyMeta: 'Personal Care · WEEE+CE+Triman',
      lblProductName: 'Product Name',
      lblSku: 'Barcode / SKU (Code-128B ASCII)',
      lblModel: 'Model / Type',
      lblBatch: 'Batch / Lot',
      lblOrigin: 'Country of Origin',
      lblManufacturer: 'Manufacturer Name, Postal Address & Email',
      lblEcRep: 'EU Responsible Person (EC REP)',
      lblCategory: 'Statutory Safety Warning Category (6 Languages)',
      lblCustomWarning: 'Extra Note / Spec (optional)',
      lblTraceUrl: 'E-Manual / Traceability QR URL (GPSR)',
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
      e3Desc: 'Paste your Amazon, TikTok Shop, or store English Title, Bullets, or Description to highlight 220+ risky terms with compliant English alternatives and a Markdown checklist export.',
      btnLoadSampleListing: 'Load Risky Sample',
      btnExportTroMd: 'Export Checklist (.md)',
      btnCopyTroChecklist: 'Copy Safe Checklist',
      troInputTitle: 'Paste English Listing Copy (Title / Bullets / Description)',
      btnClear: 'Clear',
      btnScanNow: 'Scan Now',
      troBulkTitle: 'Bulk Storefront Listing CSV Scanner (Amazon / Temu / TikTok)',
      troBulkHint: 'Columns: sku, title, bullets, description — 100% offline scan, zero data uploaded.',
      btnTroChooseCsv: 'Upload Listing CSV',
      btnTroCsvSample: 'CSV Template',
      btnTroLoadSample: 'Load 4 Samples',
      btnTroExportBatch: 'Export Store Report (.md)',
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
      fFree4: '220+ TRO / policy scanner with Markdown export',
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
      footerDisclaimer: 'Offline formatting and keyword screening based on Regulation (EU) 2023/988 and public trademark guidance; not legal advice. Does not replace an EU Authorized Representative (EC REP).',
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
    traceUrl: 'https://docs.apexsmart.example/manual/cbo-m4',
  };

  const SKU_TEMPLATES = {
    usbc: {
      labelZh: 'USB-C 快充线 · CE',
      labelEn: 'USB-C Fast Cable · CE',
      productName: 'USB-C 100W Braided Fast Charging Cable (2m)',
      sku: 'SF-USB-100W-2M',
      model: 'CB-PD100-2M',
      batch: 'LOT-2026W52-E',
      origin: 'Made in China',
      manufacturer: 'Shenzhen VoltCore Tech Co., Ltd. | Bldg C, Digital Park, Shenzhen 518101, CN | support@voltcore.example',
      ecRep: 'EuroTrust Compliance GmbH | Friedrichstrasse 123, 10117 Berlin, DE | eurep@eurotrust-example.eu',
      category: 'electronics',
      customWarning: 'Max 20V/5A (100W PD) | Use with certified adapters only',
      traceUrl: 'https://docs.voltcore.example/manual/cb-pd100',
      recycleCode: 'PAP 21',
      symbols: {
        ce: true,
        ukca: false,
        weee: true,
        recycle: true,
        isoWarn: true,
        age03: false,
        ecRepBox: true,
        triman: true,
        qrCode: true,
      },
    },
    baby: {
      labelZh: '母婴硅胶餐具 · FR Triman',
      labelEn: 'Baby Silicone Plate · FR Triman',
      productName: 'Food-Grade Silicone Baby Divided Suction Plate',
      sku: 'SF-BABY-PLT-02',
      model: 'BB-SIL-02-SAGE',
      batch: 'LOT-2026W52-B',
      origin: 'Made in China',
      manufacturer: 'Ningbo KindCare Baby Products Co., Ltd. | No.88 Jinshan Rd, Ningbo 315040, CN | care@kindcare.example',
      ecRep: 'EuroTrust Compliance GmbH | Friedrichstrasse 123, 10117 Berlin, DE | eurep@eurotrust-example.eu',
      category: 'general',
      customWarning: 'Food-contact silicone (EU 1935/2004) | Use under adult supervision',
      traceUrl: 'https://docs.kindcare.example/manual/bb-sil-02',
      recycleCode: 'PP 5',
      symbols: {
        ce: false,
        ukca: false,
        weee: false,
        recycle: true,
        isoWarn: true,
        age03: false,
        ecRepBox: true,
        triman: true,
        qrCode: true,
      },
    },
    beauty: {
      labelZh: '便携美容仪 · WEEE+CE',
      labelEn: 'Portable Beauty Wand · WEEE+CE',
      productName: 'Portable Microcurrent Facial Beauty Wand',
      sku: 'SF-BTY-MCW-09',
      model: 'BT-MCW-900',
      batch: 'LOT-2026W52-C',
      origin: 'Made in China',
      manufacturer: 'Guangzhou Lumina Care Instruments Ltd. | Rm 602, Tianhe Hub, Guangzhou 510620, CN | hello@luminacare.example',
      ecRep: 'EuroTrust Compliance GmbH | Friedrichstrasse 123, 10117 Berlin, DE | eurep@eurotrust-example.eu',
      category: 'electronics',
      customWarning: 'Input: 5V DC 1A | Li-ion 800mAh | For external use only',
      traceUrl: 'https://docs.luminacare.example/manual/bt-mcw-900',
      recycleCode: 'PAP 21',
      symbols: {
        ce: true,
        ukca: false,
        weee: true,
        recycle: true,
        isoWarn: true,
        age03: false,
        ecRepBox: true,
        triman: true,
        qrCode: true,
      },
    },
  };

  const SAMPLE_TRO_CSV = [
    'sku,title,bullets,description',
    'SKU-AMZ-001,"Heavy Duty Velcro Phone Grip Compatible with MagSafe & Stanley","Best Seller! Lifetime Warranty and Money Back Guarantee","Safer than Popsocket or OtterBox cases. Eco-friendly packaging."',
    'SKU-AMZ-002,"Plush Cartoon Cat Toy Inspired by Hello Kitty & Kuromi","Soft Squishmallows feel for kids aged 3+","Ideal gift next to Barbie or LEGO brick sets."',
    'SKU-AMZ-003,"FDA Approved Silicone Scalp Massager - 100% Antibacterial","Treats Acne & Cures Eczema with Miracle Instant Results","CE Approved and UL Listed wellness tool."',
    'SKU-AMZ-004,"Silicone Cable Organizer 4-Pack for Desk & Travel","Flexible BPA-free matte finish with clean adhesive base","Tested for everyday cable management in home and office spaces."',
  ].join('\n');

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
      triman: true,
      qrCode: true,
    },
    recycleCode: 'PAP 21',
    barcodeMode: 'compact',
    batchItems: [],
    troFilter: 'all',
    lastTroReport: null,
    troBatchResults: [],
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
      traceUrl: (document.getElementById('fTraceUrl') && document.getElementById('fTraceUrl').value.trim()) || '',
    };
  }

  function getRenderOptions() {
    return {
      sizeId: state.sizeId,
      langs: state.langs.length ? state.langs : ['en'],
      symbols: state.symbols,
      recycleCode: state.recycleCode,
      barcodeMode: state.barcodeMode,
      traceUrl: (document.getElementById('fTraceUrl') && document.getElementById('fTraceUrl').value.trim()) || '',
    };
  }

  function applySkuTemplate(tplId) {
    const tpl = SKU_TEMPLATES[tplId];
    if (!tpl) return;
    document.getElementById('fProductName').value = tpl.productName;
    document.getElementById('fSku').value = tpl.sku;
    document.getElementById('fModel').value = tpl.model;
    document.getElementById('fBatch').value = tpl.batch;
    document.getElementById('fOrigin').value = tpl.origin;
    document.getElementById('fManufacturer').value = tpl.manufacturer;
    document.getElementById('fEcRep').value = tpl.ecRep;
    document.getElementById('fCategory').value = tpl.category;
    document.getElementById('fCustomWarning').value = tpl.customWarning;
    const traceEl = document.getElementById('fTraceUrl');
    if (traceEl) traceEl.value = tpl.traceUrl;

    // Enable all 6 EU languages for complete preview
    state.langs = [...LANG_ORDER];
    document.querySelectorAll('#langCheckGroup input[type="checkbox"]').forEach((cb) => {
      cb.checked = true;
      cb.closest('.chip-check').classList.add('is-active');
    });

    // Apply symbol toggles
    Object.keys(tpl.symbols).forEach((key) => {
      state.symbols[key] = Boolean(tpl.symbols[key]);
      const cb = document.querySelector(`#symbolCheckGroup input[value="${key}"]`);
      if (cb) {
        cb.checked = Boolean(tpl.symbols[key]);
        cb.closest('.chip-check').classList.toggle('is-active', cb.checked);
      }
    });

    // Apply recycle code
    state.recycleCode = tpl.recycleCode;
    const recycleSel = document.getElementById('fRecycleCode');
    if (recycleSel) recycleSel.value = tpl.recycleCode;

    // Highlight active template button
    document.querySelectorAll('#skuTemplateGroup .sku-tpl-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-sku-template') === tplId);
    });

    renderSinglePreview();
    renderBatchGrid();
    const label = state.lang === 'zh' ? tpl.labelZh : tpl.labelEn;
    showToast(state.lang === 'zh' ? `已套用模板：${label}` : `Applied template: ${label}`);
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

  function buildTroChecklistText(report) {
    const r = report || state.lastTroReport || scanListingText(document.getElementById('troInput').value);
    const today = new Date().toISOString().slice(0, 10);
    const isZh = state.lang === 'zh';
    const lines = [
      isZh
        ? `[ComplianceMark GPSR Studio] Listing 安全整改清单 (${today})`
        : `[ComplianceMark GPSR Studio] Listing Safety Remediation Checklist (${today})`,
      isZh
        ? `安全评分: ${r.score}/100 | 高危 TRO: ${r.counts.tro} | 违规下架: ${r.counts.violation} | 夸大慎用: ${r.counts.caution}`
        : `Safety Score: ${r.score}/100 | High TRO: ${r.counts.tro} | Policy Violations: ${r.counts.violation} | Caution: ${r.counts.caution}`,
      '',
    ];
    if (r.findings.length === 0) {
      lines.push(
        isZh
          ? `[PASS] 已扫描 ${(r.text || '').length} 字符，未检测到高危 TRO 商标词、平台违规词或夸大慎用词。`
          : `[PASS] Scanned ${(r.text || '').length} chars. No high-risk TRO, policy violation, or caution terms detected.`
      );
    } else {
      lines.push(isZh ? '待整改项（请逐条替换后重新扫描）：' : 'Action items (replace and re-scan):');
      for (const f of r.findings) {
        const sev = f.severity === 'tro' ? (isZh ? '高危TRO' : 'HIGH-TRO')
          : f.severity === 'violation' ? (isZh ? '违规下架' : 'VIOLATION')
            : (isZh ? '夸大慎用' : 'CAUTION');
        const reason = isZh ? f.reason : f.reasonEn;
        lines.push(`[ ] [${sev}] ${f.term} (x${f.count}) -> ${f.replacement} | ${reason}`);
      }
    }
    lines.push('', isZh ? '— 由 ComplianceMark GPSR Studio 离线生成（不构成正式法律意见）' : '— Generated offline by ComplianceMark GPSR Studio (not legal advice)');
    return lines.join('\n');
  }

  async function copyTroChecklist() {
    const text = buildTroChecklistText(state.lastTroReport);
    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      ta.remove();
    }

    const btn = document.getElementById('copyTroChecklistBtn');
    const lbl = document.getElementById('copyTroBtnLabel');
    const iconCopy = document.getElementById('copyTroIcon');
    const iconDone = document.getElementById('copyTroIconDone');
    if (copied) {
      if (btn) btn.classList.add('btn-copy-ok');
      if (iconCopy) iconCopy.style.display = 'none';
      if (iconDone) iconDone.style.display = 'inline-block';
      if (lbl) lbl.textContent = state.lang === 'zh' ? '已复制整改清单' : 'Checklist Copied';
      showToast(state.lang === 'zh' ? '已复制安全整改清单到剪贴板' : 'Copied safety checklist to clipboard');
      clearTimeout(copyTroChecklist._timer);
      copyTroChecklist._timer = setTimeout(() => {
        if (btn) btn.classList.remove('btn-copy-ok');
        if (iconCopy) iconCopy.style.display = 'inline-block';
        if (iconDone) iconDone.style.display = 'none';
        if (lbl) lbl.textContent = I18N[state.lang].btnCopyTroChecklist;
      }, 2200);
    } else {
      showToast(state.lang === 'zh' ? '当前环境不支持自动复制，请使用导出 .md' : 'Clipboard blocked; please use Export (.md)');
    }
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

  function parseCsvMatrix(rawText) {
    const text = String(rawText || '').replace(/^\uFEFF/, '');
    const rows = [];
    let row = [];
    let cell = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') { cell += '"'; i += 1; }
        else if (ch === '"') { inQuotes = false; }
        else { cell += ch; }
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
    return rows.filter((r) => r.some((v) => v.length > 0));
  }

  function runTroBatchScan(csvText) {
    const matrix = parseCsvMatrix(csvText);
    if (matrix.length === 0) {
      state.troBatchResults = [];
      renderTroBatchResults();
      return;
    }
    const header = matrix[0].map((h) => h.toLowerCase().replace(/[^a-z0-9_]/g, ''));
    const hasHeader = header.includes('sku') || header.includes('title');
    const start = hasHeader ? 1 : 0;
    const findCol = (names, fb) => {
      for (const n of names) {
        const idx = header.indexOf(n);
        if (idx !== -1) return idx;
      }
      return fb;
    };
    const iSku = hasHeader ? findCol(['sku', 'asin', 'id'], 0) : 0;
    const iTitle = hasHeader ? findCol(['title', 'name', 'product_title'], 1) : 1;
    const iBullets = hasHeader ? findCol(['bullets', 'bullet_points', 'features'], 2) : 2;
    const iDesc = hasHeader ? findCol(['description', 'desc', 'body'], 3) : 3;

    const results = [];
    for (let i = start; i < matrix.length; i += 1) {
      const r = matrix[i];
      const sku = r[iSku] || `ROW-${i}`;
      const combined = [r[iTitle] || '', r[iBullets] || '', r[iDesc] || ''].filter(Boolean).join('\n');
      const report = scanListingText(combined);
      results.push({ sku, title: r[iTitle] || '', report });
    }
    state.troBatchResults = results;
    renderTroBatchResults();
  }

  function renderTroBatchResults() {
    const badge = document.getElementById('troBulkCountBadge');
    const box = document.getElementById('troBatchResults');
    if (!badge || !box) return;
    const rows = state.troBatchResults || [];
    badge.textContent = `${rows.length} SKUs`;
    if (rows.length === 0) {
      box.innerHTML = `<div class="alert-box">${state.lang === 'zh' ? '点击“载入 4 款示例”或上传你的 Amazon/Temu 商品 CSV，一次扫描整店 TRO 高危词。' : 'Click Load 4 Samples or upload your listing CSV to batch-scan your storefront.'}</div>`;
      return;
    }
    const bodyHtml = rows.map((item) => {
      const r = item.report;
      const scCls = r.score >= 85 ? 'ok' : r.score >= 60 ? 'warn' : 'danger';
      const topTerms = r.findings.slice(0, 4).map((f) => {
        const cls = f.severity === 'tro' ? 'danger' : f.severity === 'violation' ? 'warn' : '';
        return `<span class="spec-badge ${cls}">${escapeHtml(f.term)}${f.lawFirm ? ' · ' + escapeHtml(f.lawFirm) : ''}</span>`;
      }).join('');
      const more = r.findings.length > 4 ? `<span class="spec-badge">+${r.findings.length - 4}</span>` : '';
      return `
        <tr>
          <td class="mono"><strong>${escapeHtml(item.sku)}</strong></td>
          <td class="tabular"><span class="spec-badge ${scCls}">${r.score}/100</span></td>
          <td class="tabular">${r.counts.tro} / ${r.counts.violation} / ${r.counts.caution}</td>
          <td><div class="tro-bulk-terms">${topTerms || `<span class="spec-badge ok">PASS</span>`}${more}</div></td>
        </tr>`;
    }).join('');
    box.innerHTML = `
      <div class="tro-bulk-table-wrap">
        <table class="tro-bulk-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>${state.lang === 'zh' ? '安全分' : 'Score'}</th>
              <th>${state.lang === 'zh' ? 'TRO / 违规 / 慎用' : 'TRO / Viol / Caut'}</th>
              <th>${state.lang === 'zh' ? '核心命中词（含律所标注）' : 'Top Flagged Terms'}</th>
            </tr>
          </thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      </div>`;
  }

  function exportTroBatchMarkdown() {
    const rows = state.troBatchResults || [];
    if (rows.length === 0) {
      showToast(state.lang === 'zh' ? '请先载入或上传 Listing CSV' : 'Load or upload a Listing CSV first');
      return;
    }
    const lines = [
      '# ComplianceMark GPSR Studio — Storefront Bulk TRO Audit Report',
      '',
      `- Generated: ${new Date().toISOString().slice(0, 10)}`,
      `- Total SKUs Scanned: **${rows.length}**`,
      `- Lexicon Coverage: **${TRO_LEXICON.length} terms** (GBC / Keith / David / HSP / Sriplaw / AM Sullivan + Platform Policies)`,
      '',
      '| SKU | Safety Score | High TRO | Violations | Caution | Flagged Terms & Replacements |',
      '| :--- | :---: | :---: | :---: | :---: | :--- |',
    ];
    for (const item of rows) {
      const r = item.report;
      const fixStr = r.findings.map((f) => `\`${f.term}\` → \`${f.replacement}\``).join('; ') || 'PASS';
      lines.push(`| \`${item.sku}\` | ${r.score}/100 | ${r.counts.tro} | ${r.counts.violation} | ${r.counts.caution} | ${fixStr} |`);
    }
    lines.push('', '---', 'Generated 100% offline by **ComplianceMark GPSR Studio** (SoloForge Labs).');
    downloadFile('storefront-tro-bulk-report.md', lines.join('\n'), 'text/markdown;charset=utf-8');
    showToast(state.lang === 'zh' ? '已导出整店避雷报告 .md' : 'Exported bulk TRO report .md');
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
    ['fProductName', 'fSku', 'fModel', 'fBatch', 'fOrigin', 'fManufacturer', 'fEcRep', 'fCategory', 'fCustomWarning', 'fTraceUrl']
      .forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', renderSinglePreview);
        el.addEventListener('change', renderSinglePreview);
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

    // One-click Industry SKU Templates
    document.querySelectorAll('#skuTemplateGroup .sku-tpl-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applySkuTemplate(btn.getAttribute('data-sku-template'));
      });
    });

    // Reset sample label
    document.getElementById('resetSampleLabelBtn').addEventListener('click', () => {
      document.querySelectorAll('#skuTemplateGroup .sku-tpl-btn').forEach((b) => b.classList.remove('active'));
      document.getElementById('fProductName').value = SAMPLE_SINGLE.productName;
      document.getElementById('fSku').value = SAMPLE_SINGLE.sku;
      document.getElementById('fModel').value = SAMPLE_SINGLE.model;
      document.getElementById('fBatch').value = SAMPLE_SINGLE.batch;
      document.getElementById('fOrigin').value = SAMPLE_SINGLE.origin;
      document.getElementById('fManufacturer').value = SAMPLE_SINGLE.manufacturer;
      document.getElementById('fEcRep').value = SAMPLE_SINGLE.ecRep;
      document.getElementById('fCategory').value = SAMPLE_SINGLE.category;
      document.getElementById('fCustomWarning').value = SAMPLE_SINGLE.customWarning;
      const traceEl = document.getElementById('fTraceUrl');
      if (traceEl) traceEl.value = SAMPLE_SINGLE.traceUrl;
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
    const copyTroBtn = document.getElementById('copyTroChecklistBtn');
    if (copyTroBtn) copyTroBtn.addEventListener('click', copyTroChecklist);

    // Bulk TRO Listing CSV scanner
    const troCsvInput = document.getElementById('troCsvFile');
    document.getElementById('troChooseCsvBtn').addEventListener('click', () => troCsvInput.click());
    troCsvInput.addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        runTroBatchScan(String(reader.result || ''));
        showToast(state.lang === 'zh' ? `已扫描 ${state.troBatchResults.length} 款 Listing` : `Scanned ${state.troBatchResults.length} listings`);
      };
      reader.readAsText(f, 'utf-8');
    });
    document.getElementById('troDownloadCsvSampleBtn').addEventListener('click', () => {
      downloadFile('listing-tro-scan-template.csv', '\uFEFF' + SAMPLE_TRO_CSV, 'text/csv;charset=utf-8');
      showToast(state.lang === 'zh' ? '已下载 Listing CSV 模板' : 'Downloaded Listing CSV template');
    });
    document.getElementById('troLoadSampleCsvBtn').addEventListener('click', () => {
      runTroBatchScan(SAMPLE_TRO_CSV);
      showToast(state.lang === 'zh' ? '已扫描 4 款示例 Listing' : 'Scanned 4 sample listings');
    });
    document.getElementById('troExportBatchMdBtn').addEventListener('click', exportTroBatchMarkdown);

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
    runTroBatchScan(SAMPLE_TRO_CSV);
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
