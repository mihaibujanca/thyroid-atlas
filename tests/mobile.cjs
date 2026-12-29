const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const p = await browser.newPage({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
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
        .tap();
    await click("sym");
    await click("sym0");
    await p.locator("#lagDay").evaluate((e) => {
      e.value = 1500;
      e.dispatchEvent(new Event("input", { bubbles: true }));
    });
    assert.equal(await p.locator("#time").inputValue(), "1500");
    assert.ok((await p.locator("#lagRead").textContent()).includes("Overt"));
    await click("back");
    await click("case0");
    for (let i = 0; i < 5; i++) {
      await click("case" + i + "-" + [1, 0, 2, 1, 0][i]);
      assert.equal(
        await p.locator("[role=status] h3").textContent(),
        "Correct",
      );
      if (i !== 4) await click("case" + (i + 1));
    }
    await click("close");
    let issues = await p.evaluate(() => {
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
        ...cases.map((s, i) => "case" + i),
      ]);
      let problems = [];
      for (let k of keys) {
        try {
          page(k);
          if (panel.scrollWidth > panel.clientWidth + 1)
            problems.push("overflow " + k);
          for (let e of document.querySelectorAll("dialog [data-do]")) {
            let a = e.dataset.do;
            if (
              !keys.has(a) &&
              !["back", "sand", "close"].includes(a) &&
              !/^layer|^ch\d|^case/.test(a)
            )
              problems.push("missing " + a);
          }
          panel.close();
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
      return { pages: keys.size, problems };
    });
    assert.deepEqual(issues.problems, []);
    assert.deepEqual(errors, []);
    console.log(issues);
  } finally {
    await browser.close();
  }
})();
