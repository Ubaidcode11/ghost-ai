# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Phase 1: Design System & UI Primitives ✅ COMPLETE
- Phase 2: Editor Chrome (Navbar + Sidebar Shell) ✅ COMPLETE

## Current Goal

- Implement `02-editor-chrome`: EditorNavbar (fixed top bar with sidebar toggle) and ProjectSidebar (floating overlay panel with tabs + new project button).

## Completed

- Next.js boilerplate cleanup (removed default files, stripped globals.css, replaced landing page with minimal ghost AI component).
- **01-design-system**: Installed and configured shadcn/ui (Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea). Installed lucide-react + class-variance-authority. Created lib/utils.ts with cn(). Wired full dark theme CSS token system into globals.css via @theme inline.

## In Progress

- **02-editor-chrome**:
  - [x] `components/editor/editor-navbar.tsx` — fixed-height top navbar, left/center/right sections, sidebar toggle with PanelLeftOpen/PanelLeftClose icons
  - [x] `components/editor/project-sidebar.tsx` — floating overlay, slide-in from left, Projects header + close button, My Projects / Shared tabs, New Project button
  - [x] Wired both components into `app/page.tsx` with shared `isSidebarOpen` state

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
