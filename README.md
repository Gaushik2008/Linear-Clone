# Linear Clone

A **Linear-inspired** issue tracker, built for the Clone Hackathon by **SoloLeveling**. This is an independent demonstration project, not affiliated with or endorsed by Linear.

## What works

- Responsive dark workspace with project navigation, issue list and progress metrics.
- Create, edit and delete issues. Each issue has an ID, title, description, status, priority, assignee and project.
- Issue grouping by status, view filters, project filters and full-text search.
- Keyboard shortcuts: **C** to create, **Ctrl/⌘ K** to search and **Esc** to dismiss dialogs.
- Browser-local persistence via localStorage. Sample issues seed the experience on first visit.
- Unit tests for the issue model, TypeScript production build and GitHub Actions verification.

## Get started

Requires Node.js 20.19+ / 22.12+.

```bash
npm install
npm run dev
npm test
npm run build
```

Visit the localhost URL Vite prints. To deploy, import this repository into Vercel with framework **Vite**, build command `npm run build`, and output directory `dist`.

## Scope and limitations

This MVP intentionally uses **localStorage**, so issues are specific to each browser and are not shared across users or devices. It does not claim to implement real authentication, teams, comments, notifications, server persistence, or live collaboration. The notifications icon is decorative. These are planned future phases.

## Next phases

1. Authenticated organizations, teams, membership and issue permissions.
2. Postgres-backed API for issues, projects, users, workflow states, comments and audit history.
3. Optimistic writes, offline/online handling, server search, activity timeline and keyboard command palette.
4. Playwright cross-browser tests, accessibility audit, performance measurement and deployment verification.

## Intellectual property

This is an original educational implementation inspired by the **interaction patterns** of issue-tracking software. No proprietary source code, brand assets or private APIs are used.

## Project team

SoloLeveling · [Gaushik2008](https://github.com/Gaushik2008)
