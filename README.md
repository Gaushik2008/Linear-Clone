# Linear Clone

A **Linear-inspired** issue tracker, built for the Clone Hackathon by **SoloLeveling**. This is an independent demonstration project, not affiliated with or endorsed by Linear.

## Features

- Responsive dark workspace with project navigation, issue list and progress metrics.
- Create, edit and delete issues. Each issue has an ID, title, description, status, priority, assignee and project.
- Group issues by status; filter by view or project; search across IDs and text.
- Keyboard shortcuts: **C** to create, **Ctrl/⌘ K** to search, **Esc** to dismiss dialogs.
- Browser-local persistence via localStorage; sample issues on first visit.
- Unit tests for issue logic, TypeScript production build and GitHub Actions verification.

## Start locally

Node.js 20.19+ or 22.12+ recommended.

```bash
npm install
npm run dev
npm test
npm run build
```

Open the development URL printed by Vite. For Vercel deployment, import this repository with the Vite framework preset, build command `npm run build` and output directory `dist`.

## Scope and limitations

This MVP intentionally uses **localStorage**. Issues exist only within the current browser; there is no backend, sign-in, multi-user sharing, comments or real-time collaboration. The notification icon is decorative. These are future roadmap items, not implemented functionality.

## Roadmap

1. Authentication and organization/team permissions.
2. PostgreSQL-backed API for issues, projects, users, workflow states, comments and activity.
3. Server search, optimistic writes, activity timeline and keyboard command palette.
4. Playwright E2E tests, accessibility and performance audits and live deployment verification.

## Originality

This is an original educational implementation inspired by the interaction patterns of modern issue-tracking software. It does not reuse proprietary source code, brand assets or private APIs.

## Team

SoloLeveling · [Gaushik2008](https://github.com/Gaushik2008)
