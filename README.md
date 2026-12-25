# nepali-invoice-generator

Free invoice generator for small businesses in Nepal. No signup, no upload — everything runs in the browser and the draft is saved only in your own localStorage.

**Features**
- NPR amounts in Nepali lakh grouping: `Rs. 12,34,567.00`
- Total amount automatically in Nepali words: एक लाख तेइस हजार चार सय छपन्न रुपैयाँ मात्र
- Optional discount % and 13% VAT (Nepal standard rate)
- Add/remove items, print or save as PDF (clean print layout)
- Draft auto-saves in the browser

## Run locally

```bash
npx serve .
# or any static server — ES modules need http(s), not file://
```

Then open the local URL. Click **Load sample** to see it working.

## Test

```bash
npm test
```

Invoice math lives in `src/invoice.js` (pure, tested). Nepali number words come from [nepali-number-words](https://github.com/thesumanyadav/nepali-number-words), vendored in `src/nepali-number-words.js`.

## Contributing

Issues and PRs welcome — especially Nepali language labels, BS (Bikram Sambat) date support, and print-layout improvements. Please run `npm test` before submitting.

## License

MIT © Suman Yadav (Suman Yadav Dev) — https://sumankumaryadav.com.np
