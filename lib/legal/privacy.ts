// Huewy Privacy Policy, launch draft v0.3 (Drive > Huewy OS > Legal, 10 Dec 2026), as published.
// Not reviewed by a lawyer (D58). Changes from the Drive draft, made for publishing:
// - Section 5 names service providers by what they do, not by name: clients never see the names
//   of the services behind Huewy (CLAUDE.md, Marcus 9 Nov). Stripe stays named in section 3 because
//   card details are entered on its page.
// - Internal notes in [square brackets] and the "Launch defaults" and "Changes" sections are left out.
// - Fixed to match the app: no reviewer photos are stored; review requests are sent from the
//   owner's own phone, not by Huewy; Google sign-in also gives a profile picture; filing records
//   kept after deletion include the owner's email, the reported reviews and case messages (D52).
// - The ABN clause shows only once there is an ABN (D38: none until the first paying customer).
// - Section 11 says what the app and site actually use (sign-in cookies; cookieless visit counts on
//   huewy.com) in place of "[list tools once confirmed]".
// Identical copies: huewy-app src/lib/legal/ and huewy-site lib/legal/. Change both together.
import type { LegalDoc } from "./text";

export const PRIVACY: LegalDoc = {
  title: "Privacy policy",
  updatedKey: "privacyUpdated",
  intro: [],
  sections: [
    {
      h: "1. Who we are",
      blocks: [
        'Huewy ("Huewy", "we", "us") is run by {{ownerName}}, a sole trader based in Melbourne, Victoria{{abn?}}, trading as Huewy. Huewy monitors and grades online reviews for businesses, drafts review replies, helps businesses ask their customers for reviews, and prepares and files reports about reviews that appear to break a platform\'s policies or the law.',
        "Contact for privacy questions or complaints: [hello@huewy.com](mailto:hello@huewy.com).",
        "This policy explains how we collect, use, hold and disclose personal information. We handle personal information in line with the Australian Privacy Principles in the Privacy Act 1988 (Cth), and do so whether or not the Act applies to us.",
      ],
    },
    {
      h: "2. Whose information we handle",
      blocks: [
        {
          ul: [
            "**Customers and their staff:** people who sign up, use Huewy, or ask us to report a review.",
            "**Reviewers:** people who have posted public reviews about our customers' businesses. We handle the public review text, rating, date, and the public name shown with the review.",
            "**Our customers' own customers:** people a business adds to Huewy so it can ask them for a review (name, phone number or email, and whether a request was sent). The business is responsible for telling its customers it uses Huewy to ask for reviews. Huewy writes every request so it names the business and says how to opt out.",
            "**Website visitors** and people who join our waitlist.",
          ],
        },
      ],
    },
    {
      h: "3. What we collect",
      blocks: [
        {
          ul: [
            "**Account details:** name, email address, business name, the Google listing you choose, and, if you give it, the first name you sign replies with. Source: you, or Google if you sign in with Google (we receive your name, email address and profile picture only).",
            "**Business listing and review data:** your listing's public details, rating and reviews. Source: public review pages, collected through our review-data provider. We do not need access to your Google Business Profile account to do this.",
            "**Reviewer information:** public reviewer name, review text, rating and date. Source: public review pages.",
            "**Report and case records:** the reviews you ask us to report, the facts you confirm, your authorisation, the grounds, text and route of each filing, its reference, dates, what the platform told us, and the outcome. Source: you, the platform, our own work.",
            "**Ownership evidence:** how we checked that you run the business (a screenshot or screen-share, an email from the business's domain, or a note of a call to the listed number), who checked it and when. Source: you, our own work.",
            "**Your customers' details:** names, phone numbers or emails you add for review requests, the request text, and request events (sent, opened link). Source: you.",
            "**Payment details:** card details are collected and stored by Stripe. We receive the card brand, last four digits and payment status, not the full card number. Source: Stripe. Payments are not switched on yet.",
            "**Communications:** emails, support requests, and your alert settings. Source: you.",
            "**Usage data:** pages visited, device and browser type, IP address, cookies. Source: your device.",
          ],
        },
        "We do not ask for your Google password and never will.",
        "We do not intentionally collect sensitive information (such as health information). If a review or the evidence you give us contains sensitive information, we handle it only to provide the service.",
      ],
    },
    {
      h: "4. Why we use it",
      blocks: [
        {
          ul: [
            "To provide the service: checking your listing for new reviews, grading reviews against platform policies, sending alerts and summaries, drafting replies and review requests, and preparing and filing reports you have asked for.",
            "To check that you run the business before we file anything.",
            "To keep a record of every filing, so we can show what was filed, on what ground and with whose authority.",
            "To take payment and prevent fraud, once payments are on.",
            "To communicate with you about the service, and, with your consent, to send updates and marketing (you can unsubscribe at any time).",
            "To test and improve our review grading, using the public reviews of the businesses we monitor. You can ask us not to use your business's reviews for this by emailing [hello@huewy.com](mailto:hello@huewy.com).",
            "To meet legal obligations and resolve disputes.",
          ],
        },
        "We use AI models to grade reviews and draft text. A Huewy person decides on and files every report; nothing is filed automatically.",
      ],
    },
    {
      h: "5. Who we share it with",
      blocks: [
        {
          ul: [
            "**Review platforms** (for example Google): the report and supporting information for each filing you ask for.",
            "**Service providers who act on our instructions:** our database and sign-in provider (hosted in Sydney), website and app hosting, email delivery for alerts and sign-in, our review-data provider, AI providers for grading and drafting, payments (Stripe), workflow automation, and waitlist email.",
            "**Professional advisers, regulators or courts** where required by law.",
            "**A buyer or successor** if Huewy's business is sold or moved into a company.",
          ],
        },
        "We do not sell personal information.",
      ],
    },
    {
      h: "6. Overseas disclosure",
      blocks: [
        "Our database is hosted in Australia (Sydney). Some service providers process information outside Australia, including in the United States. We take reasonable steps to make sure they handle it consistently with the Australian Privacy Principles.",
      ],
    },
    {
      h: "7. Google sign-in",
      blocks: [
        "If you sign in with Google, we receive only your name, email address and profile picture, and use them only to create and secure your account. We do not access your Google Business Profile account.",
      ],
    },
    {
      h: "8. Security",
      blocks: [
        "Customer data is stored in a database that is not publicly accessible, with access limited to Huewy personnel who need it. Every filing and every staff action on a business is logged. If a data breach is likely to cause serious harm to anyone, we will notify the people affected and the Office of the Australian Information Commissioner, as the notifiable data breaches scheme requires, whether or not that scheme applies to us.",
      ],
    },
    {
      h: "9. How long we keep it",
      blocks: [
        "While your account is open, we keep what we need to provide the service.",
        "If you delete your account and we have filed reports for your business, we keep only the records we need to stand behind those reports: your authorisation, the ownership evidence, the facts statements you confirmed, the reviews you reported, the filings, the messages and updates about each case, and their audit log, including your name and email address. Only Huewy staff can see them, and we keep them for 7 years. Everything else is deleted straight away: your login, your customers' names and phone numbers, drafts, cached reviews and settings.",
        "If we have filed no reports for your business, we delete everything when you delete your account.",
        "Reviewer information that is not part of a filing record is deleted within 90 days of no longer being needed for monitoring.",
      ],
    },
    {
      h: "10. Access, correction and complaints",
      blocks: [
        "You can ask to access or correct personal information we hold about you by emailing [hello@huewy.com](mailto:hello@huewy.com). We will respond within 30 days.",
        "Reviewers, and customers a business has added to Huewy, can also contact [hello@huewy.com](mailto:hello@huewy.com) to ask what we hold about them or to raise a concern.",
        "If you have a complaint, email us first. If you are not satisfied with our response, you can complain to the Office of the Australian Information Commissioner ([oaic.gov.au](https://www.oaic.gov.au)).",
      ],
    },
    {
      h: "11. Cookies and analytics",
      blocks: [
        "Our app uses cookies only for sign-in and security. You can block cookies in your browser, but sign-in may not work. Our website counts page visits with an analytics tool that does not set cookies.",
      ],
    },
    {
      h: "12. Changes",
      blocks: ["We may update this policy. We will post the new version with its date and tell customers by email about material changes."],
    },
  ],
};
