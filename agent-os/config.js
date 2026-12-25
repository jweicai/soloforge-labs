/**
 * OPC Agent OS — Production Runtime Configuration
 *
 * Loaded prior to application scripts. Contains strictly public configuration
 * and the isolated ECDSA P-256 public verification key (JWK).
 * Never store private signing keys or webhook secrets in this file.
 */
(function attachAgentOsConfig(globalScope) {
  'use strict';

  const AGENTOS_CONFIG = Object.freeze({
    productId: 'opc-agent-os',
    productName: 'OPC Agent OS',
    version: '1.0.0',
    tokenPrefix: 'AOS1',
    companyName: 'SoloForge Labs',
    supportEmail: 'support@soloforgelabs.com',
    siteUrl: 'https://agentos.soloforgelabs.com',
    fxRateUsdToCny: 7.20,
    launchkitUrl: '../solopay/index.html',
    // Set to your deployed Cloudflare Worker URL (e.g. https://agentos-license.soloforgelabs.com)
    // to enable online + offline dual license verification.
    verifyEndpoint: '',
    // Fill with the signed download URL or object storage address for the commercial ZIP bundle.
    downloadBundleUrl: '',
    checkoutUrls: Object.freeze({
      mianbaoduo: '',
      wechat_merchant: '',
      polar: '',
      creem: '',
      paddle: '',
    }),
    pricing: Object.freeze({
      core: Object.freeze({
        cn: Object.freeze({
          amount: 299,
          currency: 'CNY',
          symbol: '¥',
          label: '¥299',
        }),
        global: Object.freeze({
          amount: 99,
          currency: 'USD',
          symbol: '$',
          label: '$99',
        }),
      }),
      annual: Object.freeze({
        cn: Object.freeze({
          amount: 99,
          currency: 'CNY',
          symbol: '¥',
          label: '¥99/年',
        }),
        global: Object.freeze({
          amount: 39,
          currency: 'USD',
          symbol: '$',
          label: '$39/yr',
        }),
      }),
      team: Object.freeze({
        cn: Object.freeze({
          amount: 1999,
          currency: 'CNY',
          symbol: '¥',
          label: '¥1,999',
        }),
        global: Object.freeze({
          amount: 499,
          currency: 'USD',
          symbol: '$',
          label: '$499',
        }),
      }),
    }),
    legalUrls: Object.freeze({
      privacy: './privacy.html',
      terms: './terms.html',
      refund: './refund.html',
    }),
    // Isolated ECDSA P-256 public key JWK for offline AOS1 signature verification.
    publicKeyJwk: Object.freeze({
      kty: 'EC',
      crv: 'P-256',
      x: '9C3M4L6hsGo7hucl8TN9x3Ml0HVnm6FdOYnX6J1OCLc',
      y: 'VdfIcgRdfLr1NrPGEtiQ2C0KwsJAtU9smlIe76_HyS4',
    }),
  });

  if (typeof window !== 'undefined') {
    window.AGENTOS_CONFIG = AGENTOS_CONFIG;
  } else if (globalScope) {
    globalScope.AGENTOS_CONFIG = AGENTOS_CONFIG;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AGENTOS_CONFIG;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
