import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LEGAL } from "@/lib/legal/entity";
import { fill, inline, isDraft, type Block, type LegalDoc } from "@/lib/legal/text";

// Renders the privacy policy and Protection terms. The text lives in lib/legal (a copy of the
// app's src/lib/legal), so huewy.com and the app publish the same words.
function Text({ src }: { src: string }) {
  return (
    <>
      {inline(fill(src, LEGAL)).map((p, i) => {
        if (p.t === "b") return <b key={i}>{p.v}</b>;
        if (p.t === "ph") return <mark key={i} className="legal-ph">[{p.v}]</mark>;
        if (p.t === "link")
          return p.href.startsWith("/") ? (
            <Link key={i} href={p.href}>{p.v}</Link>
          ) : (
            <a key={i} href={p.href} {...(p.href.startsWith("http") ? { rel: "noopener" } : {})}>{p.v}</a>
          );
        return <span key={i}>{p.v}</span>;
      })}
    </>
  );
}

function BlockView({ b }: { b: Block }) {
  if (typeof b === "string") return <p><Text src={b} /></p>;
  const items = "ul" in b ? b.ul : b.ol;
  const List = "ul" in b ? "ul" : "ol";
  return <List>{items.map((it, i) => <li key={i}><Text src={it} /></li>)}</List>;
}

export default function LegalPage({ doc, other }: { doc: LegalDoc; other: { href: string; label: string } }) {
  return (
    <main className="platform-page legal-page">
      <article className="platform-page-inner legal-inner">
        <Link href="/" className="back-link"><ArrowLeft /> Back to Huewy</Link>
        <div className="section-kicker">Legal</div>
        <h1>{doc.title}</h1>
        <p className="legal-meta">Last updated: <Text src={`{{${doc.updatedKey}}}`} /></p>
        {isDraft(doc, LEGAL) && <p className="legal-draft" role="note">Draft: some details are still to be added. They are marked in this page.</p>}
        {doc.intro.map((b, i) => <BlockView key={i} b={b} />)}
        {doc.sections.map((sec) => (
          <section key={sec.h}>
            <h2>{sec.h}</h2>
            {sec.blocks.map((b, i) => <BlockView key={i} b={b} />)}
          </section>
        ))}
        <nav className="legal-foot" aria-label="Legal">
          <Link href={other.href}>{other.label}</Link>
          <a href="mailto:hello@huewy.com">hello@huewy.com</a>
        </nav>
      </article>
    </main>
  );
}
