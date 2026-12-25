import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { bySlug, estimateMonthly, items, middleRange, pricedItems } from "../src/lib/catalog";
import { buildRestaurantWorkbook } from "../src/lib/workbook";
import { createApi } from "../src/worker/api";

describe("MenuMotmot catalog and pricing formulas", () => {
  it("loads 171 verified platforms with balanced categories and 33 modeled plans", () => {
    assert.equal(items.length, 171);
    assert.equal(pricedItems.length, 33);
    const cats = new Set(items.map((x) => x.cat));
    assert.equal(cats.size, 5);
  });

  it("computes per_location pricing across venues and billing cycles", () => {
    const me = bySlug.get("marginedge");
    assert.ok(me);
    assert.equal(estimateMonthly(me, { locations: 2, terminals: 4, cycle: "annual" }), 630);
    assert.equal(estimateMonthly(me, { locations: 2, terminals: 4, cycle: "monthly" }), 700);
    const cn = bySlug.get("chownow");
    assert.ok(cn);
    assert.equal(estimateMonthly(cn, { locations: 3, terminals: 6, cycle: "annual" }), 687);
    assert.equal(estimateMonthly(cn, { locations: 3, terminals: 6, cycle: "monthly" }), 747);
  });

  it("computes per_terminal pricing across screen counts", () => {
    const korona = bySlug.get("korona-pos");
    assert.ok(korona);
    assert.equal(estimateMonthly(korona, { locations: 2, terminals: 4, cycle: "annual" }), 236);
    assert.equal(estimateMonthly(korona, { locations: 1, terminals: 6, cycle: "monthly" }), 354);
    const kds = bySlug.get("square-kds");
    assert.ok(kds);
    assert.equal(estimateMonthly(kds, { locations: 3, terminals: 5, cycle: "annual" }), 150);
  });

  it("computes flat_tier pricing independently of locations and screens", () => {
    const meez = bySlug.get("meez");
    assert.ok(meez);
    assert.equal(estimateMonthly(meez, { locations: 1, terminals: 2, cycle: "annual" }), 19);
    assert.equal(estimateMonthly(meez, { locations: 5, terminals: 12, cycle: "annual" }), 19);
    assert.equal(estimateMonthly(meez, { locations: 5, terminals: 12, cycle: "monthly" }), 39);
  });

  it("models clean-SPDX open-source repos at $0 and excludes archived repos", () => {
    const oss = items.filter((x) => x.model === "oss");
    assert.equal(oss.length, 18);
    for (const r of oss) {
      assert.equal(estimateMonthly(r, { locations: 4, terminals: 10, cycle: "annual" }), 0);
      assert.ok(r.oss && r.oss.license && r.oss.license !== "NOASSERTION" && !r.oss.archived);
    }
  });

  it("computes non-empty middle 60% monthly range", () => {
    const rng = middleRange({ locations: 2, terminals: 4, cycle: "annual" });
    assert.equal(rng.sampleCount, 15);
    assert.ok(rng.low > 0 && rng.high >= rng.low);
  });

  it("builds valid Pro and Sample Excel workbook ZIP bytes", () => {
    const pro = buildRestaurantWorkbook({ mode: "pro", inputs: { locations: 3, terminals: 7, cycle: "annual" } });
    const sample = buildRestaurantWorkbook({ mode: "sample", inputs: { locations: 2, terminals: 4, cycle: "monthly" } });
    assert.equal(pro[0], 0x50);
    assert.equal(pro[1], 0x4b);
    assert.ok(pro.length > sample.length);
  });

  it("serves health, blocks cross-origin POST, rejects guest pro export, and allows empty logout", async () => {
    const api = createApi();
    const health = await api.request("https://menumotmot.windseed.app/api/health");
    assert.equal(health.status, 200);
    const body = (await health.json()) as { ok: boolean; productId: string; count: number; priced: number };
    assert.equal(body.ok, true);
    assert.equal(body.productId, "menu-motmot-dir");
    assert.equal(body.count, 171);
    assert.equal(body.priced, 33);

    const xorig = await api.request("https://menumotmot.windseed.app/api/submissions", {
      method: "POST",
      headers: { Origin: "https://evil.example", "Content-Type": "application/json" },
      body: "{}",
    });
    assert.equal(xorig.status, 403);

    const proDl = await api.request("https://menumotmot.windseed.app/api/export/workbook?mode=pro");
    assert.equal(proDl.status, 401);

    const emptyOut = await api.request("https://menumotmot.windseed.app/api/account/logout", {
      method: "POST",
      headers: { Origin: "https://menumotmot.windseed.app" },
    });
    assert.notEqual(emptyOut.status, 415);
  });
});
