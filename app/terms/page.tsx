import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";
import { ACCOUNT_TERMS } from "@/lib/legal/accountTerms";
import { LEGAL } from "@/lib/legal/entity";
import { TERMS } from "@/lib/legal/terms";
import { isDraft } from "@/lib/legal/text";

export const metadata: Metadata = {
  title: "Terms — Huewy",
  robots: { index: !isDraft(ACCOUNT_TERMS, LEGAL) && !isDraft(TERMS, LEGAL) },
};

// Every account accepts the terms of use at sign-up; Protection terms are layered on top
// (terms of use section 10) and linked as /terms#protection. Same page as the app's /terms.
export default function TermsPage() {
  return (
    <LegalPage
      title="Huewy terms"
      parts={[
        { doc: ACCOUNT_TERMS, id: "terms-of-use" },
        { doc: TERMS, id: "protection" },
      ]}
      other={{ href: "/privacy", label: "Privacy policy" }}
    />
  );
}
