# Codefolio

A home for everything you build.

Codefolio is an independent digital portfolio for projects, experiments and ideas. The public experience is built with Next.js and designed to grow into a full project publishing studio.

## Stack

- Next.js App Router
- React
- TypeScript
- Custom responsive CSS
- Vercel deployment

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Roadmap

- [x] Responsive public portfolio foundation
- [x] Editorial project gallery and visual identity
- [ ] Database-backed project collection
- [ ] Secure private admin authentication
- [ ] Create, edit, preview and publish projects
- [ ] Individual project detail pages
- [ ] Production deployment and verification

## Project publishing

The admin system will use authenticated server-side operations and a persistent database. Public visitors will only be able to read projects marked as published. Secrets must be stored as Vercel environment variables and never committed to this repository.
