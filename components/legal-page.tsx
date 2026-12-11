import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LEGAL } from "@/lib/legal/entity";
import { fill, inline, isDraft, type Block, type LegalDoc } from "@/lib/legal/text";

// Renders the privacy policy and the terms (terms of use, then Protection terms). The text lives in lib/legal (a copy of the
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
            <a key={i} href={p.href}>{p.v}</a>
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

export type LegalPart = { doc: LegalDoc; id: string };

function DocBody({ doc, level }: { doc: LegalDoc; level: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <>
      <p className="legal-meta">Last updated: <Text src={`{{${doc.updatedKey}}}`} /></p>
      {doc.intro.map((b, i) => <BlockView key={i} b={b} />)}
      {doc.sections.map((sec) => (
        <section key={sec.h}>
          <H>{sec.h}</H>
          {sec.blocks.map((b, i) => <BlockView key={i} b={b} />)}
        </section>
      ))}
    </>
  );
}

// One document, or several under one page title (the terms page: terms of use for every account,
// then Protection terms at #protection), as in the app's src/components/legal/LegalPage.tsx.
export default function LegalPage({
  doc,
  parts,
  title,
  other,
}: { other: { href: string; label: string } } & (
  | { doc: LegalDoc; parts?: never; title?: never }
  | { doc?: never; parts: LegalPart[]; title: string }
)) {
  const docs = parts ? parts.map((p) => p.doc) : [doc!];
  return (
    <main className="platform-page legal-page">
      <article className="platform-page-inner legal-inner">
        <Link href="/" className="back-link"><ArrowLeft /> Back to Huewy</Link>
        <div className="section-kicker">Legal</div>
        <h1>{parts ? title : doc!.title}</h1>
        {docs.some((d) => isDraft(d, LEGAL)) && <p className="legal-draft" role="note">Draft: some details are still to be added. They are marked in this page.</p>}
        {parts ? (
          <>
            <nav aria-label="On this page" className="legal-toc">
              <ul>{parts.map((p) => <li key={p.id}><a href={`#${p.id}`}>{p.doc.title}</a></li>)}</ul>
            </nav>
            {parts.map((p) => (
              <section key={p.id} id={p.id} className="legal-part" aria-labelledby={`${p.id}-h`}>
                <h2 id={`${p.id}-h`}>{p.doc.title}</h2>
                <DocBody doc={p.doc} level={3} />
              </section>
            ))}
          </>
        ) : (
          <DocBody doc={doc!} level={2} />
        )}
        <nav className="legal-foot" aria-label="Legal">
          <Link href={other.href}>{other.label}</Link>
          <a href="mailto:hello@huewy.com">hello@huewy.com</a>
        </nav>
      </article>
    </main>
  );
}
