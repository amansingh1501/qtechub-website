# Quantum Edu Research Hub

Professional academic publication services website built with React, TypeScript, and Vite.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router DOM
- React Helmet Async (SEO)
- Lucide React (Icons)

## Getting Started

### Prerequisites

- Node.js 22+ (see `.nvmrc`)
- npm

### Installation

```bash
npm install --legacy-peer-deps
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment to GitHub Pages

### Option 1: Manual Deployment

```bash
npm run deploy
```

### Option 2: Automatic Deployment (GitHub Actions)

Push to the `main` branch. The GitHub Actions workflow will automatically build and deploy to GitHub Pages.

## Custom Domain Setup

1. Go to your GitHub repository Settings > Pages
2. Under "Custom domain", enter your domain (e.g., `qtechub.in`)
3. Enable "Enforce HTTPS"
4. Configure your DNS provider:
   - Add a CNAME record pointing to `<username>.github.io`
   - Or add A records pointing to GitHub's IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153

## Project Structure

```
src/
├── components/     # Reusable components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── SEO.tsx
│   └── ScrollToTop.tsx
├── pages/          # Page components
│   ├── Home.tsx
│   ├── Services.tsx
│   ├── About.tsx
│   └── Contact.tsx
├── styles/         # Global styles
│   └── global.css
├── App.tsx         # Main app with routing
└── main.tsx        # Entry point
```

## SEO Features

- React Helmet for dynamic meta tags
- Open Graph and Twitter Card meta tags
- Structured data (JSON-LD)
- Sitemap.xml
- Robots.txt
- Semantic HTML

## License

MIT
