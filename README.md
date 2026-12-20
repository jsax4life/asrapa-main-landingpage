# ASRAPA landing page

Marketing site for [ASRAPA](https://asrapa.com) — Chad-focused music streaming. Built with TanStack Start, React, TypeScript, and Tailwind CSS.

## Development

Requires Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone https://github.com/Asrapa/asrapa-landing.git
cd asrapa-landing
npm i
npm run dev
```

The dev server runs at [http://localhost:8080](http://localhost:8080).

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Start Vite dev server    |
| `npm run build`| Production build (Nitro) |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint                   |

## Deploy

Production builds target Cloudflare Workers via Nitro (`cloudflare-module` preset). See `npm run build` output for deploy hints.