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

## Data and limitations

All transaction, demand, sports, industry and knowledge content is demonstration data. Financial metrics are calculated from the local sample transaction and expense records; pending orders are excluded from revenue. Demand scores are illustrative and are not claims of actual sales or current demand. Industry cards are clearly labeled demo summaries and link to public publisher pages, not to the underlying sample wording. Sports cards do not claim live fixtures or scores.

Religious cards are optional paraphrased reflections with references to source texts. The prototype does not infer a user's religion and shows no tradition until the user selects it.

No external provider is connected. A production integration would need approved/licensed provider APIs and, where confidential credentials are required, a backend proxy; browser-exposed Vite variables are not secrets. Before release, replace seeded content with verified records, add provider error/loading/caching behavior, and review content licensing, privacy, accessibility and financial calculations with domain stakeholders.
