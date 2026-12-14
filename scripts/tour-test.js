import { chromium } from "playwright-core";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4199, strictPort: true },
});
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1180, height: 740 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://127.0.0.1:4199/MYPortfolio/?mode=cinematic");
  await p.waitForSelector("canvas[data-level]");
  await p.evaluate(() => {
    window.scenes = [];
    new MutationObserver(() => {
      const chapter = document.querySelector(".worldCopy h1")?.textContent;
      if (chapter && !window.scenes.includes(chapter))
        window.scenes.push(chapter);
    }).observe(document.querySelector("#filmScene"), { childList: true });
  });
  await p.locator("[data-film=tour]").first().click();
  const start = Date.now();
  await p.waitForSelector('[data-film="case:attendance"]', { timeout: 115000 });
  assert.match(await p.textContent("#caption"), /Flutter application/);
  await p.waitForSelector("[data-scene=ending]", { timeout: 135000 });
  await p.waitForTimeout(5500);
  console.log("Tour seconds", (Date.now() - start) / 1000);
  await p.screenshot({ path: "docs/film/ending.jpg", quality: 94 });
  const chapters = await p.evaluate(() => window.scenes);
  console.log(chapters);
  assert.equal(chapters.length, 10);
  assert.deepEqual(errors, []);
} finally {
  await b.close();
  server.httpServer.close();
}
