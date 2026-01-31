"use strict";
// Simplified web vitals chunk for React Native WebView compatibility
(function() {
  // Mock web vitals functions to prevent errors
  const mockWebVitals = {
    getCLS: function(callback) {
      // Mock Cumulative Layout Shift
      setTimeout(() => callback({ value: 0, delta: 0 }), 100);
    },
    getFCP: function(callback) {
      // Mock First Contentful Paint
      setTimeout(() => callback({ value: 1000, delta: 1000 }), 100);
    },
    getFID: function(callback) {
      // Mock First Input Delay
      setTimeout(() => callback({ value: 50, delta: 50 }), 100);
    },
    getLCP: function(callback) {
      // Mock Largest Contentful Paint
      setTimeout(() => callback({ value: 1500, delta: 1500 }), 100);
    },
    getTTFB: function(callback) {
      // Mock Time to First Byte
      setTimeout(() => callback({ value: 200, delta: 200 }), 100);
    }
  };

  // Export for webpack
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = mockWebVitals;
  } else if (typeof self !== 'undefined') {
    self.webpackChunkthree_apple = self.webpackChunkthree_apple || [];
    self.webpackChunkthree_apple.push([[453], {
      453: function(module, exports, require) {
        exports.getCLS = mockWebVitals.getCLS;
        exports.getFCP = mockWebVitals.getFCP;
        exports.getFID = mockWebVitals.getFID;
        exports.getLCP = mockWebVitals.getLCP;
        exports.getTTFB = mockWebVitals.getTTFB;
      }
    }]);
  }
})();
//# sourceMappingURL=453.e341e6b7.chunk.js.map