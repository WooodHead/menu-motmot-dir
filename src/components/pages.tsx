import { useEffect, useState } from "react";
import { CATEGORIES, items, logoPath } from "../lib/catalog";
import { DEFAULT_LOCATIONS, DEFAULT_TERMINALS, PROD_ORIGIN, PRODUCT_ID, WINDSEED_ORIGIN } from "../lib/constants";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import type { Messages } from "../lib/i18n/en";
import { catLabel } from "../lib/labels";

async function startGuestCheckout(planSlug: "pro" | "featured", referenceId?: string): Promise<string | null> {
  const res = await fetch(`${WINDSEED_ORIGIN}/api/account/guest-checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId: PRODUCT_ID, planSlug, ...(referenceId ? { referenceId } : {}) }),
  });
  if (!res.ok) return null;
  const d = (await res.json()) as { checkoutUrl?: string; url?: string };
  return d.checkoutUrl || d.url || null;
}

export function PricingView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const [err, setErr] = useState("");
  const buyPro = async () => {
    setErr("");
    const u = await startGuestCheckout("pro");
    if (u) window.location.assign(u);
    else setErr(m.buyCheckoutErr);
  };
  return (
    <main className="mm-main">
      <div className="mm-page-head">
        <h1>{m.pricingTitle}</h1>
        <p>{m.pricingSub}</p>
      </div>
      <div className="mm-grid-2">
        <div className="mm-panel">
          <h2 style={{ fontSize: 22 }}>{m.proTitle}</h2>
          <div style={{ fontFamily: "var(--mm-font-mono)", fontSize: 34, fontWeight: 700, color: "var(--mm-wine)", margin: "10px 0 4px" }}>{m.proPrice}</div>
          <p style={{ color: "var(--mm-ink-soft)", marginTop: 0 }}>{m.proPeriod}</p>
          <p>{m.proDesc}</p>
          <ul><li>{m.proF1}</li><li>{m.proF2}</li><li>{m.proF3}</li><li>{m.proF4}</li></ul>
          <button type="button" className="mm-btn mm-btn-wine" onClick={buyPro}>{m.proCta}</button>
        </div>
        <div className="mm-panel">
          <h2 style={{ fontSize: 22 }}>{m.featTitle}</h2>
          <div style={{ fontFamily: "var(--mm-font-mono)", fontSize: 34, fontWeight: 700, color: "var(--mm-olive)", margin: "10px 0 4px" }}>{m.featPrice}</div>
          <p style={{ color: "var(--mm-ink-soft)", marginTop: 0 }}>{m.featPeriod}</p>
          <p>{m.featDesc}</p>
          <ul><li>{m.featF1}</li><li>{m.featF2}</li><li>{m.featF3}</li><li>{m.featF4}</li></ul>
          <a className="mm-btn mm-btn-outline" href={localizePath("/submit", locale)}>{m.featCta}</a>
        </div>
      </div>
      {err && <p style={{ color: "var(--mm-wine)", marginTop: 12 }}>{err}</p>}
    </main>
  );
}

export function ExportView(props: { locale: SiteLocale; m: Messages }) {
  const { m } = props;
  const [locations, setLocations] = useState(DEFAULT_LOCATIONS);
  const [terminals, setTerminals] = useState(DEFAULT_TERMINALS);
  const [cycle, setCycle] = useState<"annual" | "monthly">("annual");
  const [owned, setOwned] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("locations")) setLocations(Math.max(1, Number(sp.get("locations")) || DEFAULT_LOCATIONS));
    if (sp.get("terminals")) setTerminals(Math.max(1, Number(sp.get("terminals")) || DEFAULT_TERMINALS));
    if (sp.get("cycle") === "monthly") setCycle("monthly");
    fetch("/api/account/me").then((r) => (r.ok ? r.json() : null)).then((raw) => setOwned(Boolean((raw as { active?: boolean } | null)?.active))).catch(() => {});
  }, []);
  const buy = async () => {
    setErr("");
    const u = await startGuestCheckout("pro");
    if (u) window.location.assign(u);
    else setErr(m.buyCheckoutErr);
  };
  return (
    <main className="mm-main">
      <div className="mm-page-head"><h1>{m.exportTitle}</h1><p>{m.exportSub}</p></div>
      <div className="mm-panel" style={{ maxWidth: 600 }}>
        <div className="mm-grid-2">
          <div className="mm-field"><label htmlFor="ex-loc">{m.locationsLabel}</label><input id="ex-loc" type="number" min={1} max={1000} value={locations} onChange={(e) => setLocations(Math.max(1, Number(e.target.value) || 1))} /></div>
          <div className="mm-field"><label htmlFor="ex-term">{m.terminalsLabel}</label><input id="ex-term" type="number" min={1} max={5000} value={terminals} onChange={(e) => setTerminals(Math.max(1, Number(e.target.value) || 1))} /></div>
        </div>
        <div className="mm-field">
          <label htmlFor="ex-cyc">{m.cycleLabel}</label>
          <select id="ex-cyc" value={cycle} onChange={(e) => setCycle(e.target.value as "annual" | "monthly")}>
            <option value="annual">{m.cycleAnnual}</option>
            <option value="monthly">{m.cycleMonthly}</option>
          </select>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
          <a className="mm-btn mm-btn-outline" href={`/api/export/workbook?mode=sample&locations=${locations}&terminals=${terminals}&cycle=${cycle}`}>{m.exportSampleBtn}</a>
          {owned ? (
            <a className="mm-btn mm-btn-wine" href={`/api/export/workbook?mode=pro&locations=${locations}&terminals=${terminals}&cycle=${cycle}`}>{m.exportProBtn}</a>
          ) : (
            <button type="button" className="mm-btn mm-btn-wine" onClick={buy}>{m.exportBuyBtn}</button>
          )}
        </div>
        <p style={{ fontSize: 12.5, color: "var(--mm-ink-soft)", marginTop: 12 }}>{m.exportSignInHint}</p>
        {err && <p style={{ color: "var(--mm-wine)" }}>{err}</p>}
      </div>
    </main>
  );
}

export function SubmitView(props: { locale: SiteLocale; m: Messages }) {
  const { m } = props;
  const [form, setForm] = useState({ toolName: "", website: "https://", category: CATEGORIES[0], pricingModel: "commercial", startingPrice: "", contactEmail: "", summary: "", tier: "free" });
  const [msg, setMsg] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    const r = await fetch("/api/submissions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (!r.ok) { setMsg(m.submitErr); return; }
    const d = (await r.json()) as { id: string };
    setMsg(m.submitOk.replace("{id}", d.id));
    if (form.tier === "featured") {
      const u = await startGuestCheckout("featured", d.id);
      if (u) window.location.assign(u);
    }
  };
  return (
    <main className="mm-main">
      <div className="mm-page-head"><h1>{m.submitTitle}</h1><p>{m.submitSub}</p></div>
      <form className="mm-panel" style={{ maxWidth: 640 }} onSubmit={submit}>
        <div className="mm-field"><label htmlFor="s-name">{m.submitName}</label><input id="s-name" type="text" required value={form.toolName} onChange={(e) => setForm({ ...form, toolName: e.target.value })} /></div>
        <div className="mm-field"><label htmlFor="s-url">{m.submitWebsite}</label><input id="s-url" type="url" required value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></div>
        <div className="mm-grid-2">
          <div className="mm-field"><label htmlFor="s-cat">{m.submitCategory}</label><select id="s-cat" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as typeof CATEGORIES[number] })}>{CATEGORIES.map((c) => <option key={c} value={c}>{catLabel(c, m)}</option>)}</select></div>
          <div className="mm-field"><label htmlFor="s-mod">{m.submitModel}</label><select id="s-mod" value={form.pricingModel} onChange={(e) => setForm({ ...form, pricingModel: e.target.value })}><option value="commercial">{m.modelCommercial}</option><option value="freemium">{m.modelFreemium}</option><option value="oss">{m.modelOss}</option><option value="quote">{m.modelQuote}</option></select></div>
        </div>
        <div className="mm-grid-2">
          <div className="mm-field"><label htmlFor="s-price">{m.submitStarting}</label><input id="s-price" type="text" value={form.startingPrice} onChange={(e) => setForm({ ...form, startingPrice: e.target.value })} /></div>
          <div className="mm-field"><label htmlFor="s-mail">{m.submitEmail}</label><input id="s-mail" type="email" required value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} /></div>
        </div>
        <div className="mm-field"><label htmlFor="s-sum">{m.submitSummary}</label><textarea id="s-sum" rows={3} required minLength={10} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></div>
        <div className="mm-field"><label htmlFor="s-tier">{m.navPricing}</label><select id="s-tier" value={form.tier} onChange={(e) => setForm({ ...form, tier: e.target.value })}><option value="free">{m.submitTierFree}</option><option value="featured">{m.submitTierFeat}</option></select></div>
        <button type="submit" className="mm-btn mm-btn-wine">{m.submitBtn}</button>
        {msg && <p style={{ marginTop: 12, color: "var(--mm-wine)" }}>{msg}</p>}
      </form>
    </main>
  );
}

export function AccountView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const [acct, setAcct] = useState<{ loggedIn?: boolean; email?: string; active?: boolean } | null>(null);
  const [presets, setPresets] = useState<Array<{ id: string; label: string; locations: number; terminals: number; cycle: string }>>([]);
  useEffect(() => {
    fetch("/api/account/me").then((r) => (r.ok ? r.json() : null)).then((raw) => setAcct((raw as { loggedIn?: boolean; email?: string; active?: boolean } | null) ?? { loggedIn: false })).catch(() => setAcct({ loggedIn: false }));
    fetch("/api/presets").then((r) => (r.ok ? r.json() : null)).then((raw) => setPresets(((raw as { presets?: typeof presets } | null)?.presets) || [])).catch(() => {});
  }, []);
  const signOut = async () => { await fetch("/api/account/logout", { method: "POST" }); window.location.reload(); };
  return (
    <main className="mm-main">
      <div className="mm-page-head"><h1>{m.accountTitle}</h1><p>{m.accountSub}</p></div>
      <div className="mm-panel" style={{ maxWidth: 640 }}>
        {!acct?.loggedIn ? (
          <a className="mm-btn mm-btn-wine" href={`${WINDSEED_ORIGIN}/api/account/google/start?returnTo=${encodeURIComponent(`${PROD_ORIGIN}${localizePath("/account", locale)}`)}`}>{m.accountSignIn}</a>
        ) : (
          <>
            <p><strong>{m.accountSignedInAs}:</strong> {acct.email || "Member"}</p>
            <p><strong>{m.accountPlan}:</strong> {acct.active ? "Pro Workbook" : "Free"}</p>
            <button type="button" className="mm-btn mm-btn-outline" onClick={signOut}>{m.accountSignOut}</button>
            <h2 style={{ fontSize: 18, marginTop: 22 }}>{m.accountPresets}</h2>
            {presets.length === 0 ? <p style={{ color: "var(--mm-ink-muted)" }}>{m.accountNoPresets}</p> : (
              <ul>{presets.map((p) => <li key={p.id}>{p.label} — {p.locations} loc · {p.terminals} screens ({p.cycle})</li>)}</ul>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export function InfoPageView(props: { kind: "privacy" | "terms" | "refund" | "media-credits"; locale: SiteLocale; m: Messages }) {
  const { kind, locale, m } = props;
  if (kind === "media-credits") {
    return (
      <main className="mm-main">
        <div className="mm-page-head"><h1>{m.creditsTitle}</h1><p>{m.creditsSub}</p></div>
        <div className="mm-grid-3">
          {items.slice(0, 60).map((it) => (
            <div key={it.slug} className="mm-panel" style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <img className="mm-logo" src={logoPath(it.slug)} alt={`${it.name} logo`} width={32} height={32} loading="lazy" />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13.5 }}><a href={localizePath(`/tools/${it.slug}`, locale)} style={{ textDecoration: "none" }}>{it.name}</a></div>
                <div style={{ fontSize: 11.5, color: "var(--mm-ink-soft)" }}>{it.url.replace(/^https?:\/\//, "").split("/")[0]}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    );
  }
  const title = kind === "privacy" ? m.footerPrivacy : kind === "terms" ? m.footerTerms : m.footerRefund;
  const body = kind === "privacy" ? m.privacyBody : kind === "terms" ? m.termsBody : m.refundBody;
  return (
    <main className="mm-main">
      <article className="mm-guide-article">
        <h1>{title}</h1>
        <p style={{ marginTop: 14 }}>{body}</p>
        <p style={{ marginTop: 18 }}><a className="mm-btn mm-btn-outline" href={localizePath("/", locale)}>{m.backHome}</a></p>
      </article>
    </main>
  );
}
