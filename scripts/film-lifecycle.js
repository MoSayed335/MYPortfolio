import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4201, strictPort: true },
});
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1024, height: 700 } });
  const cdp = await p.context().newCDPSession(p);
  await p.goto("http://127.0.0.1:4201/MYPortfolio/");
  await p.click("#cinemaEnter");
  await p.check("#skipPref");
  await p.click("[data-film=skip]");
  await p.click("[data-film=exit]");
  const samples = [];
  for (let run = 0; run < 5; run++) {
    await p.evaluate(async () => {
      document.querySelector("#cinemaEnter").click();
      await new Promise((resolve) => {
        function poll() {
          if (document.querySelector("[data-scene=room] canvas[data-level]"))
            resolve();
          else requestAnimationFrame(poll);
        }
        poll();
      });
      window.refs ||= [];
      window.refs.push(new WeakRef(document.querySelector("#film")));
      document.querySelector("[data-film=exit]").click();
    });
    await p.waitForTimeout(250);
    await cdp.send("HeapProfiler.collectGarbage");
    samples.push({
      ...(await cdp.send("Memory.getDOMCounters")),
      retained: await p.evaluate(
        () => window.refs.filter((ref) => ref.deref()).length,
      ),
      heapMB: (await cdp.send("Runtime.getHeapUsage")).usedSize / 1048576,
    });
    assert.equal(await p.locator("canvas,#film").count(), 0);
  }
  console.table(samples);
  assert.equal(samples.at(-1).retained, 0, "Detached cinematic containers");
  assert(
    samples.at(-1).nodes <= samples[1].nodes + 4,
    "Unexpected growth in DOM nodes",
  );
  assert(samples.at(-1).jsEventListeners <= samples[1].jsEventListeners + 2);
} finally {
  await browser.close();
  server.httpServer.close();
}
