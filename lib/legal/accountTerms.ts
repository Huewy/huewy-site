// Huewy terms of use for every account (the Free plan included), version 1 (Drive > Huewy OS > Ops,
// "Huewy terms for all accounts (Free plan) – draft version 1", 11 Dec 2026), approved as drafted by
// Marcus (card huewy-free-plan-terms, D29). Not reviewed by a lawyer (D58). For publishing, the
// "Notes for Marcus" section is left out, the [bracketed] facts are {{tokens}} filled from entity.ts,
// and section 7 links the published privacy policy. Section 1 leaves out "trading as Huewy": the
// draft ties it to the ABN, and trading under the name needs a registered business name (D38).
// Everyone accepts these at sign-up (the "I agree" tick on the plan step); Protection terms are
// layered on top (section 10) and accepted separately at the owner's first report request.
// Version 1 is in terms_versions as 'all-v1', plan 'free' (migration
// 20261212090000_account_terms.sql), with sourceText(ACCOUNT_TERMS) as its body; tests/account-terms.test.ts
// keeps them identical. Any change to this text needs a new version row, never an edit of all-v1.
// Identical copies: huewy-app src/lib/legal/ and huewy-site lib/legal/. Change both together.
import type { LegalDoc } from "./text";

export const ACCOUNT_TERMS_VERSION = 1;
/** The terms_versions key for this version (Protection terms use v1, v2, …). */
export const ACCOUNT_TERMS_DB_VERSION = `all-v${ACCOUNT_TERMS_VERSION}`;

export const ACCOUNT_TERMS: LegalDoc = {
  title: `Huewy terms of use (version ${ACCOUNT_TERMS_VERSION})`,
  updatedKey: "termsUpdated",
  intro: [
    'These terms apply to everyone who creates a Huewy account, including on the free plan. By creating an account and ticking "I agree" you accept them for yourself and for the business you connect. If you later choose Protection, the Protection terms also apply (see section 10).',
  ],
  sections: [
    {
      h: "1. Who we are",
      blocks: [
        'Huewy is run by {{ownerName}}, a sole trader based in Melbourne, Victoria{{abn?}}. In these terms, "we" means Huewy and "you" means the person who creates the account and the business they connect. Contact: hello@huewy.com.',
      ],
    },
    {
      h: "2. Your account",
      blocks: [
        {
          ul: [
            "You must be at least 18 and the owner of the business you connect, or authorised to act for it.",
            "You sign in with an email link or with Google. Keep access to your email and Google account secure; anything done through your account is treated as done by you.",
            "Give us accurate details, and keep them up to date.",
          ],
        },
      ],
    },
    {
      h: "3. What the free plan includes",
      blocks: [
        {
          ul: [
            "One business location, on Google only.",
            "A check of your Google listing for new reviews about once a week.",
            "A grade for each new review (Strong, Possible or Weak) against Google's review policies, with the policy we think a review may break.",
            "A weekly summary email. You can turn it off in Settings.",
            "Tools to ask your customers for reviews: a QR code, a review page, and texts you send from your own phone, plus a list of the customers you add.",
          ],
        },
        "The free plan does not include asking us to report reviews, instant alerts or reply drafts. Those are part of Protection.",
        "We may change what the free plan includes. If a change takes something away from you, we'll tell you in the app or by email at least 30 days before it applies, and you can delete your account at any time.",
      ],
    },
    {
      h: "4. Grades are estimates",
      blocks: [
        "Our grades are estimates based on our experience and Google's published policies. They are not legal advice, and they don't mean Google will remove a review. Google makes the final call on every review.",
      ],
    },
    {
      h: "5. Asking customers for reviews",
      blocks: [
        {
          ul: [
            'On the free plan, review-request texts go from your own phone, so you are the sender. You are responsible for having each customer\'s consent and for following the Spam Act 2003, including naming your business in each text and giving them a way to opt out. The suggested text includes "Reply STOP to opt out"; keep it, and stop messaging anyone who opts out.',
            "Ask every customer the same way. Don't offer anything in return for a review and don't only ask happy customers, as Google's policies don't allow this.",
            "If you are a registered health practitioner, AHPRA's advertising rules limit how you can use reviews and testimonials; check them before asking patients for reviews.",
            "Only add customers you have a genuine relationship with, and tell them your business uses Huewy to ask for reviews.",
          ],
        },
      ],
    },
    {
      h: "6. Fair use",
      blocks: [
        "Don't use Huewy for a business you don't run, to post or arrange fake reviews, to harass reviewers, or in any way that breaks the law or Google's policies. Don't try to copy, scrape, overload or get around the security of the app. We may suspend or close an account that does any of these things. Where we can, we'll tell you why first.",
      ],
    },
    {
      h: "7. Your data",
      blocks: [
        "We store your account details, your listing details, the reviews we fetch and their grades, and the customers you add. We use them to provide Huewy and we don't sell them. Our [privacy policy](/privacy) explains what we collect, who we share it with and how long we keep it.",
      ],
    },
    {
      h: "8. Ending your account",
      blocks: [
        "You can delete your account at any time from Settings. If we have filed no reports for your business, we delete everything, including the customers you added. If we filed reports while you were on Protection, we keep only the filing records our privacy policy describes.",
        "We may close a free account that has been inactive for 12 months, after emailing you at least 30 days before.",
      ],
    },
    {
      h: "9. Our liability",
      blocks: [
        "The free plan costs nothing. Nothing in these terms excludes rights you have under the Australian Consumer Law that can't be excluded. To the extent the law allows, we provide the free plan as it is, we are not liable for any decision Google makes or for indirect loss, and our total liability to you for the free plan is limited to A$100. This limit doesn't apply to loss caused by our fraud or wilful misconduct, or to our obligations under privacy law.",
      ],
    },
    {
      h: "10. Moving to Protection",
      blocks: [
        "If you choose Protection, you accept the [Protection terms](/terms#protection) as well. They add the rules for reports, your permission for us to act for your business, and price. If the two sets of terms differ on a Protection feature, the Protection terms apply. While you are on Protection, its liability section replaces section 9.",
      ],
    },
    {
      h: "11. Changes",
      blocks: [
        "We may update these terms. Each version has a number. We'll tell you in the app or by email at least 30 days before a new version applies to you, and we record which version you accepted and when. If you don't agree to a new version, you can delete your account before it applies.",
      ],
    },
    {
      h: "12. Law",
      blocks: ["These terms are governed by the laws of Victoria, Australia."],
    },
  ],
};
