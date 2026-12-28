# Paradise Nursery

A responsive houseplant shop created with React, Redux Toolkit, and React Router. Browse 18 houseplants across three collections, add plants to a cart, adjust quantities, remove items, and review the order total.

## Run locally

```bash
npm install
npm run dev
```

## Main files

- `src/App.jsx` — route shell and shared navigation
- `src/pages/Home.jsx` — Paradise Nursery landing page and Get Started action
- `src/pages/AboutUs.jsx` — company information
- `src/App.css` — responsive visual styles and landing-page background
- `src/features/cart/CartSlice.jsx` — Redux cart reducers and selectors
- `src/pages/ProductList.jsx` — categorized plant catalogue
- `src/pages/CartItem.jsx` — cart, quantity controls, totals, and checkout placeholder
- `src/data/products.js` — 18 sample plants across three categories

Plant thumbnails are original local SVG illustrations in `public/plants`.
