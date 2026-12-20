# My CV React app

Source for [mymilenko.com](https://mymilenko.com). React 18 + Vite, served by nginx.

## Scripts

| Command | What it does |
| :--- | :--- |
| `npm start` / `npm run dev` | Dev server on http://localhost:3000 |
| `npm run build` | Production build into `build/` (adds the CSP meta tag) |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run tests with Vitest (writes `junit.xml`) |

## Deploy

- `Dockerfile` builds on Node 22 and serves `build/` with nginx on port 8080.
- `.github/workflows/docker.yml` builds and pushes the image on push to `master`.
- `helm/cv` deploys the image to Kubernetes.
