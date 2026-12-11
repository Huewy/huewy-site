import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";
import { LEGAL } from "@/lib/legal/entity";
import { PRIVACY } from "@/lib/legal/privacy";
import { isDraft } from "@/lib/legal/text";

export const metadata: Metadata = {
  title: "Privacy policy — Huewy",
  robots: { index: !isDraft(PRIVACY, LEGAL) },
};

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY} other={{ href: "/terms", label: "Protection terms" }} />;
}
