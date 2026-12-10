# Brio — personalized business workspace

A React + Vite frontend prototype that pairs a small-business dashboard with a personalized animated loading experience. It runs entirely in the browser and uses seeded demonstration data; no API keys or backend are required.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` creates the production bundle, and `npm run lint` checks the source.

## Try the demo

- **Overview:** review calculated revenue, profit, margin, pending payments, market signals and personalized cards.
- **Your interests:** change the business category, add/remove interests, choose optional religious traditions, prioritize topics and adjust category frequency. Preferences save to `localStorage` under `userPreferences`.
- **Market insights:** switch business categories to compare simulated product recommendations and sample industry summaries.
- **Analytics:** change the reporting period to recalculate metrics from completed sample transactions and expenses.
- Use **Preview loading experience** to see the animated mascot and rotating, preference-aware cards. The overlay can be closed or its story can be skipped.
- **Forms:** open Forms in the sidebar to create, customize, publish, preview and collect responses. Forms and responses are persisted locally.
- **Invoices:** browse eight editable design templates, customize invoice content and layout, save/reopen designs, preview, and print or save a PDF.

## Custom forms

- Form definitions are stored in `demoForms`.
- Submitted responses are stored in `demoFormResponses`.
- Supported questions include short answer, paragraph, multiple choice, checkboxes, dropdown, date, time, number, email, phone and linear rating.
- The editor includes theme settings, respondent settings, standard and step-by-step layouts, live respondent preview, publishing controls, response analytics and CSV export. Forms pages use larger, centralized typography for improved readability.
- Publishing creates a same-origin `/forms/f/:publicFormId` route and opens a sharing dialog with copy/open actions. The respondent view contains no owner dashboard or editing controls.
- Form submissions are stored separately with a response ID, form ID, timestamp, respondent details (when collected) and question answers. The owner dashboard listens for updates in the same tab and across browser tabs.
- The local demo link works only in the same browser profile/device because both form definitions and responses are stored in localStorage. Links do not share data across devices or users; production sharing requires a backend integration.

## Invoice designer

- Saved invoice designs are stored in `brioInvoiceDesigns`; the in-progress design is autosaved to `brioInvoiceDraft`.
- Invoice content (seller, customer, items, dates, tax and discount) is stored separately from design settings (template, colors, typography, page layout, sections and columns). Switching templates keeps invoice content intact.
- The editor supports section reordering, optional sections, custom text fields, logo upload, item/column editing and live tax/discount totals.
- **Download PDF** opens the browser print dialog. Choose **Save as PDF** there; print styles include only the invoice document, not Brio’s editor controls.
- Designs stay in this browser’s localStorage. There is no backend or cross-device design sync.

## Data and limitations

All transaction, demand, sports, industry and knowledge content is demonstration data. Financial metrics are calculated from the local sample transaction and expense records; pending orders are excluded from revenue. Demand scores are illustrative and are not claims of actual sales or current demand. Industry cards are clearly labeled demo summaries and link to public publisher pages, not to the underlying sample wording. Sports cards do not claim live fixtures or scores.

Religious cards are optional paraphrased reflections with references to source texts. The prototype does not infer a user's religion and shows no tradition until the user selects it.

No external provider is connected. A production integration would need approved/licensed provider APIs and, where confidential credentials are required, a backend proxy; browser-exposed Vite variables are not secrets. Before release, replace seeded content with verified records, add provider error/loading/caching behavior, and review content licensing, privacy, accessibility and financial calculations with domain stakeholders.
