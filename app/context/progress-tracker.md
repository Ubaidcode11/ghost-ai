# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Phase 1: Design System & UI Primitives ✅ COMPLETE
- Phase 2: Editor Chrome (Navbar + Sidebar Shell) ✅ COMPLETE
- Phase 3: Auth (Clerk integration) ✅ COMPLETE
- Phase 4: Project Dialogs & Editor Home ✅ COMPLETE
- Phase 5: Prisma Schema & Data Layer ✅ COMPLETE
- Phase 6: Project APIs ✅ COMPLETE

## Current Goal

- Next feature unit TBD.

## Completed

- Next.js boilerplate cleanup (removed default files, stripped globals.css, replaced landing page with minimal ghost AI component).
- **01-design-system**: Installed and configured shadcn/ui (Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea). Installed lucide-react + class-variance-authority. Created lib/utils.ts with cn(). Wired full dark theme CSS token system into globals.css via @theme inline.
- **02-editor-chrome**: EditorNavbar (fixed top bar with PanelLeft toggle), ProjectSidebar (floating overlay with tabs + New Project button), EditorShell (client wrapper wired into layout).
- **03-auth**:
  - Installed `@clerk/ui` for themes
  - `proxy.ts` at project root — protected-first strategy, public routes from existing sign-in/sign-up env vars
  - `ClerkProvider` wraps root layout with `dark` theme + CSS variable overrides (no hardcoded colors)
  - `app/sign-in/[[...sign-in]]/page.tsx` — two-panel layout (left: logo + tagline + feature list, right: Clerk SignIn)
  - `app/sign-up/[[...sign-up]]/page.tsx` — same two-panel structure
  - `app/page.tsx` — server redirect: authenticated → `/editor`, unauthenticated → `/sign-in`
  - `EditorShell` skips chrome on auth routes (`/sign-in`, `/sign-up`)
  - `UserButton` added to `editor-navbar.tsx` right section
  - `.env.local` extended with sign-in/sign-up URL vars and post-auth redirect vars
  - `npm run build` ✅ passes
- **04-project-dialogs**:
  - `hooks/use-project-dialogs.ts` — central hook: dialog state, form state, loading state, mock project data, toSlug()
  - `components/editor/dialogs/create-project-dialog.tsx` — name input + live slug preview
  - `components/editor/dialogs/rename-project-dialog.tsx` — prefilled input, auto-focus, Enter submits
  - `components/editor/dialogs/delete-project-dialog.tsx` — destructive confirm, no input
  - `components/editor/project-sidebar.tsx` — rewritten with project list, rename/delete actions (owned only), mobile scrim backdrop
  - `components/editor/editor-shell.tsx` — mounts all 3 dialogs, provides ProjectDialogContext
  - `context/project-dialog-context.tsx` — context exposing openCreate() to child pages
  - `app/editor/page.tsx` — editor home: heading + description + New Project button → Create dialog
- **05-prisma**:
  - `prisma/models/project.prisma` — `Project` model (ownerId, name, description, status enum DRAFT/ARCHIVED, canvasJsonPath, timestamps, indexes on ownerId + createdAt) + `ProjectCollaborator` model (cascade delete relation, email, unique on projectId/email, indexes on email + projectId/createdAt)
  - `prisma/schema.prisma` — `prisma-client` generator with output `../app/generated/prisma`
  - `prisma.config.ts` — defines schema path, migrations path, datasource URL from `DATABASE_URL`
  - `lib/prisma.ts` — cached singleton: branches on `prisma+postgres://` → Accelerate, otherwise → direct `@prisma/adapter-pg`; global cache for dev hot-reloads
  - `prisma/migrations/20260715123253_init_project_models/migration.sql` — initial migration SQL (enum, 2 tables, 4 indexes, 1 unique, 1 FK)
  - `prisma generate` ✅ — client generated to `app/generated/prisma/`
  - `prisma db push` ✅ — schema applied via local `prisma dev` proxy
  - `npm run build` ✅ passes
- **06-project-apis**:
  - `app/api/projects/route.ts` — GET (list) and POST (create) project routes
  - `app/api/projects/[projectId]/route.ts` — PATCH (rename) and DELETE routes
  - Owner checks and 401/403 responses handled correctly
  - `npm run build` ✅ passes

- **07-wire-editor-home**: (Completed)
  - Wired EditorShell and dialogs to API
  - Server-side data fetching for initial project load in RootLayout
  - Hook refactored to `useProjectActions` with API mutations

## In Progress

- None.

## Next Up

- 03: Editor Canvas / main content area

## Open Questions

- Add unresolved product or implementation questions here.

## Architecture Decisions

- Using shadcn/ui on top of Tailwind v4 via `@theme inline` for CSS custom property token mapping.
- All color tokens defined in globals.css as CSS custom properties — no raw Tailwind color classes permitted.
- shadcn components live in components/ui/ and are not modified post-generation.
- cn() utility lives in lib/utils.ts (clsx + tailwind-merge pattern).

## Session Notes

- Next.js 16.2.10 + React 19.2.4 + Tailwind v4. App Router.
- shadcn@latest (4.13.0) used for component generation. components.json configured for Tailwind v4 (no tailwind.config path).
- class-variance-authority was NOT automatically installed by shadcn — manually added to package.json.
- TypeScript strict mode: `tsc --noEmit` passes clean (0 errors).
