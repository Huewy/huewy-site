// Huewy Protection terms, version 1 (Drive > Huewy OS > Legal, 10 Dec 2026; D47, D60), as published.
// Not reviewed by a lawyer (D58). For publishing, the "Notes for Marcus" section is left out and
// section 10 links the published privacy policy. Fixed to match the app: requests are sent from the
// owner's phone (s9); records kept after deletion (s10, D52). ABN clause only once there is one (D38).
// Sections 4-5 (11 Dec 2026, Marcus's change note on D60/D47): the owner's request (the swipe, or
// Request report, with the facts statement) is the per-request authority; no separate step after it.
// Version 1 is in terms_versions (migration 20261211150000_request_authority.sql) with this text
// as its body, as written here (facts left as {{tokens}}); tests/request-authority.test.ts keeps them identical.
// Identical copies: huewy-app src/lib/legal/ and huewy-site lib/legal/. Change both together.
import type { LegalDoc } from "./text";

export const TERMS_VERSION = 1;

export const TERMS: LegalDoc = {
  title: `Protection terms (version ${TERMS_VERSION})`,
  updatedKey: "termsUpdated",
  intro: [
    'These terms apply when you choose the Protection plan. By ticking "I agree" you accept them for the business you connected. Please read section 5 carefully: it gives Huewy permission to act for your business.',
  ],
  sections: [
    {
      h: "1. Who we are",
      blocks: [
        'Huewy is run by {{ownerName}}, a sole trader based in Melbourne, Victoria{{abn?}}, trading as Huewy. In these terms, "we" means Huewy and "you" means the business you connected and the person accepting for it.',
      ],
    },
    {
      h: "2. What Protection includes",
      blocks: [
        {
          ul: [
            "We check your Google listing for new reviews about every 6 hours.",
            "We grade new 1 to 3 star reviews as Strong, Possible or Weak against Google's review policies, with the policy we think a review may break.",
            "You can ask us to report reviews to Google. There is no limit on how many you ask about. If we ever introduce a limit, we'll tell you in the app before it applies to you, and you can end Protection before then without penalty.",
            "Reply drafts for reviews, and tools to ask customers for reviews.",
          ],
        },
      ],
    },
    {
      h: "3. What we don't promise",
      blocks: [
        {
          ul: [
            "**Removal is never guaranteed. Google makes the final call.** Google decides whether a review breaks its policies or the law, and it may decide differently from us.",
            "We don't promise how long Google will take, that a review will stay down, or any change to your rating.",
            "Our grades are estimates based on our experience and Google's published policies. They are not legal advice.",
          ],
        },
      ],
    },
    {
      h: "4. How reports work",
      blocks: [
        {
          ol: [
            "You ask us to report a review in the app: you swipe it (or tap Request report), confirm the facts you give us and press Request report. That request is your authorisation under section 5 for that review, including Google's legal removal form. We won't ask you for a separate confirmation before we file.",
            "You can cancel the request within 24 hours. We won't file anything before that window ends.",
            "We check the review and your business's ownership (section 7). We may decline a request if we don't think the review plausibly breaks Google's policies or the law. We won't report a review just because it is negative.",
            "We choose the route we think is best for that review, for example a policy report, Google's legal removal form, Google's extortion report, or steps you take yourself with our guidance. Filing Google's legal removal form for you is not legal advice, and we don't give legal advice.",
            "If we use Google's legal removal form, Google may publish our explanation (not your personal details) on the Lumen database.",
            "We keep you updated in the app, including what Google tells us.",
          ],
        },
      ],
    },
    {
      h: "5. Your permission for us to act for your business",
      blocks: [
        "You confirm that you own the business or are authorised to act for it. You authorise Huewy, for reviews you ask us to report:",
        {
          ul: [
            "to submit policy reports, appeals and other requests through Google's reporting channels about reviews on your business's listing;",
            "to submit Google's legal removal form in your business's name for a review you ask us to report, on the basis of the facts you give us and that your business is the party affected by the review;",
            "to include in those submissions the facts, documents and evidence you give us;",
            "to communicate with Google about those submissions.",
          ],
        },
        "Each request you make in the app is your authorisation for that review. We keep a record of it: who made it and when, the review, the policy ground, the facts you confirmed and the version of these terms you had accepted.",
        "This permission continues while you are on Protection. Cancelling a request, or ending Protection, withdraws it for anything not yet filed. Submissions already made can't always be withdrawn.",
      ],
    },
    {
      h: "6. The facts you give us",
      blocks: [
        {
          ul: [
            "Everything you tell us about a review or a reviewer must be true, complete and not misleading. Submissions to Google are made on the basis that the facts are true.",
            "You are responsible for the statements you confirm in the app. We rely on them and don't independently verify every fact.",
            "If we believe information is false or misleading, we may stop working on a request or end your Protection.",
          ],
        },
      ],
    },
    {
      h: "7. Checking you run the business",
      blocks: [
        "Before we file anything, we check that you run the business, once per business. We accept one of: a screenshot or screen-share showing you signed in to the business's Google Business Profile; an email from an address on the business's own website domain; or a call to the phone number on the Google listing. We don't need your Google password or access to your profile, and we will never ask for your password.",
      ],
    },
    {
      h: "8. What we won't do",
      blocks: [
        "We only use Google's official reporting channels. We don't post fake reviews, pay or pressure reviewers, offer incentives for reviews or for removing them, or report reviews for businesses you don't run. Please don't ask us to.",
      ],
    },
    {
      h: "9. Asking customers for reviews",
      blocks: [
        {
          ul: [
            "You are responsible for having each customer's consent before you text or email them, and for following the Spam Act 2003. Huewy writes each request so it names your business and says how to opt out. Once you record that someone opted out, Huewy won't let you ask them again.",
            "Ask every customer the same way. Don't offer anything in return for a review and don't only ask happy customers, as Google's policies don't allow this.",
          ],
        },
      ],
    },
    {
      h: "10. Your data",
      blocks: [
        "We store your listing details, the reviews we fetch, your requests, case records, and the evidence you upload. We use them to provide Protection, and we don't sell them. See our [privacy policy](/privacy). If you delete your account and we have filed reports for your business, we keep only the records we need to stand behind those reports (your authorisation, ownership evidence, the facts you confirmed, the reviews you reported, the filings, the messages and updates about each case, and their log, including your name and email address), visible only to Huewy staff, for 7 years. Everything else is deleted straight away. If we filed no reports, we delete everything.",
      ],
    },
    {
      h: "11. Price and ending Protection",
      blocks: [
        {
          ul: [
            "Protection is {{protectionPrice}}, billed monthly. The price includes any GST that applies.",
            "There is no minimum term. You can end Protection at any time from Settings. It ends at the end of the billing month.",
          ],
        },
      ],
    },
    {
      h: "12. Our liability",
      blocks: [
        "Nothing in these terms excludes rights you have under the Australian Consumer Law that can't be excluded. To the extent the law allows, we are not liable for any decision Google makes, or for indirect loss, and our total liability to you is limited to the fees you paid us in the 12 months before the claim. This limit doesn't apply to loss caused by our fraud or wilful misconduct, or to our obligations under privacy law.",
      ],
    },
    {
      h: "13. Changes",
      blocks: [
        "We may update these terms. Each version has a number. We'll tell you in the app before a new version applies to you, and we record which version you accepted and when. If you don't agree to a new version, you can end Protection before it applies to you, without penalty.",
      ],
    },
    {
      h: "14. Law",
      blocks: ["These terms are governed by the laws of Victoria, Australia."],
    },
  ],
};
