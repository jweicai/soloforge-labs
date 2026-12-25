/**
 * ComplianceMark GPSR Studio — Runtime Configuration
 *
 * Strictly public configuration and ECDSA P-256 public verification key (JWK).
 * Never store private signing keys or webhook secrets in this file.
 */
(function attachGpsrConfig(globalScope) {
  'use strict';

  const GPSR_CONFIG = Object.freeze({
    productId: 'gpsr-compliance-studio',
    productName: 'ComplianceMark GPSR Studio',
    version: '1.0.0',
    companyName: 'SoloForge Labs',
    supportEmail: 'support@soloforgelabs.com',
    siteUrl: 'https://gpsr.soloforgelabs.com',
    effectiveDate: '2026-12-25',
    freeBatchPreviewLimit: 2,
    pricing: Object.freeze({
      free: Object.freeze({ cny: '¥0', usd: '$0' }),
      express: Object.freeze({ cny: '¥19.9', usd: '$4.9', maxSkus: 50 }),
      pro: Object.freeze({ cny: '¥99', usd: '$29' }),
    }),
    paymentChannels: Object.freeze({
      domestic: Object.freeze(['mianbaoduo', 'wechat_merchant']),
      global: Object.freeze(['polar', 'creem', 'paddle']),
    }),
    legalUrls: Object.freeze({
      privacy: './privacy.html',
      terms: './terms.html',
      refund: './refund.html',
    }),
    // ECDSA P-256 public key JWK for offline GPS1. signature verification.
    publicKeyJwk: Object.freeze({
      kty: 'EC',
      crv: 'P-256',
      x: 'uNOoR7LoBSkabYSFff6FYEZYMx99eE8JksX8nDSacwI',
      y: '0063XhZK-oMSomcVCSvmqJ5UpTHrtU2fIiJN3mxzUWc',
    }),
  });

  if (typeof window !== 'undefined') {
    window.GPSR_CONFIG = GPSR_CONFIG;
  } else if (globalScope) {
    globalScope.GPSR_CONFIG = GPSR_CONFIG;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GPSR_CONFIG;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
