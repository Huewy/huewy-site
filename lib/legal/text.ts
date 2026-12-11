// The legal pages are written as plain data with a tiny inline syntax, so the same files can be
// rendered by the app and by huewy.com: **bold**, [text](href), {{fact}} (filled from LEGAL) and,
// after filling, [[placeholder]] for a fact still to be added. Pure: no React, unit-tested.
import { PLACEHOLDER_LABELS, type LegalFacts } from "./entity";

export type Block = string | { ul: string[] } | { ol: string[] };
export type Section = { h: string; blocks: Block[] };
export type LegalDoc = { title: string; updatedKey: keyof LegalFacts; intro: Block[]; sections: Section[] };

export type Inline = { t: "text"; v: string } | { t: "b"; v: string } | { t: "link"; v: string; href: string } | { t: "ph"; v: string };

/** Replace {{fact}} with its value, or with a [[placeholder]] when it is still empty. */
export function fill(s: string, facts: LegalFacts): string {
  return s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => {
    if (!(k in facts)) throw new Error(`Unknown legal fact {{${k}}}`);
    const key = k as keyof LegalFacts;
    const v = facts[key].trim();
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
