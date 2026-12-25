import { useEffect, useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import { bySlug, estimateMonthly, formatMoney, items, logoPath, previewPath } from "../lib/catalog";
import { DEFAULT_LOCATIONS, DEFAULT_TERMINALS } from "../lib/constants";
import { loadGuideDoc, type GuideDoc } from "../lib/guides";
import { fmt } from "../lib/i18n";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import type { Messages } from "../lib/i18n/en";
import { catLabel, modelLabel, unitLabel } from "../lib/labels";

export function ToolDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const it = bySlug.get(slug);
  if (!it) return null;
  const estAnnual = estimateMonthly(it, { locations: DEFAULT_LOCATIONS, terminals: DEFAULT_TERMINALS, cycle: "annual" });
  const estMonthly = estimateMonthly(it, { locations: DEFAULT_LOCATIONS, terminals: DEFAULT_TERMINALS, cycle: "monthly" });
  const related = items.filter((x) => x.cat === it.cat && x.slug !== it.slug).slice(0, 6);

  return (
    <main className="mm-main">
      <p style={{ margin: "0 0 14px" }}><a href={localizePath("/", locale)} style={{ color: "var(--mm-wine)", textDecoration: "none", fontWeight: 600 }}>← {m.toolBack}</a></p>
      <div className="mm-grid-2" style={{ alignItems: "start" }}>
        <div className="mm-panel">
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
            <img className="mm-logo" src={logoPath(it.slug)} alt={`${it.name} logo`} width={52} height={52} />
            <div>
              <h1 style={{ fontSize: 28 }}>{it.name}</h1>
              <div style={{ display: "flex", gap: 8, marginTop: 4, flexWrap: "wrap" }}>
                <span className={`mm-tag mm-tag-${it.model}`}>{modelLabel(it.model, m)}</span>
                <span className="mm-tag mm-tag-quote">{catLabel(it.cat, m)}</span>
              </div>
            </div>
          </div>
          <p style={{ color: "var(--mm-ink-muted)", marginBottom: 18 }}>{it.desc}</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 18 }}>
            <a className="mm-btn mm-btn-wine" href={it.url} target="_blank" rel="nofollow noopener noreferrer">{m.toolVisitSite}</a>
            <a className="mm-btn mm-btn-outline" href={it.pricingUrl} target="_blank" rel="nofollow noopener noreferrer">{m.toolVisitPricing}</a>
          </div>
          <div className="mm-table-wrap">
            <table className="mm-table">
              <tbody>
                <tr><th>{m.colUnit}</th><td>{unitLabel(it.rate, it.model, m)}</td></tr>
                <tr><th>{fmt(m.toolEstAtCurrent, { locations: DEFAULT_LOCATIONS, terminals: DEFAULT_TERMINALS, cycle: m.cycleAnnual })}</th><td>{estAnnual === null ? m.modelQuote : estAnnual === 0 ? m.freeLabel : `${formatMoney(estAnnual)}${m.perMoSuffix}`}</td></tr>
                <tr><th>{fmt(m.toolEstAtCurrent, { locations: DEFAULT_LOCATIONS, terminals: DEFAULT_TERMINALS, cycle: m.cycleMonthly })}</th><td>{estMonthly === null ? m.modelQuote : estMonthly === 0 ? m.freeLabel : `${formatMoney(estMonthly)}${m.perMoSuffix}`}</td></tr>
                {it.rate && <tr><th>{m.toolPricingNote}</th><td>{it.rate.note}</td></tr>}
                {it.oss && <tr><th>{m.toolOssLicense}</th><td>{it.oss.license} · {it.oss.stars.toLocaleString("en-US")} {m.starsLabel}</td></tr>}
                <tr><th>{m.toolVerifiedDate}</th><td>{it.rate?.verifiedDate || it.oss?.pushedAt || "2026-12-25"}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="mm-card">
          <img className="mm-card-thumb" src={previewPath(it.slug)} alt={`${it.name} homepage preview`} width={640} height={400} />
        </div>
      </div>

      <section className="mm-section">
        <div className="mm-section-head"><h2>{m.toolRelated}</h2></div>
        <div className="mm-grid-3">
          {related.map((r) => (
            <article key={r.slug} className="mm-panel">
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
                <img className="mm-logo" src={logoPath(r.slug)} alt={`${r.name} logo`} width={32} height={32} loading="lazy" />
                <strong><a href={localizePath(`/tools/${r.slug}`, locale)} style={{ textDecoration: "none" }}>{r.name}</a></strong>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "var(--mm-ink-muted)" }}>{r.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function CompareIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  return (
    <main className="mm-main">
      <div className="mm-page-head">
        <h1>{m.compareTitle}</h1>
        <p>{m.compareSub}</p>
      </div>
      <div className="mm-grid-2">
        {COMPARE_PAIRS.map((p) => (
          <article key={p.slug} className="mm-panel">
            <h2 style={{ fontSize: 17, marginBottom: 6 }}>
              <a href={localizePath(`/compare/${p.slug}`, locale)} style={{ textDecoration: "none" }}>{p.title}</a>
            </h2>
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--mm-ink-muted)" }}>{p.focus}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

export function ComparePairView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const parts = slug.split("-vs-");
  const a = bySlug.get(parts[0] || "");
  const b = bySlug.get(parts[1] || "");
  if (!a || !b) {
    return (
      <main className="mm-main">
        <p>{m.compareSelectTwo}</p>
        <a className="mm-btn mm-btn-wine" href={localizePath("/compare", locale)}>{m.navCompare}</a>
      </main>
    );
  }
  const cases = [
    { label: "1 loc · 2 screens (annual)", locations: 1, terminals: 2, cycle: "annual" as const },
    { label: "2 loc · 4 screens (annual)", locations: 2, terminals: 4, cycle: "annual" as const },
    { label: "5 loc · 15 screens (annual)", locations: 5, terminals: 15, cycle: "annual" as const },
    { label: "2 loc · 4 screens (monthly)", locations: 2, terminals: 4, cycle: "monthly" as const },
  ];
  return (
    <main className="mm-main">
      <div className="mm-page-head">
        <h1>{a.name} vs {b.name}</h1>
        <p>{COMPARE_PAIRS.find((x) => x.slug === slug)?.focus || m.compareSub}</p>
      </div>
      <div className="mm-table-wrap">
        <table className="mm-table">
          <thead><tr><th>Metric</th><th>{a.name}</th><th>{b.name}</th></tr></thead>
          <tbody>
            <tr><td>{m.colCategory}</td><td>{catLabel(a.cat, m)}</td><td>{catLabel(b.cat, m)}</td></tr>
            <tr><td>{m.colModel}</td><td>{modelLabel(a.model, m)}</td><td>{modelLabel(b.model, m)}</td></tr>
            <tr><td>{m.colUnit}</td><td>{unitLabel(a.rate, a.model, m)}</td><td>{unitLabel(b.rate, b.model, m)}</td></tr>
            {cases.map((c) => {
              const ea = estimateMonthly(a, c);
              const eb = estimateMonthly(b, c);
              return (
                <tr key={c.label}>
                  <td>{c.label}</td>
                  <td>{ea === null ? m.modelQuote : ea === 0 ? m.freeLabel : `${formatMoney(ea)}${m.perMoSuffix}`}</td>
                  <td>{eb === null ? m.modelQuote : eb === 0 ? m.freeLabel : `${formatMoney(eb)}${m.perMoSuffix}`}</td>
                </tr>
              );
            })}
            <tr><td>{m.toolPricingNote}</td><td>{a.rate?.note || a.desc}</td><td>{b.rate?.note || b.desc}</td></tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

export function BudgetIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  return (
    <main className="mm-main">
      <div className="mm-page-head">
        <h1>{m.budgetTitle}</h1>
        <p>{m.budgetSub}</p>
      </div>
      <div className="mm-grid-3">
        {BUDGET_SCENARIOS.map((s) => (
          <article key={s.slug} className="mm-panel">
            <h2 style={{ fontSize: 16, marginBottom: 6 }}>
              <a href={localizePath(`/budget/${s.slug}`, locale)} style={{ textDecoration: "none" }}>{s.title}</a>
            </h2>
            <p style={{ margin: "0 0 8px", fontSize: 13, color: "var(--mm-ink-muted)" }}>{s.persona}</p>
            <span className="mm-tag mm-tag-commercial">{s.locations} loc · {s.terminals} screens · {s.cycle}</span>
          </article>
        ))}
      </div>
    </main>
  );
}

export function BudgetScenarioView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const s = BUDGET_SCENARIOS.find((x) => x.slug === slug);
  if (!s) return <main className="mm-main"><p>{m.noResults}</p></main>;
  const rows = items.filter((it) => it.rate !== null).map((it) => ({ it, est: estimateMonthly(it, s) ?? 0 })).sort((x, y) => x.est - y.est);
  return (
    <main className="mm-main">
      <div className="mm-page-head">
        <h1>{s.title}</h1>
        <p>{s.persona} · {s.locations} locations · {s.terminals} screens ({s.cycle})</p>
      </div>
      <div className="mm-table-wrap">
        <table className="mm-table">
          <thead><tr><th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colUnit}</th><th>{m.colEstMo}</th></tr></thead>
          <tbody>
            {rows.map(({ it, est }) => (
              <tr key={it.slug}>
                <td><a href={localizePath(`/tools/${it.slug}`, locale)} style={{ fontWeight: 600, textDecoration: "none" }}>{it.name}</a></td>
                <td>{catLabel(it.cat, m)}</td>
                <td>{unitLabel(it.rate, it.model, m)}</td>
                <td>{est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export function GuidesIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  return (
    <main className="mm-main">
      <div className="mm-page-head">
        <h1>{m.guidesTitle}</h1>
        <p>{m.guidesSub}</p>
      </div>
      <div className="mm-grid-2">
        {GUIDES.map((g) => (
          <article key={g.slug} className="mm-panel">
            <span className="mm-tag mm-tag-freemium" style={{ marginBottom: 8 }}>{g.publishedDate}</span>
            <h2 style={{ fontSize: 19, marginBottom: 8 }}>
              <a href={localizePath(`/guides/${g.slug}`, locale)} style={{ textDecoration: "none" }}>{locale === "zh" || locale === "zh-tw" ? g.titleZh : g.titleEn}</a>
            </h2>
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--mm-ink-muted)" }}>{locale === "zh" || locale === "zh-tw" ? g.descZh : g.descEn}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

export function GuideArticleView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const [doc, setDoc] = useState<GuideDoc | null>(null);
  useEffect(() => { loadGuideDoc(slug, locale).then(setDoc); }, [slug, locale]);
  if (!doc) return <main className="mm-main"><p>{m.loadingText}</p></main>;
  return (
    <main className="mm-main">
      <p style={{ margin: "0 0 14px" }}><a href={localizePath("/guides", locale)} style={{ color: "var(--mm-wine)", textDecoration: "none", fontWeight: 600 }}>← {m.navGuides}</a></p>
      <article className="mm-guide-article">
        <span className="mm-tag mm-tag-freemium" style={{ marginBottom: 10 }}>{doc.publishedDate}</span>
        <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.1rem)", marginBottom: 10 }}>{doc.title}</h1>
        {doc.subtitle && <p style={{ color: "var(--mm-ink-muted)", fontSize: 15.5 }}>{doc.subtitle}</p>}
        {doc.disclaimer && <div className="mm-disclaimer" style={{ marginTop: 14 }}>{doc.disclaimer}</div>}
        {doc.sections.map((sec, idx) => (
          <section key={idx}>
            <h2>{sec.heading}</h2>
            {sec.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
            {sec.bullets && <ul>{sec.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>}
            {sec.table && (
              <div className="mm-table-wrap" style={{ margin: "14px 0" }}>
                <table className="mm-table">
                  <thead><tr>{sec.table.headers.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                  <tbody>{sec.table.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        {doc.faqs && doc.faqs.length > 0 && (
          <section>
            <h2>{m.guideFaq}</h2>
            {doc.faqs.map((f, i) => <div key={i} style={{ marginBottom: 14 }}><strong>{f.q}</strong><p>{f.a}</p></div>)}
          </section>
        )}
        {doc.sources && doc.sources.length > 0 && (
          <section>
            <h2>{m.guideSources}</h2>
            <ul>{doc.sources.map((s, i) => <li key={i}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer">{s.label}</a></li>)}</ul>
          </section>
        )}
      </article>
    </main>
  );
}
