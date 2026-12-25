/**
 * LuminaSign Studio — Public Storefront Configuration
 *
 * Strictly contains public retail USD pricing, visual presets, and contact
 * metadata. No internal supplier or cost fields are stored in this file.
 */
(function attachLuminaSignConfig(globalScope) {
  'use strict';

  const LUMINASIGN_CONFIG = Object.freeze({
    brandName: 'LuminaSign Studio',
    tagline: 'Commercial Custom LED & Backlit Signage · Direct to Door',
    companyName: 'SoloForge Labs',
    version: '1.0.0',
    currency: 'USD',
    currencySymbol: '$',
    supportEmail: 'support@soloforgelabs.com',
    orderEmail: 'hello@luminasign.co',
    leadTimeEn: '7–10 Business Days Express Door-to-Door',
    leadTimeZh: '7–10 个工作日国际特快直达门对门',
    warrantyYears: 2,
    effectiveDate: '2026-12-25',

    // Optional external checkout URLs (Merchant of Record: Polar.sh / Creem / Paddle).
    // When empty, orders seamlessly route through the specification export + email invoice flow.
    checkoutUrl: '',
    checkoutUrls: Object.freeze({
      polar: '',
      creem: '',
      paddle: '',
    }),

    addons: Object.freeze({
      remote_dimmer: Object.freeze({
        retailUsd: 19,
        labelEn: 'RF Wireless Remote Dimmer & Effects',
        labelZh: '无线遥控调光器（亮度调节/呼吸模式）',
      }),
    }),

    sizes: Object.freeze([
      Object.freeze({
        id: 'S',
        code: 'S',
        widthCm: 50,
        widthIn: 20,
        labelEn: 'Small',
        labelZh: '小号 S',
        wallEn: '4–6 ft wall',
        wallZh: '1.2–1.8 米墙面',
        scaleRatio: 0.56,
      }),
      Object.freeze({
        id: 'M',
        code: 'M',
        widthCm: 75,
        widthIn: 30,
        labelEn: 'Medium',
        labelZh: '中号 M',
        wallEn: '6–8 ft wall',
        wallZh: '1.8–2.4 米墙面',
        scaleRatio: 0.70,
      }),
      Object.freeze({
        id: 'L',
        code: 'L',
        widthCm: 100,
        widthIn: 40,
        labelEn: 'Large',
        labelZh: '大号 L',
        wallEn: '8–12 ft wall',
        wallZh: '2.4–3.6 米墙面',
        scaleRatio: 0.82,
      }),
      Object.freeze({
        id: 'XL',
        code: 'XL',
        widthCm: 125,
        widthIn: 50,
        labelEn: 'X-Large',
        labelZh: '加大 XL',
        wallEn: '10–14 ft wall',
        wallZh: '3.0–4.2 米墙面',
        scaleRatio: 0.92,
      }),
      Object.freeze({
        id: 'XXL',
        code: 'XXL',
        widthCm: 150,
        widthIn: 60,
        labelEn: 'Commercial XXL',
        labelZh: '旗舰 XXL',
        wallEn: '12–18 ft wall',
        wallZh: '3.6–5.5 米墙面',
        scaleRatio: 1.0,
      }),
    ]),

    crafts: Object.freeze([
      Object.freeze({
        id: 'neon_indoor_ready',
        labelEn: 'Flexible Silicone LED Neon',
        labelZh: '硅胶柔性 LED 霓虹',
        descEn: 'Hand-bent glowing silicone tubes on crystal acrylic.',
        descZh: '高亮柔性硅胶灯带，手工贴合亚克力背板。',
      }),
      Object.freeze({
        id: 'acrylic_halo_backlit',
        labelEn: 'Brushed Metal Halo Backlit',
        labelZh: '拉丝金属背光立体字',
        descEn: 'Floating dimensional faces with warm rear wall aura.',
        descZh: '金属质感立体面板，柔和背光晕染墙面。',
      }),
      Object.freeze({
        id: 'commercial_double_layer',
        labelEn: 'Double-Layer UV + High-CRI',
        labelZh: '双层 UV 高显指商业字',
        descEn: 'Architectural layered acrylic engraved for storefronts.',
        descZh: '双层精雕亚克力配高显指商用光源，橱窗旗舰。',
      }),
    ]),

    protections: Object.freeze([
      Object.freeze({
        id: 'indoor',
        labelEn: 'Indoor Standard',
        labelZh: '室内标准防护',
        descEn: 'Dry interiors, cafés, reception desks & studios.',
        descZh: '适合咖啡馆、沙龙、前台与室内打卡墙。',
      }),
      Object.freeze({
        id: 'outdoor_ip67',
        labelEn: 'Outdoor IP67 Waterproof',
        labelZh: '户外 IP67 防水全密封',
        descEn: 'Sealed against rain, humidity & exterior storefronts.',
        descZh: '全灌胶密封结构，无惧雨水与户外潮湿门头。',
      }),
    ]),

    fonts: Object.freeze([
      Object.freeze({ id: 'modern_sans', labelEn: 'Modern Sans', labelZh: '现代无衬线', sample: 'Studio' }),
      Object.freeze({ id: 'luxury_serif', labelEn: 'Luxury Serif', labelZh: '轻奢衬线体', sample: 'Atelier' }),
      Object.freeze({ id: 'script_neon', labelEn: 'Script Neon', labelZh: '手写霓虹体', sample: 'Velvet' }),
      Object.freeze({ id: 'bold_condensed', labelEn: 'Bold Condensed', labelZh: '醒目窄体黑', sample: 'OPEN' }),
    ]),

    colors: Object.freeze([
      Object.freeze({ id: 'warm_white', labelEn: 'Warm White', labelZh: '暖白光', hex: '#FFD699', core: '#FFF9ED', kelvin: '2900K' }),
      Object.freeze({ id: 'ice_cyan', labelEn: 'Ice Cyan', labelZh: '冰青蓝', hex: '#38BDF8', core: '#ECFEFF', kelvin: '470nm' }),
      Object.freeze({ id: 'electric_emerald', labelEn: 'Electric Emerald', labelZh: '祖母绿', hex: '#34D399', core: '#ECFDF5', kelvin: '520nm' }),
      Object.freeze({ id: 'sunset_amber', labelEn: 'Sunset Amber', labelZh: '落日琥珀', hex: '#FB923C', core: '#FFF7ED', kelvin: '2200K' }),
      Object.freeze({ id: 'rose_pink', labelEn: 'Rose Pink', labelZh: '玫瑰粉', hex: '#F472B6', core: '#FDF2F8', kelvin: 'Rose' }),
      Object.freeze({ id: 'ultraviolet', labelEn: 'Ultraviolet', labelZh: '霓虹紫', hex: '#A855F7', core: '#FAF5FF', kelvin: '400nm' }),
      Object.freeze({ id: 'signal_red', labelEn: 'Signal Red', labelZh: '信号红', hex: '#F87171', core: '#FEF2F2', kelvin: '625nm' }),
      Object.freeze({ id: 'pure_daylight', labelEn: 'Pure Daylight', labelZh: '正白日光', hex: '#F8FAFC', core: '#FFFFFF', kelvin: '6500K' }),
    ]),

    backings: Object.freeze([
      Object.freeze({ id: 'cut_to_shape', labelEn: 'Cut to Shape', labelZh: '异形精切轮廓' }),
      Object.freeze({ id: 'rectangle_panel', labelEn: 'Rectangle Panel', labelZh: '直角矩形整板' }),
      Object.freeze({ id: 'rounded_pill', labelEn: 'Rounded Pill', labelZh: '圆角跑道整板' }),
    ]),

    plugs: Object.freeze([
      Object.freeze({ id: 'US', labelEn: 'US · UL Listed', labelZh: '美规 · UL', regionEn: 'North America (110–240V)', regionZh: '北美宽压' }),
      Object.freeze({ id: 'UK', labelEn: 'UK · BS1363', labelZh: '英规 · UKCA', regionEn: 'United Kingdom (110–240V)', regionZh: '英国宽压' }),
      Object.freeze({ id: 'EU', labelEn: 'EU · CE', labelZh: '欧规 · CE', regionEn: 'Europe (110–240V)', regionZh: '欧洲宽压' }),
      Object.freeze({ id: 'AU', labelEn: 'AU · SAA', labelZh: '澳规 · SAA', regionEn: 'Australia / NZ (110–240V)', regionZh: '澳新宽压' }),
    ]),

    walls: Object.freeze([
      Object.freeze({ id: 'espresso_brick', labelEn: 'Espresso Brick Café', labelZh: '复古砖墙咖啡馆' }),
      Object.freeze({ id: 'warm_plaster', labelEn: 'Warm Plaster Salon', labelZh: '暖调肌理沙龙' }),
      Object.freeze({ id: 'dark_concrete', labelEn: 'Dark Concrete Gym', labelZh: '暗灰水泥健身房' }),
      Object.freeze({ id: 'midnight_slate', labelEn: 'Midnight Slate Boutique', labelZh: '午夜石板买手店' }),
    ]),

    skuPrices: Object.freeze({
      'S|neon_indoor_ready|indoor': Object.freeze({ retailUsd: 169, localShopUsd: 450 }),
      'S|neon_indoor_ready|outdoor_ip67': Object.freeze({ retailUsd: 209, localShopUsd: 520 }),
      'S|acrylic_halo_backlit|indoor': Object.freeze({ retailUsd: 189, localShopUsd: 520 }),
      'S|acrylic_halo_backlit|outdoor_ip67': Object.freeze({ retailUsd: 229, localShopUsd: 590 }),
      'S|commercial_double_layer|indoor': Object.freeze({ retailUsd: 209, localShopUsd: 560 }),
      'S|commercial_double_layer|outdoor_ip67': Object.freeze({ retailUsd: 249, localShopUsd: 630 }),

      'M|neon_indoor_ready|indoor': Object.freeze({ retailUsd: 199, localShopUsd: 560 }),
      'M|neon_indoor_ready|outdoor_ip67': Object.freeze({ retailUsd: 249, localShopUsd: 650 }),
      'M|acrylic_halo_backlit|indoor': Object.freeze({ retailUsd: 239, localShopUsd: 660 }),
      'M|acrylic_halo_backlit|outdoor_ip67': Object.freeze({ retailUsd: 289, localShopUsd: 750 }),
      'M|commercial_double_layer|indoor': Object.freeze({ retailUsd: 259, localShopUsd: 720 }),
      'M|commercial_double_layer|outdoor_ip67': Object.freeze({ retailUsd: 309, localShopUsd: 810 }),

      'L|neon_indoor_ready|indoor': Object.freeze({ retailUsd: 259, localShopUsd: 720 }),
      'L|neon_indoor_ready|outdoor_ip67': Object.freeze({ retailUsd: 319, localShopUsd: 830 }),
      'L|acrylic_halo_backlit|indoor': Object.freeze({ retailUsd: 309, localShopUsd: 840 }),
      'L|acrylic_halo_backlit|outdoor_ip67': Object.freeze({ retailUsd: 369, localShopUsd: 950 }),
      'L|commercial_double_layer|indoor': Object.freeze({ retailUsd: 329, localShopUsd: 920 }),
      'L|commercial_double_layer|outdoor_ip67': Object.freeze({ retailUsd: 399, localShopUsd: 1030 }),

      'XL|neon_indoor_ready|indoor': Object.freeze({ retailUsd: 349, localShopUsd: 920 }),
      'XL|neon_indoor_ready|outdoor_ip67': Object.freeze({ retailUsd: 419, localShopUsd: 1050 }),
      'XL|acrylic_halo_backlit|indoor': Object.freeze({ retailUsd: 399, localShopUsd: 1060 }),
      'XL|acrylic_halo_backlit|outdoor_ip67': Object.freeze({ retailUsd: 479, localShopUsd: 1190 }),
      'XL|commercial_double_layer|indoor': Object.freeze({ retailUsd: 429, localShopUsd: 1140 }),
      'XL|commercial_double_layer|outdoor_ip67': Object.freeze({ retailUsd: 509, localShopUsd: 1270 }),

      'XXL|neon_indoor_ready|indoor': Object.freeze({ retailUsd: 429, localShopUsd: 1120 }),
      'XXL|neon_indoor_ready|outdoor_ip67': Object.freeze({ retailUsd: 509, localShopUsd: 1270 }),
      'XXL|acrylic_halo_backlit|indoor': Object.freeze({ retailUsd: 489, localShopUsd: 1260 }),
      'XXL|acrylic_halo_backlit|outdoor_ip67': Object.freeze({ retailUsd: 569, localShopUsd: 1360 }),
      'XXL|commercial_double_layer|indoor': Object.freeze({ retailUsd: 519, localShopUsd: 1320 }),
      'XXL|commercial_double_layer|outdoor_ip67': Object.freeze({ retailUsd: 589, localShopUsd: 1399 }),
    }),
  });

  globalScope.LUMINASIGN_CONFIG = LUMINASIGN_CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
