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
    // Follow bonds to the actual carbon vertices. Counting iodine labels alone
    // would miss a duplicate position or attachment to the wrong ring carbon.
    const checkIodines = async (count) => {
      const result = await p.evaluate(() => {
        const labels = [...document.querySelectorAll("#overlay text")];
        const positions = labels
          .filter((e) => e.textContent === "I")
          .map((e) => {
            const c = e.previousElementSibling;
            const x = +c.getAttribute("cx"),
              y = +c.getAttribute("cy");
            const line = [...document.querySelectorAll("#overlay path")].find(
              (path) => path.getAttribute("d").endsWith("L" + x + " " + y),
            );
            const [sx, sy] = line
              .getAttribute("d")
              .slice(1)
              .split("L")[0]
              .split(" ")
              .map(Number);
            // Both rings are numbered from their right-most carbon in this drawing.
            const outer = sx < 413,
              center = outer ? 299 : 528;
            const angle = Math.atan2(sy - 460, sx - center);
            const position = ((Math.round((angle * 3) / Math.PI) + 6) % 6) + 1;
            return { x, y, position: String(position) + (outer ? "′" : "") };
          });
        return {
          sites: positions.map((e) => e.position).sort(),
          distinct: new Set(positions.map((e) => [e.x, e.y].join(","))).size,
        };
      });
      assert.equal(result.distinct, count);
      assert.deepEqual(
        result.sites,
        count === 4 ? ["3", "3′", "5", "5′"] : ["3", "3′", "5"],
      );
    };
    await checkIodines(4);
    await click("toggle");
    await checkIodines(3);
    await click("toggle");
    await checkIodines(4);
    await click("toggle");
    const audit = await p.evaluate(() => {
      const failure = [];
      let checked = 0;
      const inspect = (name, s) => {
        const statuses = labs.map(([key, , , lo, hi], i) => {
          const value = Number(fmt(s[key], key));
          const expected =
            value < lo
              ? "Low"
              : value > hi || (key === "ab" && value === hi)
                ? "High"
                : "Normal";
          if (flag(s[key], labs[i]) !== expected)
            failure.push([name, s.d, key, value, expected]);
          return expected;
        });
        const [h, x, y, a] = statuses,
          title = stage(s);
        if (
          [
            "Normal thyroid function",
            "Euthyroid autoimmunity",
            "TSH & T4 in range on T4",
          ].includes(title) &&
          [h, x, y].some((v) => v !== "Normal")
        )
          failure.push([name, s.d, title]);
        if (title === "Normal thyroid function" && a === "High")
          failure.push([name, s.d, "anti-TPO"]);
        if (title === "Overt hypothyroidism" && !(h === "High" && x === "Low"))
          failure.push([name, s.d, "overt"]);
        if (
          title === "Subclinical hypothyroidism" &&
          !(h === "High" && x === "Normal")
        )
          failure.push([name, s.d, "subclinical"]);
        if (
          title === "Thyrotoxicosis pattern" &&
          !(h === "Low" && (x === "High" || y === "High"))
        )
          failure.push([name, s.d, "thyrotoxicosis"]);
        checked++;
      };
      for (const scenario of Object.keys(presets))
        simulate(scenario).forEach((s) => inspect(scenario, s));
      const presetsChecked = checked;
      for (const [key, , min, max, , factor] of knobs) {
        for (const v of [min, max])
          simulate("healthy", [{ [key]: v / factor }]).forEach((s) =>
            inspect(key, s),
          );
      }
      const lowT3 = simulate("healthy", [{ conv: 0.4 }])[42];
      const isolatedHighT3 = { ...lowT3, tsh: 0.05, t4: 1.2, t3: 5.1 };
      const practice = cases.map(([sc, d]) => stage(simulate(sc)[d]));
      return {
        checked,
        presetsChecked,
        failure: failure.slice(0, 5),
        low: stage(lowT3),
        high: stage(isolatedHighT3),
        practice,
      };
    });
    assert.equal(audit.presetsChecked, 9130);
    assert.deepEqual(audit.failure, []);
    assert.equal(audit.low, "FT3 low");
    assert.equal(audit.high, "Thyrotoxicosis pattern");
    assert.deepEqual(audit.practice, [
      "Euthyroid autoimmunity",
      "Subclinical hypothyroidism",
      "Overt hypothyroidism",
      "Thyrotoxicosis pattern",
      "TSH & T4 in range on T4",
    ]);
    console.log("Lab snapshots checked:", audit.checked);
    await set("time", 883);
    assert.equal(await p.locator("#rtsh").textContent(), "4.00");
    assert.equal(await p.locator("#ftsh").textContent(), "Normal");
    await set("time", 1242);
    assert.equal(await p.locator("#rt4").textContent(), "0.90");
    assert.equal(await p.locator("#ft4").textContent(), "Normal");
    assert.equal(
      await p.locator("#stage").textContent(),
      "Subclinical hypothyroidism",
    );
    assert.match(await p.locator(".intro").textContent(), /day 1660/);
    await click("t4");
    assert.match(await p.locator("#metric").textContent(), /Normal/);
    await close();
    await click("sym");
    assert.match(await p.locator("#inside").textContent(), /free T4 in range/);
    await close();
    await set("time", 1660);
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
