import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  type BillingCycle,
  type CategoryId,
  type PricingModel,
} from "../lib/catalog";
import { DEFAULT_LOCATIONS, DEFAULT_TERMINALS } from "../lib/constants";
import { fmt } from "../lib/i18n";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import type { Messages } from "../lib/i18n/en";
import { catLabel, modelLabel, unitLabel } from "../lib/labels";

interface DiscoveredItem {
  slug: string;
  name: string;
  website: string;
  githubUrl: string;
  description: string;
  topic: string;
  stars: number;
  license: string;
  sourceUpdatedAt: string;
}

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const [locations, setLocations] = useState(DEFAULT_LOCATIONS);
  const [terminals, setTerminals] = useState(DEFAULT_TERMINALS);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [modelFilter, setModelFilter] = useState<PricingModel | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"rec" | "low" | "high" | "name">("rec");
  const [view, setView] = useState<"rows" | "grid">("rows");
  const [limit, setLimit] = useState(30);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [discovered, setDiscovered] = useState<DiscoveredItem[]>([]);
  const [presetMsg, setPresetMsg] = useState("");

  useEffect(() => {
    fetch("/api/discovery/items")
      .then((r) => (r.ok ? r.json() : null))
      .then((raw) => {
        const d = raw as { ok?: boolean; items?: DiscoveredItem[] } | null;
        if (d?.ok && Array.isArray(d.items)) setDiscovered(d.items.slice(0, 6));
      })
      .catch(() => {});
  }, []);

  const inputs = useMemo(() => ({ locations, terminals, cycle }), [locations, terminals, cycle]);
  const range = useMemo(() => middleRange(inputs), [inputs]);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = 0;
    for (const it of items) map[it.cat] = (map[it.cat] || 0) + 1;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (modelFilter !== "all" && it.model !== modelFilter) return false;
      if (q) {
        const hay = `${it.name} ${it.desc} ${it.cat} ${it.oss?.license || ""} ${it.rate?.note || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      const ea = estimateMonthly(a, inputs);
      const eb = estimateMonthly(b, inputs);
      if (sort === "low") return (ea ?? 1e9) - (eb ?? 1e9) || a.name.localeCompare(b.name);
      if (sort === "high") return (eb ?? -1) - (ea ?? -1) || a.name.localeCompare(b.name);
      const rank = (x: typeof a) => (x.model === "commercial" ? 0 : x.model === "freemium" ? 1 : x.model === "oss" ? 2 : 3);
      return rank(a) - rank(b) || (b.oss?.stars || 0) - (a.oss?.stars || 0) || a.name.localeCompare(b.name);
    });
  }, [cat, modelFilter, query, sort, inputs]);

  const visible = filtered.slice(0, limit);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) =>
      prev.includes(slug) ? prev.filter((x) => x !== slug) : prev.length >= 2 ? [prev[1], slug] : [...prev, slug],
    );
  };

  const savePreset = async () => {
    setPresetMsg("");
    try {
      const r = await fetch("/api/presets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ label: `${locations} loc · ${terminals} screens (${cycle})`, locations, terminals, cycle }),
      });
      if (r.status === 401) {
        setPresetMsg(m.signInRequiredPreset);
        return;
      }
      setPresetMsg(r.ok ? m.ctaSavedPreset : m.buyCheckoutErr);
    } catch {
      setPresetMsg(m.buyCheckoutErr);
    }
  };

  const tagClass = (model: PricingModel) => `mm-tag mm-tag-${model}`;

  return (
    <main className="mm-main">
      <section className="mm-intro">
        <span className="mm-eyebrow">{fmt(m.badgeCount, { count: items.length })}</span>
        <h1>{m.heroTitle}</h1>
        <p>{m.heroSubtitle}</p>
      </section>

      <div className="mm-workbench">
        <section className="mm-catalog-col" aria-label={m.navDirectory}>
          <div className="mm-toolbar">
            <input
              type="search"
              className="mm-search"
              aria-label={m.searchPlaceholder}
              placeholder={m.searchPlaceholder}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setLimit(30); }}
            />
            <select aria-label={m.filterAllPricing} value={modelFilter} onChange={(e) => { setModelFilter(e.target.value as PricingModel | "all"); setLimit(30); }}>
              <option value="all">{m.filterAllPricing}</option>
              <option value="commercial">{m.filterVerifiedUsd}</option>
              <option value="freemium">{m.filterFreemium}</option>
              <option value="oss">{m.filterOss}</option>
              <option value="quote">{m.filterQuote}</option>
            </select>
            <select aria-label={m.sortRecommended} value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
              <option value="rec">{m.sortRecommended}</option>
              <option value="low">{m.sortLowest}</option>
              <option value="high">{m.sortHighest}</option>
              <option value="name">{m.sortName}</option>
            </select>
            <div className="mm-view-toggle" role="group" aria-label="View mode">
              <button type="button" className={view === "rows" ? "is-active" : undefined} onClick={() => setView("rows")}>{m.viewRows}</button>
              <button type="button" className={view === "grid" ? "is-active" : undefined} onClick={() => setView("grid")}>{m.viewGrid}</button>
            </div>
          </div>

          <div className="mm-showing">{fmt(m.showingCount, { shown: visible.length, total: filtered.length })}</div>

          {filtered.length === 0 ? (
            <div className="mm-panel" style={{ textAlign: "center", padding: 36 }}>
              <p style={{ marginTop: 0, color: "var(--mm-ink-muted)" }}>{m.noResults}</p>
              <button type="button" className="mm-btn mm-btn-outline" onClick={() => { setQuery(""); setCat("all"); setModelFilter("all"); }}>
                {m.resetFilters}
              </button>
            </div>
          ) : view === "rows" ? (
            <div className="mm-ledger">
              {visible.map((it) => {
                const est = estimateMonthly(it, inputs);
                const selected = compareSlugs.includes(it.slug);
                return (
                  <article key={it.slug} className="mm-ledger-row">
                    <img className="mm-logo" src={logoPath(it.slug)} alt={`${it.name} logo`} width={40} height={40} loading="lazy" />
                    <div style={{ minWidth: 0 }}>
                      <div className="mm-row-title">
                        <a href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                        <span className={tagClass(it.model)}>{modelLabel(it.model, m)}</span>
                      </div>
                      <p className="mm-row-desc">{it.desc}</p>
                    </div>
                    <div className="mm-row-cat-col">
                      <div className="mm-row-cat">{catLabel(it.cat, m)}</div>
                      <div className="mm-row-unit">{unitLabel(it.rate, it.model, m)}</div>
                    </div>
                    <div className="mm-row-price">
                      <span className="mm-price-main">{est === null ? "—" : est === 0 ? m.freeLabel : formatMoney(est)}</span>
                      <span className="mm-price-sub">{est === null ? m.modelQuote : est === 0 ? (it.oss?.license || "free") : m.perMoSuffix}</span>
                    </div>
                    <div className="mm-row-actions">
                      <button
                        type="button"
                        className={`mm-btn mm-btn-sm ${selected ? "mm-btn-wine" : "mm-btn-outline"}`}
                        onClick={() => toggleCompare(it.slug)}
                      >
                        {m.btnCompare}
                      </button>
                      <a className="mm-btn mm-btn-sm mm-btn-olive" href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mm-card-grid">
              {visible.map((it) => {
                const est = estimateMonthly(it, inputs);
                const selected = compareSlugs.includes(it.slug);
                return (
                  <article key={it.slug} className="mm-card">
                    <a href={localizePath(`/tools/${it.slug}`, locale)}>
                      <img className="mm-card-thumb" src={previewPath(it.slug)} alt={`${it.name} preview`} width={640} height={400} loading="lazy" />
                    </a>
                    <div className="mm-card-body">
                      <div className="mm-card-head">
                        <img className="mm-logo" src={logoPath(it.slug)} alt={`${it.name} logo`} width={36} height={36} loading="lazy" />
                        <div style={{ minWidth: 0 }}>
                          <h3><a href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a></h3>
                          <span className={tagClass(it.model)}>{modelLabel(it.model, m)}</span>
                        </div>
                      </div>
                      <p className="mm-card-desc">{it.desc}</p>
                      <div className="mm-card-foot">
                        <div className="mm-row-price" style={{ textAlign: "left" }}>
                          <span className="mm-price-main">{est === null ? m.modelQuote : est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`}</span>
                          <span className="mm-price-sub">{unitLabel(it.rate, it.model, m)}</span>
                        </div>
                        <div className="mm-row-actions">
                          <button type="button" className={`mm-btn mm-btn-sm ${selected ? "mm-btn-wine" : "mm-btn-outline"}`} onClick={() => toggleCompare(it.slug)}>{m.btnCompare}</button>
                          <a className="mm-btn mm-btn-sm mm-btn-olive" href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {filtered.length > visible.length && (
            <div style={{ textAlign: "center", marginTop: 18 }}>
              <button type="button" className="mm-btn mm-btn-outline" onClick={() => setLimit((n) => n + 30)}>
                {fmt(m.loadMore, { remaining: filtered.length - visible.length })}
              </button>
            </div>
          )}
        </section>

        <aside className="mm-rail" aria-label="Venue budget estimator and filters">
          <div className="mm-panel">
            <div className="mm-est-box">
              <div className="mm-est-label">{m.estLabel}</div>
              <div className="mm-est-val">{range.sampleCount > 0 ? `${formatMoney(range.low)} – ${formatMoney(range.high)}` : "—"}</div>
              <div className="mm-est-note">{fmt(m.estRangeNote, { n: range.sampleCount })} · {cycle === "annual" ? m.cycleAnnual : m.cycleMonthly}</div>
            </div>

            <div className="mm-field">
              <label htmlFor="mm-loc">{m.locationsLabel}</label>
              <input id="mm-loc" type="number" min={1} max={1000} value={locations} onChange={(e) => setLocations(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))} />
            </div>

            <div className="mm-field">
              <label htmlFor="mm-term">{m.terminalsLabel}</label>
              <input id="mm-term" type="number" min={1} max={5000} value={terminals} onChange={(e) => setTerminals(Math.max(1, Math.min(5000, Number(e.target.value) || 1)))} />
            </div>

            <div className="mm-field">
              <label htmlFor="mm-cycle">{m.cycleLabel}</label>
              <select id="mm-cycle" value={cycle} onChange={(e) => setCycle(e.target.value as BillingCycle)}>
                <option value="annual">{m.cycleAnnual}</option>
                <option value="monthly">{m.cycleMonthly}</option>
              </select>
            </div>

            <div className="mm-rail-actions">
              <button type="button" className="mm-btn mm-btn-outline" onClick={savePreset}>{m.ctaSavePreset}</button>
              <a className="mm-btn mm-btn-wine" href={localizePath(`/export?locations=${locations}&terminals=${terminals}&cycle=${cycle}`, locale)}>{m.ctaSample}</a>
            </div>
            {presetMsg && <p style={{ fontSize: 12, color: "var(--mm-wine)", margin: "8px 0 0" }}>{presetMsg}</p>}
          </div>

          <div className="mm-panel">
            <div className="mm-est-label" style={{ marginBottom: 8 }}>{m.colCategory}</div>
            <div className="mm-cat-list">
              <button type="button" className={`mm-cat-btn ${cat === "all" ? "is-active" : ""}`} onClick={() => { setCat("all"); setLimit(30); }}>
                <span>{m.catAll}</span><span>{catCounts.all}</span>
              </button>
              {CATEGORIES.map((c) => (
                <button key={c} type="button" className={`mm-cat-btn ${cat === c ? "is-active" : ""}`} onClick={() => { setCat(c); setLimit(30); }}>
                  <span>{catLabel(c, m)}</span><span>{catCounts[c] || 0}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {discovered.length > 0 && (
        <section className="mm-section">
          <div className="mm-section-head">
            <h2>{m.ossSectionTitle}</h2>
            <p>{m.ossSectionSub}</p>
          </div>
          <div className="mm-oss-grid">
            {discovered.map((r) => (
              <article key={r.slug} className="mm-oss-card">
                <h3><a href={r.githubUrl} target="_blank" rel="nofollow noopener noreferrer">{r.name}</a></h3>
                <p>{r.description}</p>
                <div className="mm-oss-meta">
                  <span>{r.license}</span>
                  <span>{r.stars.toLocaleString("en-US")} {m.starsLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <aside className="mm-disclaimer">
        <strong>{m.disclaimerTitle}</strong>
        <span>{m.disclaimerBody}</span>
      </aside>

      {compareSlugs.length > 0 && (
        <div className="mm-compare-bar">
          <span>{fmt(m.compareBarSelected, { n: compareSlugs.length })}</span>
          <div style={{ display: "flex", gap: 8 }}>
            {compareSlugs.length === 2 && (
              <a className="mm-btn mm-btn-sm mm-btn-wine" href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>
                {m.compareBarOpen}
              </a>
            )}
            <button type="button" className="mm-btn mm-btn-sm mm-btn-outline" onClick={() => setCompareSlugs([])}>{m.compareBarClear}</button>
          </div>
        </div>
      )}
    </main>
  );
}
