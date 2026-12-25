/**
 * GeoPulse Exporter — Production Runtime Configuration
 *
 * Loaded before application scripts. Contains strictly public configuration
 * and the isolated ECDSA P-256 public verification key (JWK).
 * Never include private signing material or webhook secrets in this file.
 */
(function attachGeoPulseConfig(globalScope) {
  'use strict';

  const GEOPULSE_CONFIG = Object.freeze({
    productId: 'geopulse-exporter',
    productName: 'GeoPulse Exporter',
    version: '1.0.0',
    tokenPrefix: 'GEO1',
    companyName: 'SoloForge Labs',
    supportEmail: 'support@soloforgelabs.com',
    effectiveDate: '2026-12-25',
    siteUrl: 'https://geopulse.soloforgelabs.com',
    checkoutUrls: Object.freeze({
      mianbaoduo: '',
      wechat_merchant: '',
      alipay: '',
      polar: '',
      creem: '',
      paddle: '',
    }),
    paymentRails: Object.freeze({
      global: Object.freeze(['Polar.sh', 'Creem', 'Paddle']),
      domestic: Object.freeze(['面包多', '微信商户号', '支付宝']),
    }),
    legalUrls: Object.freeze({
      privacy: './privacy.html',
      terms: './terms.html',
      refund: './refund.html',
    }),
    // Isolated ECDSA P-256 public key JWK for offline GEO1 signature verification.
    publicKeyJwk: Object.freeze({
      kty: 'EC',
      crv: 'P-256',
      x: 'wKwiuYity9q91rV99EQ7_CHMrx2ph7JA-IASUlZvkX8',
      y: 'GiLaYXPWKv_8uhjalUaw1PPiiEOgbluzY46dCPQeS0I',
    }),
  });

  if (typeof window !== 'undefined') {
    window.GEOPULSE_CONFIG = GEOPULSE_CONFIG;
  } else if (globalScope) {
    globalScope.GEOPULSE_CONFIG = GEOPULSE_CONFIG;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GEOPULSE_CONFIG;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
