/**
 * SoloPay & LaunchKit — Production Runtime Configuration
 *
 * Loaded prior to application scripts. Contains strictly public configuration
 * and the ECDSA P-256 public verification key (JWK).
 * Never store private signing keys or webhook secrets in this file.
 */
(function attachSoloPayConfig(globalScope) {
  'use strict';

  const SOLOPAY_CONFIG = Object.freeze({
    productId: 'solopay-launchkit',
    productName: 'SoloPay & LaunchKit',
    version: '1.0.0',
    companyName: 'SoloForge Labs',
    supportEmail: 'support@soloforgelabs.com',
    siteUrl: 'https://solopay.soloforgelabs.com',
    fxRateUsdToCny: 7.20,
    // Set to your deployed Cloudflare Worker URL (e.g. https://license.soloforgelabs.com)
    // to enable online + offline dual license verification.
    verifyEndpoint: '',
    checkoutUrls: Object.freeze({
      mianbaoduo: '',
      wechat_merchant: '',
      polar: '',
      creem: '',
    }),
    pricing: Object.freeze({
      cn: Object.freeze({
        amount: 69,
        currency: 'CNY',
        symbol: '¥',
        label: '¥69',
      }),
      global: Object.freeze({
        amount: 29,
        currency: 'USD',
        symbol: '$',
        label: '$29',
      }),
    }),
    legalUrls: Object.freeze({
      privacy: './privacy.html',
      terms: './terms.html',
      refund: './refund.html',
    }),
    // ECDSA P-256 public key JWK for offline SLK1 signature verification.
    publicKeyJwk: Object.freeze({
      kty: 'EC',
      crv: 'P-256',
      x: '1jcNhsCok_PVUf3lNsRCzcPyPylO4EsEXwO4OHFjozk',
      y: 'wrP4jUEG3GfJOBxnnfXc4rDZHqmf4Sk5bqn2s7uEx5M',
    }),
  });

  if (typeof window !== 'undefined') {
    window.SOLOPAY_CONFIG = SOLOPAY_CONFIG;
  } else if (globalScope) {
    globalScope.SOLOPAY_CONFIG = SOLOPAY_CONFIG;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SOLOPAY_CONFIG;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
