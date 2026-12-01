# Mandala — Vercel Demo

An interactive, read-only showcase of the [Mandala](https://github.com/jasstej/mandala)
self-hosted control plane. This demo is built with Next.js 15 + Tailwind and is
designed to be pushed straight to Vercel.

## What it shows

| Section | What you see |
|---|---|
| **Overview** | Hero, five pillars, stats, and a guided CTA. |
| **Architecture** | Three planes (control / connectivity / device), a port-and-protocol diagram, and trust boundaries. |
| **Connection Flow** | Six-step animated walkthrough: enroll → authenticate → map → ICE → WireGuard → operate, with an interactive topology SVG and protocol detail. |
| **Systems** | Status cards for all six services (control server, relay, signal, PostgreSQL, Redis, control JSON), a fleet device table and summary stats. |
| **Dashboard** | Simulated remote terminal (try `whoami`, `mandala peers`), remote screen, and a hash-chained audit event timeline. |
| **Capabilities** | Honest DONE / PARTIAL / PLANNED labels verified against the Mandala codebase. |

## Honesty

This is a **static showcase**. No real commands are executed, no credentials are
accepted, and no host is contacted. Data shown is illustrative — a real
deployment reads these values from `/health`, the topology API and the audit log.

## Deploy to Vercel

```bash
cd mandala-vercel-demo
npm install
npm run build          # verify locally
```

Then either:

- **Vercel CLI**: `vercel --prod` from this directory, or
- **GitHub integration**: import `jasstej/mandala-vercel-demo` in Vercel and
  deploy with the default Next.js preset (no environment variables required).

`vercel.json` sets the framework to `nextjs` and `NODE_ENV=production`.

## Local development

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Structure

```
src/app/
  layout.tsx          Root layout + metadata
  page.tsx            Single-page interactive demo (all sections)
  globals.css         Theme, Tailwind layers, animations
  api/login/          Read-only auth model explainer
  api/terminal/       Read-only terminal model explainer
```
