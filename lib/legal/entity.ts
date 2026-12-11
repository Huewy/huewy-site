// Facts the published privacy policy and Protection terms need, kept in one place so they're filled
// once. An empty value shows on the page as a marked placeholder ("To be added: …") and puts a
// draft notice at the top, so nothing half-filled passes as final. Marcus fills these (D17, D38:
// sole trader, no ABN until the first paying customer).
export const LEGAL = {
  /** Marcus's full legal name, as on the ABN. */
  ownerName: "",
  /** ABN, once registered (D38). Optional: the clause is left out while empty. */
  abn: "",
  /** Date the privacy policy is published, e.g. "12 December 2026". */
  privacyUpdated: "",
  /** Date Protection terms version 1 is published. */
  termsUpdated: "",
  /** Protection price, e.g. "A$49 per location per month". GST-inclusive. */
  protectionPrice: "",
};

export type LegalFacts = typeof LEGAL;

export const PLACEHOLDER_LABELS: Record<keyof LegalFacts, string> = {
  ownerName: "legal name",
  abn: "ABN",
  privacyUpdated: "date of publication",
  termsUpdated: "date of publication",
  protectionPrice: "price per location per month",
};
