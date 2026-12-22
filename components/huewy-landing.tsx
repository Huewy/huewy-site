"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  Link2,
  Menu,
  PenLine,
  Scale,
  ShieldCheck,
  X,
} from "lucide-react";
import { joinWaitlist } from "@/app/actions/waitlist";

const HUEWY_WORDMARK = "/brand/huewy-wordmark-large.png";
const HUEWY_ICON = "/brand/huewy-icon.png";
const CONTACT_EMAIL = "hello@huewy.com";

// The app's address. Until it is set, every "Start a case" button opens the waitlist instead,
// so this page never sends anyone to a form that isn't open.
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "";

const steps = [
  {
    icon: Link2,
    title: "Share the link",
    body: "Paste the link to the Google review and tell us, in a line, why it's unfair.",
  },
  {
    icon: Scale,
    title: "See your odds",
    body: "We check it against Google's rules. You see Strong, Possible or Weak, and the reason why.",
  },
  {
    icon: PenLine,
    title: "We make your case",
    body: "Huewy writes the strongest honest argument it can. A person checks it, then files it with Google.",
  },
  {
    icon: Bell,
    title: "We keep watch",
    body: "We check whether the review is still up, and email you when something changes.",
  },
];

const grades = [
  { name: "Strong", tone: "strong", body: "It looks like it breaks one of Google's rules, and we can point to where." },
  { name: "Possible", tone: "possible", body: "There's an argument to make, but Google could go either way." },
  { name: "Weak", tone: "weak", body: "The odds are low, and we'll tell you why. You can still send it in, and we'll still make your best case." },
];

const whyItems = [
  {
    title: "Straight about your odds",
    body: "You see how strong your case is before anything goes to Google.",
  },
  {
    title: "A person checks every report",
    body: "Nothing is filed automatically. Someone at Huewy reads it first.",
  },
  {
    title: "Only Google's own channels",
    body: "No fake accounts, no mass flagging and no made-up claims. We argue from the facts you give us.",
  },
  {
    title: "Never your password",
    body: "We don't ask for your Google login. A link to the review is enough.",
  },
];

const faqs: [string, string][] = [
  [
    "Can you guarantee removal?",
    "No, and nobody can. Google makes the final call. We put forward the strongest honest case we can and tell you your odds up front.",
  ],
  [
    "What if the review is from a real customer?",
    "You can still send it in. Google doesn't take reviews down just for being negative, so the odds are usually low, and we'll say so. We'll look for anything in it that may break Google's rules and make that case. We won't invent facts or say something we know isn't true.",
  ],
  [
    "How does it work?",
    "You share the link. We grade the case and show you why. Huewy writes the report, a person checks it, and we file it with Google. Then we keep checking whether the review is still up and email you when something changes.",
  ],
  [
    "Is this allowed?",
    "Yes. Anyone can report a review to Google, and we use Google's own reporting tools. You'll need to confirm that you own or manage the business and that what you've told us is true.",
  ],
  [
    "Which review sites do you cover?",
    "Google only for now. We'll look at others once Google is working well.",
  ],
  [
    "What does it cost?",
    "It's free while we test. Later, Huewy will be a monthly subscription. We won't charge you without asking you first.",
  ],
];

function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Huewy home">
      <img className="logo-wordmark" src={HUEWY_WORDMARK} alt="Huewy" />
    </a>
  );
}

/** Illustrative case. The business, reviewer and dates are made up. */
function ProductPreview() {
  return (
    <div className="preview-wrap" aria-hidden="true">
      <div className="glow" />
      <div className="browser-window nm-preview">
        <div className="nm-preview-body">
          <div className="nm-preview-head">
            <div>
              <small>Your case</small>
              <strong>Wattlebrook Bakehouse</strong>
            </div>
            <span className="hc-grade" data-tone="strong">Strong</span>
          </div>
          <div className="nm-review">
            <div className="nm-review-top">
              <span className="nm-avatar">Q</span>
              <div>
                <b>Quill Fernsby</b>
                <small>★☆☆☆☆</small>
              </div>
            </div>
            <p>
              &ldquo;Never been here, but my mate who runs the café across the
              road says it&apos;s a rip-off. Go to his place instead.&rdquo;
            </p>
            <div className="nm-policy">
              <ShieldCheck />
              <span>May break Google&apos;s fake engagement rule</span>
            </div>
          </div>
          <div className="nm-review hc-argument">
            <small>The case Huewy makes</small>
            <p>
              The reviewer says they have never visited, and sends readers to a
              competing café run by a friend.
            </p>
          </div>
          <ol className="hc-track">
            <li data-done="true"><Check /> Received</li>
            <li data-done="true"><Check /> Graded</li>
            <li data-done="true"><Check /> Filed with Google</li>
            <li>Watching the listing</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

function StartButton({ onWaitlist, className, label = "Start a case", source = "site-waitlist" }: {
  onWaitlist: (source: string) => void;
  className: string;
  label?: string;
  source?: string;
}) {
  return APP_URL ? (
    <a className={className} href={APP_URL}>{label} <ArrowRight /></a>
  ) : (
    <button className={className} type="button" onClick={() => onWaitlist(source)}>Join the waitlist <ArrowRight /></button>
  );
}

export default function HuewyLanding({ waitlistCount }: { waitlistCount: number }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistSource, setWaitlistSource] = useState("site-waitlist");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);
  const [waitlistError, setWaitlistError] = useState<string | null>(null);
  const [waitlist, setWaitlist] = useState({ firstName: "", lastName: "", company: "", email: "", message: "" });
  const waitlistDialogRef = useRef<HTMLDivElement>(null);
  const waitlistCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!waitlistOpen) return;
    waitlistCloseRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setWaitlistOpen(false);
      if (event.key !== "Tab" || !waitlistDialogRef.current) return;
      const focusable = Array.from(waitlistDialogRef.current.querySelectorAll<HTMLElement>("button, input, textarea"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [waitlistOpen]);

  const LOOPS_FORM_URL = "https://app.loops.so/api/newsletter-form/cmucdscsa0zff0izrsbi29xuh";

  const openWaitlist = (source = "site-waitlist") => {
    setWaitlistSource(source);
    setWaitlistSubmitted(false);
    setWaitlistError(null);
    setWaitlistOpen(true);
  };
  const closeWaitlist = () => setWaitlistOpen(false);
  const submitWaitlist = async (event: React.FormEvent) => {
    event.preventDefault();
    if (waitlistSubmitting) return;
    setWaitlistError(null);
    setWaitlistSubmitting(true);
    try {
      const body = new URLSearchParams();
      body.set("email", waitlist.email);
      if (waitlist.firstName) body.set("firstName", waitlist.firstName);
      if (waitlist.lastName) body.set("lastName", waitlist.lastName);
      if (waitlist.company) body.set("company", waitlist.company);
      if (waitlist.message) body.set("notes", waitlist.message);
      body.set("formSource", waitlistSource);
      const res = await fetch(LOOPS_FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Signup failed (${res.status}). Please try again.`);
      try {
        const fd = new FormData();
        fd.set("email", waitlist.email);
        fd.set("source", waitlistSource);
        const result = await joinWaitlist(null, fd);
        if (result && !result.ok) console.error("[waitlist] Supabase insert failed:", result.error);
      } catch (supaErr) {
        console.error("[waitlist] Supabase insert threw:", supaErr);
      }
      setWaitlistSubmitted(true);
    } catch (err) {
      setWaitlistError(err instanceof Error ? err.message : "Signup failed. Please try again.");
    } finally {
      setWaitlistSubmitting(false);
    }
  };

  return (
    <main id="top">
      <header>
        <div className="container">
          <div className="nav-pill">
            <Logo />
            <span className="nav-brand-divider" aria-hidden="true" />
            <nav className={menuOpen ? "open" : ""}>
              <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
              <a href="#odds" onClick={() => setMenuOpen(false)}>Your odds</a>
              <a href="#cost" onClick={() => setMenuOpen(false)}>Cost</a>
              <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
              <span className="mobile-menu-divider" aria-hidden="true" />
              <StartButton className="nav-cta" onWaitlist={(from) => { setMenuOpen(false); openWaitlist(from); }} />
            </nav>
            <button
              className="menu-button"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* 1. Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> {APP_URL ? "Free while we test" : "Opening soon · Free while we test"}
            </div>
            <h1>
              Got an unfair Google review?
              <br />
              <em>We&apos;ll fight it for you.</em>
            </h1>
            <p className="lead nm-lead">
              Share the link. Huewy shows you your odds, writes the strongest
              honest case and reports it to Google for you.
            </p>
            <p className="nm-guarantee" role="note">
              <ShieldCheck aria-hidden="true" />
              <span>Removal is never guaranteed. Google makes the final call.</span>
            </p>
            <div className="hero-waitlist-row">
              <StartButton className="button primary" onWaitlist={openWaitlist} />
              <span>
                {!APP_URL && waitlistCount >= 50 ? (
                  <>Join <span className="text-[#7B61FF]">{waitlistCount.toLocaleString("en-AU")}</span> business owners</>
                ) : (
                  <>For Australian businesses</>
                )}
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <ProductPreview />
            <p className="nm-preview-caption">An example case. The business, reviewer and case are made up.</p>
          </div>
        </div>
      </section>

      {/* 2. How it works */}
      <section className="nm-section nm-how" id="how">
        <div className="container">
          <div className="section-kicker nm-center">How it works</div>
          <h2 className="nm-h2 nm-center">
            Four steps. <span>You only do the first.</span>
          </h2>
          <ol className="nm-steps hc-four">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title}>
                  <div className="nm-step-top">
                    <span className="nm-step-num">0{i + 1}</span>
                    <Icon aria-hidden="true" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. Odds */}
      <section className="nm-section" id="odds">
        <div className="container">
          <div className="section-kicker nm-center">Your odds</div>
          <h2 className="nm-h2 nm-center">
            You&apos;ll know where you stand, <span>and it&apos;s your call.</span>
          </h2>
          <ul className="hc-grades">
            {grades.map((g) => (
              <li key={g.name}>
                <span className="hc-grade" data-tone={g.tone}>{g.name}</span>
                <p>{g.body}</p>
              </li>
            ))}
          </ul>
          <p className="nm-honest">
            Most negative reviews are hard to shift. Google acts on reviews that
            break its rules, not ones that are only unfair. We&apos;d rather tell
            you that now than after you&apos;ve paid someone.
          </p>
        </div>
      </section>

      {/* 4. Cost */}
      <section className="nm-section nm-plans-section" id="cost">
        <div className="container">
          <div className="section-kicker nm-center">Cost</div>
          <h2 className="nm-h2 nm-center">
            Free <span>while we test.</span>
          </h2>
          <article className="nm-plan nm-plan-featured hc-plan">
            <div className="nm-price">A$0</div>
            <p className="nm-plan-sub">No card needed.</p>
            <ul className="nm-list">
              <li><Check /> Google reviews</li>
              <li><Check /> Your case graded, with the reason why</li>
              <li><Check /> A report written, checked and filed for you</li>
              <li><Check /> Updates by email</li>
            </ul>
            <StartButton className="button primary" onWaitlist={openWaitlist} source="plan-free" />
          </article>
          <p className="nm-plans-footnote">
            Places are limited, because a person checks every case. Later, Huewy
            will be a monthly subscription. We won&apos;t charge you without
            asking you first.
          </p>
        </div>
      </section>

      {/* 5. Why Huewy */}
      <section className="why" id="why">
        <div className="container">
          <div className="section-kicker">Why Huewy</div>
          <h2>
            On your side, <span>and straight with you.</span>
          </h2>
          <div className="nm-why-grid hc-four">
            {whyItems.map((item, i) => (
              <div key={item.title}>
                <b>0{i + 1}</b>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="faq" id="faq">
        <div className="container">
          <div className="section-kicker">FAQs</div>
          <h2>Questions, answered.</h2>
          <div className="faq-list">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" id="waitlist">
        <div className="container cta-box">
          <img className="cta-logo-mark" src={HUEWY_ICON} alt="Huewy logo mark" />
          <div className="section-kicker">{APP_URL ? "Free while we test" : "Opening soon"}</div>
          <h2>{APP_URL ? "Send us the review." : "Be first in."}</h2>
          <p>
            {APP_URL
              ? "Paste the link and we'll take it from there."
              : "Leave your email and we'll tell you when you can send in your first review."}
          </p>
          <StartButton className="button dark-button waitlist-open-button" onWaitlist={openWaitlist} />
          <small>{APP_URL ? "" : "No spam. Just the launch note. "}Removal is never guaranteed. Google makes the final call.</small>
        </div>
      </section>

      {/* 7. Footer */}
      <footer>
        <div className="container footer-inner">
          <Logo />
          <span>© 2026 Huewy</span>
          <div>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
        </div>
        <p className="container nm-trademarks">
          Google is a trademark of Google LLC. Huewy is not affiliated with or endorsed by Google.
        </p>
      </footer>

      {waitlistOpen && (
        <div className="waitlist-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeWaitlist(); }}>
          <div className="waitlist-modal" role="dialog" aria-modal="true" aria-labelledby="waitlist-title" ref={waitlistDialogRef}>
            <button className="waitlist-modal-close" type="button" aria-label="Close dialog" onClick={closeWaitlist} ref={waitlistCloseRef}><X /></button>
            {waitlistSubmitted ? (
              <div className="waitlist-success"><h2 id="waitlist-title">Thanks, you&apos;re on the list.</h2><p>We&apos;ll email you when Huewy opens.</p><button className="button dark-button" type="button" onClick={closeWaitlist}>Close</button></div>
            ) : (
              <form onSubmit={submitWaitlist}>
                <div className="section-kicker">Opening soon</div>
                <h2 id="waitlist-title">Join the Huewy waitlist</h2>
                <p>We&apos;ll email you when you can send in your first review.</p>
                <label>First Name <span>(optional)</span><input value={waitlist.firstName} onChange={(e) => setWaitlist({ ...waitlist, firstName: e.target.value })} /></label>
                <label>Last Name <span>(optional)</span><input value={waitlist.lastName} onChange={(e) => setWaitlist({ ...waitlist, lastName: e.target.value })} /></label>
                <label>Business <span>(optional)</span><input value={waitlist.company} onChange={(e) => setWaitlist({ ...waitlist, company: e.target.value })} /></label>
                <label>Business email <input required type="email" value={waitlist.email} onChange={(e) => setWaitlist({ ...waitlist, email: e.target.value })} /></label>
                <label>Feedback or questions <span>(optional)</span><textarea rows={4} value={waitlist.message} onChange={(e) => setWaitlist({ ...waitlist, message: e.target.value })} /></label>
                {waitlistError && <p role="alert" style={{ color: "#c53030", fontSize: 13, margin: "0 0 8px" }}>{waitlistError}</p>}
                <button className="button dark-button" type="submit" disabled={waitlistSubmitting}>{waitlistSubmitting ? "Joining…" : "Join the waitlist"}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
