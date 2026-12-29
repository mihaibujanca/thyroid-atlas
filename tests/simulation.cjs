const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const p = await browser.newPage({
        viewport: { width: 1366, height: 840 },
        reducedMotion: "reduce",
      }),
      errors = [];
    p.on("pageerror", (err) => errors.push(err));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 200));
    });
    await p.goto(require("node:url").pathToFileURL("Thyroid Atlas.html").href);
    p.setDefaultTimeout(6000);
    const click = (a) =>
        p
          .locator('[data-do="' + a + '"]:visible')
          .first()
          .click(),
      close = () => click("close"),
      set = async (k, v) =>
        p.locator("#" + k).evaluate((e, v) => {
          e.value = v;
          e.dispatchEvent(new Event("input", { bubbles: true }));
        }, v);
    for (let ch = 0; ch < 6; ch++) {
      await p.locator(".chapterbars button").nth(ch).click();
      await p.locator(".learn").click();
      assert.ok(await p.locator("dialog").isVisible());
      await close();
    }
    await click("layer4");
    await click("toggle");
    assert.ok(
      (await p.locator("#overlay").textContent()).includes("Triiodothyronine"),
    );
    await click("sand");
    await p.selectOption("#preset", "healthy");
    await set("kreserve", 25);
    await click("step");
    assert.ok(+(await p.locator("#rtsh").textContent()) > 4);
    assert.ok(+(await p.locator("#rt4").textContent()) < 0.9);
    await click("labs");
    assert.equal(await p.locator("polyline").count(), 2);
    await set("chartDay", 678);
    assert.equal(await p.locator("#time").inputValue(), "678");
    await close();
    await click("tour");
    assert.equal(await p.locator("#time").inputValue(), "1660");
    await click("sand");
    assert.equal(await p.locator("#time").inputValue(), "678");
    await click("clear");
    assert.equal(await p.locator("#rtsh").textContent(), "1.60");
    await click("reset");
    await click("play");
    await p.waitForTimeout(420);
    await click("play");
    assert.ok(+(await p.locator("#time").inputValue()) > 1);
    await click("tour");
    await click("chapters");
    await p.locator(".chapters button").first().click();
    const report = await p.evaluate(() => {
      let keys = new Set([
        ...Object.keys(articles),
        ...Object.keys(aliases),
        ...Object.keys(labText),
        "labs",
        "sources",
        "help",
        "chapters",
        "sym",
        ...symptoms.map((s, i) => "sym" + i),
      ]);
      let problems = [];
      for (let k of keys) {
        try {
          let dom = display(k);
          if (dom.join("").includes("undefined"))
            problems.push("undefined " + k);
        } catch (e) {
          problems.push("error " + k + ": " + e);
        }
      }
      for (let i = 0; i < 5; i++) {
        chooseLayer(i);
        for (let b of document.querySelectorAll(".tag"))
          if (b.dataset.do !== "toggle" && !keys.has(b.dataset.do))
            problems.push("Missing tag " + b.dataset.do);
      }
      for (let scenario of Object.keys(presets)) {
        let arr = simulate(scenario);
        for (let s of arr)
          for (let k of ["tsh", "t3", "t4", "ab", "reserve", "tissue"])
            if (!(s[k] > 0 && isFinite(s[k])))
              throw new Error(scenario + " " + k);
      }
      return { pages: keys.size, problems };
    });
    assert.deepEqual(report.problems, []);
    console.log(report);
    for (const [width, height] of [
      [1440, 900],
      [1280, 720],
      [1024, 768],
      [960, 768],
      [820, 1180],
      [710, 920],
      [430, 932],
      [390, 844],
      [360, 720],
      [320, 740],
    ]) {
      await p.setViewportSize({ width, height });
      const problems = await p.evaluate(() => {
        const issues = [],
          over = (x, y) =>
            x.x < y.right && x.right > y.x && x.y < y.bottom && x.bottom > y.y;
        for (let i = 0; i < 6; i++) {
          jump(i);
          let rects = [...document.querySelectorAll(".tag")].map((e) =>
            e.getBoundingClientRect(),
          );
          rects.forEach((rect, k) => {
            if (
              rect.left < 0 ||
              rect.right > innerWidth ||
              rects.slice(k + 1).some((r) => over(rect, r)) ||
              over(rect, $("#labs").getBoundingClientRect()) ||
              over(rect, $("#scales").getBoundingClientRect()) ||
              over(rect, $("#left").getBoundingClientRect())
            )
              issues.push(i + " tag " + k);
          });
          if (document.body.scrollWidth > innerWidth)
            issues.push("horizontal overflow");
        }
        mode(true);
        if (document.body.scrollWidth > innerWidth)
          issues.push("sandbox overflow");
        mode(false);
        return [...new Set(issues)];
      });
      assert.deepEqual(problems, [], String(width) + JSON.stringify(problems));
    }
    assert.deepEqual(errors, []);
    console.log("Simulation checks passed");
  } finally {
    await browser.close();
  }
})();
