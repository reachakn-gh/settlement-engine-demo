const { normalizeSettlement } = require('./settlement');
if (normalizeSettlement({ amount: 125 }) !== 125) process.exit(1);
console.log('settlement compatibility verified');
