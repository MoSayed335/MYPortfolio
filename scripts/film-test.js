import { chromium } from "playwright-core";
import { preview } from "vite";
import assert from "node:assert/strict";
import fs from "node:fs";
import { certificates, resumes, projects } from "../src/data.js";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4198, strictPort: true },
});
const url = "http://127.0.0.1:4198/MYPortfolio/";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
p.setDefaultTimeout(12000);
const errors = [],
  requests = [];
p.on("pageerror", (e) => {
  errors.push(e.message);
  console.log(e.message);
});
p.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
p.on("response", (r) => {
  requests.push(r.url());
  if (r.status() >= 400) errors.push(r.url());
});
const wait = (t) => p.waitForTimeout(t);
const shot = async (name) => {
  await p.screenshot({ path: "docs/film/" + name + ".jpg", quality: 93 });
  console.log(name, await p.locator("#film canvas").getAttribute("data-fps"));
};
const btn = (k) =>
  p
    .locator('[data-film="' + k + '"]')
    .first()
    .click();
const stage = (s) => p.waitForSelector('#film[data-scene="' + s + '"]');
const direct = async (i) => {
  await btn("remote");
  await p.selectOption(".direct", "" + i);
  await stage("world");
  await wait(640);
};
const sceneReady = () => p.waitForSelector("#film canvas[data-level]");
const esc = () => p.keyboard.press("Escape");
const item = (i) => p.selectOption("#object", "" + i);
try {
  await p.goto(url);
  await wait(1500);
  await p.screenshot({ path: "docs/film/classic.png" });
  assert(!requests.some((x) => x.includes("renderer-")));
  await p.click("#cinemaEnter");
  await sceneReady();
  await wait(250);
  await shot("brain");
  await wait(2630);
  await shot("pathway");
  await stage("room");
  await wait(2000);
  await shot("room");
  await p.mouse.click(960, 371);
  await stage("world");
  assert.match(await p.textContent(".worldCopy h1"), /Backend/);
  await btn("send");
  await wait(2600);
  await shot("backend");
  await p.waitForFunction(() =>
    document.querySelector("#simulation")?.textContent.includes("200 OK"),
  );
  await btn("chat");
  await btn("summary");
  await shot("guide");
  await btn("diagram");
  await btn("tech");
  await btn("recommend");
  await btn("min");
  await esc();
  await stage("room");
  await p.keyboard.press("ArrowRight");
  await p.keyboard.press("Enter");
  await stage("world");
  await p.emulateMedia({ reducedMotion: "reduce" });
  for (let i = 0; i < 10; i++) {
    await direct(i);
    await shot("channel-" + (i + 1));
    if (i === 1) {
      await btn("sort");
      await wait(4200);
      assert.match(await p.textContent("#simulation"), /Sorted/);
      await item(1);
      await item(2);
    }
    if (i === 2) await item(1);
    if (i === 4 || i === 6) await btn("toggle");
    if (i === 5) {
      await btn("bug");
      await wait(4300);
      assert.match(await p.textContent("#simulation"), /6\/7/);
    }
    if (i === 7) {
      for (const [j, d] of projects.entries()) {
        await item(j);
        await btn("case:" + d.id);
        assert.equal(await p.getAttribute("dialog a", "href"), d.url);
        await esc();
      }
    }
    if (i >= 8)
      for (const [j, d] of (i === 8 ? certificates : resumes).entries()) {
        await item(j);
        await btn("doc:" + d.id);
        await p.evaluate(() =>
          Promise.all(
            [...document.querySelectorAll("dialog img")].map((img) =>
              img.decode(),
            ),
          ),
        );
        const dl = p.waitForEvent("download");
        await p.click("dialog [download]");
        assert(
          fs
            .readFileSync(await (await dl).path())
            .equals(fs.readFileSync(d.file)),
        );
        await esc();
      }
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await btn("hub");
  await wait(600);
  await shot("mobile-room");
  await direct(2);
  await shot("mobile-world");
  await btn("remote");
  for (const q of ["Low", "Medium", "High", "2D", "Auto"]) {
    await p.selectOption("#filmQuality", q);
    await wait(440);
    assert.equal(await p.locator("#film canvas").isVisible(), q !== "2D");
  }
  await btn("audio");
  await btn("audio");
  await btn("byte");
  await btn("byte");
  await btn("auto");
  await btn("auto");
  await btn("sub");
  await btn("sub");
  await btn("min");
  await btn("exit");
  await p.screenshot({ path: "docs/film/mobile-classic.png" });
  for (let j = 0; j < 3; j++) {
    await p.click("#cinemaEnter");
    await stage("room");
    await sceneReady();
    await btn("exit");
    assert.equal(await p.locator("#film, canvas").count(), 0);
    assert(!(await p.locator("#app").evaluate((el) => el.inert)));
  }
  await p.goto(url + "?mode=cinematic");
  await stage("room");
  await btn("remote");
  await btn("recruiter");
  await p.waitForSelector(".quick");
  await p.click("[data-do=switch]");
  await p.waitForSelector("#cinemaEnter");
  await p.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...a) {
      return type === "webgl2" ? null : orig.call(this, type, ...a);
    };
  });
  await p.goto(url + "?mode=cinematic");
  await p.waitForSelector("#film.flatMode");
  await btn("jump:3");
  await stage("world");
  await btn("send");
  await btn("chat");
  await btn("summary");
  await btn("min");
  await btn("hub");
  await btn("tour");
  await btn("pause");
  await btn("pause");
  await btn("skip");
  await btn("stop");
  await btn("exit");
  assert.deepEqual(errors, []);
  console.log("Cinematic browser checks passed");
} finally {
  await browser.close();
  server.httpServer.close();
}
