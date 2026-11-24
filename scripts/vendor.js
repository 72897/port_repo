// Copies the Bootstrap files the page uses out of node_modules
const fs = require("node:fs");

for (const file of ["css/bootstrap.min.css", "js/bootstrap.bundle.min.js"]) {
  fs.copyFileSync(`node_modules/bootstrap/dist/${file}`, `vendor/bootstrap/${file}`);
}
