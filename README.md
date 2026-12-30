# JalSathi Web (`jalsathi-web`)

Frontend portal for JalSathi built with Next.js App Router, TypeScript, Tailwind CSS, React Hook Form, and `class-validator`.

## Prerequisites

- Backend (`jalsathi-backend`) running on `http://localhost:3000` with global prefix `api/v1` and CORS enabled for `http://localhost:3001`.
- `.env.local` configured with `NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1`.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3001` (auth routes: `/login`, `/register`, `/forget-password`).
