import { chromium } from "playwright-core";
import { preview } from "vite";
import assert from "node:assert/strict";
import fs from "node:fs";
import { ids, certificates, projects, resumes } from "../src/data.js";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4197, strictPort: true },
});
const url = "http://127.0.0.1:4197/MYPortfolio/";
const browser = await chromium.launch({ channel: "chrome" });
const p = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  permissions: ["clipboard-read", "clipboard-write"],
});
p.setDefaultTimeout(5000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
p.on("response", (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
const click = (s) => p.locator(s).first().click();
const action = (k) => click('[data-do="' + k + '"]');
const escape = () => p.keyboard.press("Escape");
const size = async (width, height = 900) => {
  await p.setViewportSize({ width, height });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(80);
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    width,
  );
};
const shot = async (name) => p.screenshot({ path: "docs/" + name + ".png" });
const go = async (id) => {
  await p.evaluate(
    (id) => document.getElementById(id).scrollIntoView({ behavior: "instant" }),
    id,
  );
  await p.waitForTimeout(100);
};
async function download(d) {
  const pending = p.waitForEvent("download");
  await click("dialog a[download]");
  const file = await pending;
  assert(
    fs.readFileSync(await file.path()).equals(fs.readFileSync(d.file)),
    d.id,
  );
}
try {
  await p.goto(url);
  await p.waitForTimeout(1900);
  await shot("desktop");
  await action("logic");
  await p.waitForTimeout(1100);
  await action("motion");
  await p.emulateMedia({ reducedMotion: "reduce" });
  for (const w of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await size(w, w < 700 ? 844 : 900);
    for (const id of ids) await go(id);
    await go("journey");
    if (w === 390) {
      await shot("mobile");
      await go("resumes");
      await action("role:qa");
      await click("#picker .primary");
      await p
        .locator(".paper img")
        .first()
        .evaluate((img) => img.decode());
      await shot("mobile-resume");
      await click("dialog [data-do=next]");
      assert.equal(await p.textContent("#dialogTitle"), "Application Security");
      await click("dialog [data-do=prev]");
      await escape();
      await action("overview");
      await click(".mobile");
      await escape();
      await go("blueprint");
      await shot("mobile-blueprint");
    }
  }
  console.log("9 widths and chapters passed");
  await size(1440);
  await click("#shuffle");
  await click("#step");
  await click("#sort");
  await p.waitForFunction(() =>
    document.querySelector("#comparison").textContent.includes("Sorted"),
  );
  assert.equal(
    await p
      .locator("#bars div")
      .allTextContents()
      .then((v) => v.join("")),
    "1234567",
  );
  await click("#erd button");
  await p.selectOption("#query", { index: 1 });
  await go("blueprint");
  await shot("blueprint");
  for (const [i, code] of [200, 400, 401, 404, 201].entries()) {
    await p.selectOption("#scenario", { index: i });
    await click("#send");
    await p.waitForFunction(
      (code) => document.querySelector("#status").textContent.startsWith(code),
      code,
    );
  }
  await go("engine");
  await shot("engine");
  await click("#coupled");
  await click("#modular");
  await click("#layers button");
  await click("#run");
  await p.waitForFunction(() =>
    document.querySelector("#testStatus").textContent.includes("7 of 7"),
  );
  await click("#basic");
  await click("#guard");
  await go("projects");
  await shot("projects");
  for (const item of projects) {
    await action("case:" + item.id);
    for (const b of await p.locator("#views button").all()) await b.click();
    await escape();
  }
  await click("#layout");
  for (const s of await p.locator("#collection select").all()) {
    await s.selectOption({ index: 1 });
    assert(await p.locator("#results button").count());
    await s.selectOption({ index: 0 });
  }
  await p.fill("#collection input", "critical");
  assert.equal(await p.locator("#results button").count(), 1);
  await p.fill("#collection input", "");
  await click("#layout");
  await go("credentials");
  await shot("credentials");
  for (const item of [...certificates, ...resumes]) {
    const cv = resumes.includes(item);
    if (cv) await action("role:" + item.id);
    await click(
      (cv ? "#picker" : "#results") + ' [data-do="doc:' + item.id + '"]',
    );
    await p.evaluate(() =>
      Promise.all(
        Array.from(document.querySelectorAll("dialog img"), (el) =>
          el.decode(),
        ),
      ),
    );
    await click("#in");
    await click("#out");
    await download(item);
    await p.keyboard.press("ArrowRight");
    await p.keyboard.press("ArrowLeft");
    assert.equal(await p.textContent("#dialogTitle"), item.title);
    await escape();
  }
  console.log("labs, case studies, documents and download bytes passed");
  await action("overview");
  await go("resumes");
  await shot("resumes");
  await p.keyboard.press("Control+k");
  await p.fill("dialog input", "my API");
  await p.keyboard.press("Enter");
  for (const opt of await p.locator("dialog option").all()) {
    await p.selectOption("dialog select", await opt.getAttribute("value"));
    await click("#execute");
    assert((await p.textContent("#response")).includes("200 OK"));
  }
  await click("#copyJson");
  assert(
    JSON.parse(await p.evaluate(() => navigator.clipboard.readText())).email,
  );
  await escape();
  await p.waitForTimeout(2300);
  await action("theme");
  await go("contact");
  await shot("closing");
  await action("theme");
  await action("switch");
  await p.waitForSelector(".quick");
  for (const r of resumes) {
    await p.goto(url + "?view=recruiter&role=" + r.id);
    assert.equal(await p.textContent(".recommend h3"), r.title);
    for (const w of [320, 768, 1440]) await size(w);
  }
  await p.goto(url + "?view=recruiter#engine");
  await p.reload();
  await p.waitForSelector(".quick");
  await p.goto(url + "?view=recruiter");
  await shot("recruiter");
  await action("switch");
  await p.waitForSelector(".hero");
  await action("copy");
  assert.equal(
    await p.evaluate(() => navigator.clipboard.readText()),
    "mo.sayed2037@gmail.com",
  );
  await size(1200, 630);
  await p.goto(url);
  await p.waitForTimeout(300);
  await p.screenshot({ path: "docs/social.jpg", quality: 92 });
  assert.deepEqual(errors, []);
  console.log("API, themes, recruiter URLs, console and assets passed");
} finally {
  await browser.close();
  server.httpServer.close();
}
