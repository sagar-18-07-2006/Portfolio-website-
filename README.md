# Sagar Maheshwari — Developer Portfolio

Editorial React + TypeScript + Vite + Tailwind CSS developer portfolio built around a central 2024–present chronology, open-source contribution candidates, project architecture case studies, skills, and competitive programming snapshots.

## 1. Install dependencies

```bash
npm install
```

## 2. Run the development server

```bash
npm run dev
```

## 3. Build for production

```bash
npm run build
```

To preview the production bundle locally:

```bash
npm run preview
```

## 4. Deploy

- **Vercel / Netlify:** Connect the repository (or upload `dist/`), set build command to `npm run build`, and output directory to `dist`.
- **GitHub Pages:** Build with `npm run build` and publish `dist/` via GitHub Actions.

## Before publishing — checklist

- Replace `linkedinUrl` in `src/data/portfolioData.ts` with your verified LinkedIn profile URL.
- Confirm your preferred public contact email in `src/data/portfolioData.ts`.
- Verify exact PR numbers and merge states for the open-source contribution cards in `src/data/portfolioData.ts`.
- Confirm optional/editable skills (`TypeScript`, `Docker`) and direct repository links for `MathClub Backend`, `Bengaluru Flood Mapping`, `KickBegin`, and `LDCT Reconstruction`.
