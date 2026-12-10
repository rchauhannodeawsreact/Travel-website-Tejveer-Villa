// Vite 5 calls crypto.getRandomValues on Node's crypto module. Node 16 exposes
// that API through crypto.webcrypto, so bridge it before Vite loads.
const nodeCrypto = require('node:crypto')

if (typeof nodeCrypto.getRandomValues !== 'function' && nodeCrypto.webcrypto) {
  nodeCrypto.getRandomValues = nodeCrypto.webcrypto.getRandomValues.bind(nodeCrypto.webcrypto)
}
