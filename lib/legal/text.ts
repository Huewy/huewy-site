// The legal pages are written as plain data with a tiny inline syntax, so the same files can be
// rendered by the app and by huewy.com: **bold**, [text](href), {{fact}} (filled from LEGAL) and,
// {{fact?}} (optional, left out while empty), and after filling, [[placeholder]] for a fact still
// to be added. Not nested: no links inside bold, no ")" in an href. Pure: no React, unit-tested.
import { PLACEHOLDER_LABELS, type LegalFacts } from "./entity";

export type Block = string | { ul: string[] } | { ol: string[] };
export type Section = { h: string; blocks: Block[] };
export type LegalDoc = { title: string; updatedKey: keyof LegalFacts; intro: Block[]; sections: Section[] };

export type Inline = { t: "text"; v: string } | { t: "b"; v: string } | { t: "link"; v: string; href: string } | { t: "ph"; v: string };

/** Optional facts: {{abn?}} becomes ", ABN <abn>" once set, and nothing while empty. */
const OPTIONAL: Partial<Record<keyof LegalFacts, (v: string) => string>> = { abn: (v) => `, ABN ${v}` };

/**
 * Replace {{fact}} with its value, or with a [[placeholder]] when it is still empty. Facts are
 * filled before markup is read, so a fact value must be plain text (no **, [ or ]).
 */
export function fill(s: string, facts: LegalFacts): string {
  return s.replace(/\{\{(\w+)(\?)?\}\}/g, (_, k: string, opt?: string) => {
    if (!Object.hasOwn(facts, k)) throw new Error(`Unknown legal fact {{${k}}}`);
    const key = k as keyof LegalFacts;
    const v = facts[key].trim();
    if (/[*[\]]/.test(v)) throw new Error(`Legal fact ${k} must be plain text`);
    if (opt) {
      const fmt = OPTIONAL[key];
      if (!fmt) throw new Error(`{{${k}?}} is not an optional fact`);
      return v ? fmt(v) : "";
    }
    return v || `[[To be added: ${PLACEHOLDER_LABELS[key]}]]`;
  });
}

const TOKEN = /(\*\*[^*]+\*\*|\[\[[^\]]+\]\]|\[[^\]]+\]\([^)\s]+\))/;

export function inline(s: string): Inline[] {
  return s
    .split(TOKEN)
    .filter(Boolean)
    .map((part): Inline => {
      if (part.startsWith("**") && part.endsWith("**")) return { t: "b", v: part.slice(2, -2) };
      if (part.startsWith("[[") && part.endsWith("]]")) return { t: "ph", v: part.slice(2, -2) };
      const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (m) return { t: "link", v: m[1], href: m[2] };
      return { t: "text", v: part };
    });
}

/** Every string in a document, after filling, for tests and the draft check. */
export function allText(doc: LegalDoc, facts: LegalFacts): string[] {
  const out: string[] = [doc.title];
  const add = (b: Block) => {
    if (typeof b === "string") out.push(fill(b, facts));
    else ("ul" in b ? b.ul : b.ol).forEach((s) => out.push(fill(s, facts)));
  };
  doc.intro.forEach(add);
  doc.sections.forEach((sec) => {
    out.push(sec.h);
    sec.blocks.forEach(add);
  });
  out.push(fill(`{{${doc.updatedKey}}}`, facts));
  return out;
}

/** True while any fact the document uses is still a placeholder. */
export function isDraft(doc: LegalDoc, facts: LegalFacts): boolean {
  return allText(doc, facts).some((s) => s.includes("[[To be added"));
}

/**
 * The document as plain source text (markup and {{fact}} tokens left as written), one block per
 * paragraph: the body stored in terms_versions, so the accepted version can be shown later word
 * for word. Facts stay as tokens so filling entity.ts doesn't change what version 1 says.
 */
export function sourceText(doc: LegalDoc): string {
  const block = (b: Block) =>
    typeof b === "string" ? b : "ul" in b ? b.ul.map((s) => `- ${s}`).join("\n") : b.ol.map((s, i) => `${i + 1}. ${s}`).join("\n");
  return [doc.title, ...doc.intro.map(block), ...doc.sections.flatMap((sec) => [sec.h, ...sec.blocks.map(block)])].join("\n\n");
}
