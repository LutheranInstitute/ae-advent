/* Loads the shared lib and all 12 days into globalThis.AE (Node). */
const path = require("path");
require(path.join(__dirname, "_lib.js"));
for (let n = 1; n <= 12; n++) require(path.join(__dirname, `day${String(n).padStart(2, "0")}.js`));
module.exports = globalThis.AE;
