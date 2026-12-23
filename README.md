# RV NutriFoods — React + Vite

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code / Antigravity.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed in the terminal.

## Production build

```bash
npm run build
npm run preview
```

The page is built from React components in `src/components`. Product details are in `src/data.js`.

## Before publishing
- Replace sample product names, prices, ingredients, nutrition values, and policy text with verified business information.
- Set `WA_NUMBER` in `src/data.js` to the official WhatsApp number.
- Current cart/account/address/email flows are browser-side demo flows, not a real backend or payment integration.
