import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";
import { LEGAL } from "@/lib/legal/entity";
import { TERMS } from "@/lib/legal/terms";
import { isDraft } from "@/lib/legal/text";

export const metadata: Metadata = {
  title: "Protection terms — Huewy",
  robots: { index: !isDraft(TERMS, LEGAL) },
};

export default function TermsPage() {
  return <LegalPage doc={TERMS} other={{ href: "/privacy", label: "Privacy policy" }} />;
}
