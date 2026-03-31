# Scrollytelling Portfolio

Next.js 14 + TypeScript + Tailwind + Framer Motion portfolio with canvas-based scroll-scrub image sequence animation.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Notes

- Sequence images are served from `public/sequence`.
- The canvas loader supports common naming variants (`00`/`000`, `.png`/`.webp`) and preloads frames before interaction.