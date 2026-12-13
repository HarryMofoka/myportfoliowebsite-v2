import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("constants contain Harry Mofoka data with zero Adrian/JS Mastery placeholders", () => {
  const src = fs.readFileSync(path.join(root, "src", "constants", "index.js"), "utf8");
  assert.equal(/adrian|jsmastery|JavaScript-Mastery-Pro|https:\/\/google\.com/i.test(src), false);
  assert.match(src, /HarryMofoka/);
  assert.match(src, /\/files\/resume\.pdf/);
});

test("Vite aliases and jsconfig compilerOptions are properly configured", () => {
  const vite = fs.readFileSync(path.join(root, "vite.config.js"), "utf8");
  assert.match(vite, /"#constants".*src\/constants/);
  assert.match(vite, /"#windows"/);
  const jsconfig = JSON.parse(fs.readFileSync(path.join(root, "jsconfig.json"), "utf8"));
  assert.ok(jsconfig.compilerOptions, "compilerOptions must be spelled correctly");
});

test("CSS has valid /images/wallpaper.png path and no duplicated stylesheet", () => {
  const css = fs.readFileSync(path.join(root, "src", "index.css"), "utf8");
  assert.equal(css.includes('url("public/images/wallpaper.png")'), false);
  assert.match(css, /url\("\/images\/wallpaper\.png"\)/);
  assert.equal(css.split("@theme").length - 1, 1);
});

test("Welcome and Navbar include screen-reader ARIA semantics and reduced-motion checks", () => {
  const welcome = fs.readFileSync(path.join(root, "components", "welcome.jsx"), "utf8");
  assert.match(welcome, /aria-hidden="true"/);
  assert.match(welcome, /prefers-reduced-motion/);
  const navbar = fs.readFileSync(path.join(root, "components", "navbar.jsx"), "utf8");
  assert.match(navbar, /<button/);
  assert.match(navbar, /dateTime=/);
});

test("index.html declares image/png favicon and Open Graph metadata", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(html, /type="image\/png"/);
  assert.match(html, /meta\s+name="description"/);
  assert.match(html, /property="og:title"/);
});
