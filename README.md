# AI Medical Prescription Verification (React + Vite + TS)

This is a production-ready MVP front-end that demonstrates:
- Prescription text input
- Drug extraction (NLP simulator)
- Interaction detection
- Age-based dosage hints
- Alternative suggestions
- Safety score

## Quick Start
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to Netlify
- Create a new site from this folder
- Use `npm run build` as the build command
- Publish directory: `dist`

## Notes
- The NLP here is a simple simulator for hackathon/demo purposes.
- For production, wire this UI to your FastAPI backend and real medical datasets (DrugBank/RxNorm).
- Not for clinical use.
