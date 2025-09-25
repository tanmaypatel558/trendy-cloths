## Trendy Cloths (Men)

A simple React + Vite storefront for men's clothing with WhatsApp checkout and a local dashboard.

### Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Features
- Responsive product grid of men's items
- Variant modal for color, size, and quantity
- WhatsApp checkout pre-filled to `+919023339696` including product image URL
- Dashboard page that lists saved orders from localStorage

### Notes
- Replace images with your own by editing `src/data/products.js`.
- Update the phone number in `src/pages/Home.jsx` if needed.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
