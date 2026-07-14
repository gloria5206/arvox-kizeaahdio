const fs = require("fs");
const path = require("path");

const root = __dirname;
const src = path.join(root, "src");
const out = path.join(root, "public");

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });
