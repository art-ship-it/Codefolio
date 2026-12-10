# Codefolio

A collection of things I've created.

Codefolio is an independent personal portfolio for showcasing projects, experiments and ideas brought to life. It is designed as a curated collection of work, with a private admin area for managing what appears on the public site. Visitors can browse published projects; they do not create or manage projects.

**Live site:** https://codefolio-arthurwilliamoneill-5356.vercel.app  
**Admin:** https://codefolio-arthurwilliamoneill-5356.vercel.app/admin

## Features

- Responsive public portfolio and editorial homepage
- Project collection with featured projects and publication status
- Individual project pages at `/projects/[slug]`
- Private admin sign-in at `/admin`
- Create, edit, publish and unpublish projects
- Project details including summaries, descriptions, categories, year, technologies, links and code
- Project data stored in this GitHub repository at `data/projects.json`
- Server-side admin authentication using a signed, HTTP-only session cookie

## Technology

- Next.js 15 with the App Router
- React 19
- TypeScript
- Custom CSS
- Lucide React icons
- GitHub Contents API for project data persistence
- Vercel for hosting and deployment

## Run locally

Requires a supported Node.js release and npm.

```bash
git clone https://github.com/art-ship-it/Codefolio.git
cd Codefolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To create a production build locally:

```bash
npm run build
npm start
```

## Environment variables

The admin and project publishing features require these server-side environment variables:

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Password used to sign in to the private admin area |
| `SESSION_SECRET` | Secret used to sign and verify admin session cookies |
| `CODEFOLIO_GITHUB_TOKEN` | GitHub token with repository Contents read and write access, used to save project changes to `data/projects.json` |

Add them to a local `.env.local` file for local development, or to the Vercel project's Environment Variables settings for hosted deployments. Keep all values private. Never commit `.env.local`, passwords, session secrets or access tokens.

## Managing projects

1. Open the admin page at `/admin`.
2. Sign in with the configured `ADMIN_PASSWORD`.
3. Create or edit a project and add its details.
4. Save it as a draft or publish it.
5. Published projects appear on the public portfolio. Draft projects remain private.

The admin API checks the signed admin session before allowing project reads or changes. Project changes are written to `data/projects.json` in this repository through the GitHub Contents API.

## Deployment

The application is built for Vercel.

1. Import this repository into Vercel.
2. Set the project root to the repository root.
3. Add the three environment variables listed above to the environments you use.
4. Deploy using the default Next.js build settings.

A production deployment is currently available at the live site linked above.

## Repository structure

- `app/` — public pages, admin interface and API routes
- `app/projects/[slug]/` — individual project pages
- `app/api/` — authentication and project management endpoints
- `data/projects.json` — project collection
- `lib/` — project data and authentication helpers
- `public/` — static assets

## Licence

This project is licensed under the MIT Licence. See [LICENSE](LICENSE) for the full text.
