# AGENTS.md — JalSathi Web (`jalsathi-web`)

## Stack & Ports
- Frontend: Next.js App Router, TypeScript, Tailwind CSS, React Hook Form, `class-validator`
- Dev server: `http://localhost:3011` (`npm run dev`)
- Backend API: NestJS at `http://localhost:3000/api/v1` (configured via `NEXT_PUBLIC_API_URL` in `.env.local`)

## Auth & Shared UI
- Routes: `/login`, `/register`, `/forget-password`
- Shared layout: `components/auth/PortalShell.tsx`
- Reusable inputs: `components/form-field.tsx` (keep `aria-invalid`, `aria-describedby`, and `rightSlot` intact)

## Checks Before Finishing
- Run `npx tsc --noEmit` and `npm run lint`
- Do not leave merge conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) in any file
