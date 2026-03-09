# Chandrabhan Kushwaha | Developer Portfolio

This is a modern, responsive, and highly interactive developer portfolio tailored for Chandrabhan Kushwaha.

## Features

- **Modern Glassmorphism UI:** Translucent frosted windows, soft borders, and neon highlights.
- **Interactive Animations:** Driven by [Framer Motion](https://www.framer.com/motion/) with scroll-based triggers and hover effects.
- **Interactive Particle Background:** Neural network style WebGL/Canvas effect that dynamically reacts.
- **Customizable Data:** All text, lists, and images are separated clearly into `src/portfolioData.js`.
- **Fully Responsive:** Beautifully optimized across desktops, tablets, and smartphones.

## Tech Stack

- **React 19**
- **Vite 7** (Lightning fast dev server and optimized production builds)
- **Tailwind CSS v4** (Utility-first styling framework, natively integrated)
- **Framer Motion** (Production-ready animation)
- **React Icons** (Feather icons)

## Getting Started Locally

Install dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```

The server will typically start at `http://localhost:5173/`.

## Deployment

This app is production-ready right out of the box and is optimized to be hosted on Vercel, Netlify, or any static hosting service.

1. Build the localized static files:
   ```bash
   npm run build
   ```
2. The bundled assets will be generated in the `dist` folder.
3. Deploy the contents of the `dist` folder.

If deploying on **Vercel** or **Netlify**:
- Frameork Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`
