# R24 Interactive ML Learning Portal (React + Vite)

Complete React frontend ready to deploy on Vercel.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Option 1: Vercel Dashboard (GitHub)
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. If you pushed the parent folder (`Web`), set **Root Directory** to `frontend`.
4. Vercel automatically detects `vercel.json` (Framework: `vite`, Build Command: `npm run build`, Output Directory: `dist`).
5. Click **Deploy**.

### Option 2: Vercel CLI
```bash
cd frontend
npx vercel
```

For production deployment:
```bash
npx vercel --prod
```
