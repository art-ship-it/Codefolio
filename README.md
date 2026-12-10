# Codefolio

**A collection of things I've created.**

Codefolio is an independent personal portfolio for projects, experiments and ideas. It presents a curated collection of work through an expressive, editorial interface. Visitors can explore published projects; the private studio is reserved for managing the collection.

**Live portfolio:** https://codefolio-arthurwilliamoneill-5356.vercel.app  
**Private studio:** https://codefolio-arthurwilliamoneill-5356.vercel.app/admin

## The experience

- An immersive, typographic homepage with a dark editorial hero and a restrained warm-paper palette.
- A responsive project collection with individually styled project artwork, categories, dates and summaries.
- Dedicated project pages at `/projects/[slug]`.
- Subtle motion and orbit artwork, with a stationary Command mark and reduced-motion support.
- A private admin studio for creating, editing, publishing and unpublishing projects.
- Project details can include a summary, description, category, year, technologies, external links, repository links and an optional public code sample.
- Optional technology detection from a GitHub repository, pasted source or uploaded text files in the admin editor.
- A dedicated project image uploader for real assets such as `cat.png`, `background.webp` and screenshots. Images are stored in `public/project-assets/<project-slug>/` in the GitHub repository, referenced by their public paths, used as project gallery covers and displayed in project detail pages.

The public site is a portfolio, not a visitor-facing project builder. Only published projects are shown publicly.

## Built with

- Next.js App Router
- React
- TypeScript
- Custom responsive CSS
- Lucide React icons
- GitHub Contents API for project data persistence
- Vercel for hosting and deployment

## Run locally

You will need Node.js and npm.

```bash
git clone https://github.com/art-ship-it/Codefolio.git
cd Codefolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm start
```

## Environment variables

The private studio and project-management API require server-side environment variables:

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Password used to sign in to the private studio |
| `SESSION_SECRET` | Cryptographic secret used to sign and verify admin session cookies |
| `CODEFOLIO_GITHUB_TOKEN` | GitHub token used by the server to save `data/projects.json` and upload project images into `public/project-assets/` |

Add these to `.env.local` for local development or to the Codefolio project's Environment Variables in Vercel. Keep all values private. Never commit passwords, tokens, session secrets or `.env.local`.

## Managing projects

1. Open `/admin`.
2. Sign in using the configured `ADMIN_PASSWORD`.
3. Create a project or select an existing project to edit.
4. Add the project details, links and technologies. The source tools can help identify technologies from supported source files or a repository.
5. Save the project as a draft or publish it.
6. Published projects appear in the public collection. Draft projects are not shown publicly.

Project records are stored in `data/projects.json` in this repository. The server uses the GitHub Contents API to persist changes. Admin routes require a valid signed session.

### Project images and runtime assets

Use the separate **Project images & files** uploader in the project editor for images that the project itself needs, rather than the source-code uploader. Supported formats are JPG, PNG, WEBP and GIF, up to 3 MB per image and 30 images per project. Uploads are written to `public/project-assets/<project-slug>/` in the repository and their paths are saved in the project's `assets` array. The first image is used as the portfolio card cover; all saved images are shown on the project detail page.

A project hosted on Codefolio can reference an uploaded asset with a root-relative path, for example:

```html
<img src="/project-assets/cat-game/cat.png" alt="Cat">
```

For a project running on a separate domain, use the Codefolio site's full origin before the same path. Image uploads require `CODEFOLIO_GITHUB_TOKEN` with permission to write repository contents. Each upload creates a repository commit and triggers the connected Vercel deployment.

## Deploying with Vercel

1. Import `art-ship-it/Codefolio` into Vercel.
2. Use the repository root as the project root.
3. Add `ADMIN_PASSWORD`, `SESSION_SECRET` and `CODEFOLIO_GITHUB_TOKEN` to the required deployment environments.
4. Deploy with the standard Next.js settings.

Vercel's GitHub integration is used to fetch source code for builds and deployments. The separate `CODEFOLIO_GITHUB_TOKEN` is used by the running application to persist project data; one does not replace the other.

## Repository structure

- `app/` — public pages, project details, admin interface and API routes
- `app/projects/[slug]/` — individual project pages
- `app/admin/` — private studio and project editor
- `app/api/` — authentication and project-management endpoints
- `data/projects.json` — project collection
- `lib/` — project data and authentication helpers
- `public/` — static assets

## Licence

MIT. See [LICENSE](LICENSE).
