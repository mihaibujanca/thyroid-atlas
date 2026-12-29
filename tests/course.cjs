const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const p = await browser.newPage({
        viewport: { width: 1366, height: 768 },
        reducedMotion: "reduce",
      }),
      errors = [];
    p.on("pageerror", (err) => errors.push(err));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 200));
    });
    p.setDefaultTimeout(6000);
    await p.goto(require("node:url").pathToFileURL("index.html").href);
    const click = (s) => p.locator(s).first().click(),
      close = () => click("[data-x]"),
      read = (s) => p.locator(s).first().textContent(),
      slider = async (k, v) =>
        p.locator(k).evaluate((e, v) => {
          e.value = v;
          e.dispatchEvent(new Event("input", { bubbles: true }));
        }, v);
    await click("[data-open=overview]");
    assert.equal(await p.locator(".listing button").count(), 10);
    await click("dialog [data-open=chapter9]");
    let launch = p.waitForEvent("popup");
    await click("dialog a.primary");
    let sim = await launch;
    await sim.waitForLoadState();
    assert.ok((await sim.title()).includes("Hashimoto"));
    await sim.close();
    await close();
    await slider("#rate", 120);
    assert.equal(await read("#spentval"), "2×");
    assert.equal(await read("#madeval"), "2×");
    await slider("#rate", 60);
    await click("#toc [data-go=local]");
    await click("[data-term=ATP]");
    assert.ok((await read("#modalHeading")) === "ATP");
    await click("dialog [data-open=dictionary]");
    await p.fill("#filter", "phosphate");
    assert.ok((await read("#terms")).includes("ATP"));
    await p.keyboard.press("Escape");
    if (await p.locator("dialog").isVisible()) await p.keyboard.press("Escape");
    for (let [dir, leg, body] of [
      [null, 1, 5],
      ['widen="1"', 3, 3],
      ['pump="1"', 6, 6],
      ['widen="0"', 2, 10],
    ]) {
      if (dir) await click("[data-" + dir + "]");
      assert.equal(await p.locator("#legflow .delivered").count(), leg);
      assert.equal(await p.locator("#bodyflow .delivered").count(), body);
    }
    await click("#flowreset");
    assert.equal(await p.locator("#bodyflow .delivered").count(), 5);
    await click('[data-muscle="1"]');
    assert.ok((await read("#muscleroles")).includes("myosin"));
    await click('[data-muscle="0"]');
    assert.ok((await read("#muscleroles")).includes("calcium"));
    await click("#tissues details:last-child summary");
    await click('[data-tissue="1"]');
    assert.ok((await read("#target")).includes("myelin"));
    await click("[data-open=map]");
    assert.equal(await read('[data-map="0"]'), "Hormone pathway");
    await p.getByRole("button", { name: "Show hormone feedback loop" }).click();
    assert.match(await read("#mapintro"), /pituitary/);
    assert.equal(await p.locator("#mapnodes button").count(), 7);
    await close();
    for (let [n, i] of [1, 2, 0].entries()) {
      await click('[data-q="' + n + '"][data-a="' + ((i + 1) % 3) + '"]');
      assert.ok((await read("#answer" + n)).includes("Try again"));
      await click('[data-q="' + n + '"][data-a="' + i + '"]');
    }
    assert.ok((await read("#score")).includes("All three"));
    await click("#again");
    let issues = await p.evaluate(() => {
      let issues = [];
      let acts = [
        ...document.querySelectorAll(
          "button[data-term],button[data-ref],button[data-open],button[data-go]",
        ),
      ].map((e) => e.dataset);
      for (let d of acts) {
        if (d.term && !glossary[d.term]) issues.push(d.term);
        if (d.ref && !refs[d.ref]) issues.push(d.ref);
        if (d.open && !content(d.open)) issues.push(d.open);
        if (d.go && !document.getElementById(d.go)) issues.push(d.go);
      }
      document.querySelectorAll("details").forEach((x) => (x.open = true));
      return issues;
    });
    assert.deepEqual(issues, []);
    for (let [width, height] of [
      [1680, 1050],
      [1440, 900],
      [1280, 720],
      [1024, 728],
      [951, 768],
      [920, 900],
      [760, 920],
      [598, 900],
      [490, 822],
      [414, 860],
      [390, 844],
      [360, 780],
      [320, 760],
    ]) {
      await p.setViewportSize({ width, height });
      const result = await p.evaluate(() => {
        let problems = [];
        if (document.documentElement.scrollWidth > innerWidth)
          problems.push("body");
        for (let size = 0; size < 3; size++) {
          document.documentElement.style.setProperty(
            "--reading",
            [0.93, 1, 1.14][size],
          );
          for (let el of document.querySelectorAll(
            "main p, main button,main .experiment,.neck,fieldset, .fighead, header, .seg",
          ))
            if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth)
              problems.push(el.outerHTML.slice(0, 36));
        }
        for (let a of [
          "overview",
          "dictionary",
          "chapter9",
          "map",
          "contents",
          "settings",
          "sources",
        ]) {
          openPage(a);
          if (panel.scrollWidth > panel.clientWidth + 1) problems.push(a);
          panel.close();
        }
        document.documentElement.style.setProperty("--reading", 1);
        let a = $(".brand").getBoundingClientRect(),
          b = $("header nav").getBoundingClientRect();
        if (a.right > b.left + 0.1) problems.push("header clash");
        return [...new Set(problems)];
      });
      assert.deepEqual(result, [], String(width) + JSON.stringify(result));
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await click(".hamburger");
    await click(".mobiletoc [data-go=check]");
    await p.waitForTimeout(100);
    assert.ok(
      await p
        .locator("#check")
        .evaluate((el) => el.getBoundingClientRect().top < 172),
    );
    assert.deepEqual(errors, []);
    console.log("Course checks passed");
  } finally {
    await browser.close();
  }
})();
