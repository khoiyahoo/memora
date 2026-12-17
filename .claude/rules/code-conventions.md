# Code conventions

Applies to all Memora code. Goal: small, no clutter, anyone can find the file they need.

## Tech (confirmed in step 1)
- Next.js App Router, TypeScript with `strict` on, code root is `src/`.
- Package manager: pnpm. Run lint, typecheck and tests with `pnpm lint`, `pnpm typecheck`, `pnpm test`. Node 20.9 or newer (use Node 22 or 24).
- Styling: Tailwind CSS. Colors and font sizes are declared once in `src/app/globals.css` (`@theme`); components use those tokens, never raw color codes.
- Tests: Vitest (+ jsdom and Testing Library for components).
- Language choice is remembered in `localStorage` (key `memora.language`), default Vietnamese.
- Use only libraries already in `package.json`. To add a new library: stop, explain in plain Vietnamese why it is needed, and wait for the user's approval.

## Folder structure
```
src/
  app/                          # pages (routes) and API routes
    (auth)/login/               # Sign in
    (app)/page.tsx              # Notes (main screen)
    (app)/notes/[id]/           # Note detail
    (app)/add/                  # Add note + Review step
    (app)/search/               # Search
    (app)/settings/             # Settings
    api/                        # API routes (call Claude, handle files...)
  components/
    ui/                         # shared pieces that know nothing about the domain (Button, Chip, Card...)
    features/<feature-name>/    # pieces owned by one feature (notes, add, search...)
  lib/
    firebase/                   # Firebase client init (browser side)
    server/                     # SERVER ONLY: Firebase Admin, Claude calls. Start the file with `import 'server-only'`
    i18n/                       # locale loading, language switch hook
    utils/                      # small shared helpers (strip accents, format dates...)
  locales/
    vi.ts                       # all Vietnamese UI text
    en.ts                       # all English UI text
  types/                        # shared types (Note, Category, Source...)
```
- Each screen in `docs/plan.md` section 3 maps to exactly one route above. **Do not create any page/route outside this list** without asking the user. The Review screen is a step inside `/add`, not its own route.

## No clutter
Before creating a new file, component, hook, function or type:
1. Search for something similar (Grep by name and by purpose). If it exists, reuse or extend it.
2. Split out a component only when (a) it is used in 2+ places, or (b) the current file exceeds ~150 lines, or (c) `design/` gives it its own name. Otherwise keep it in the current file.
3. No "just in case" files: demo files, scratch files, `utils` with functions nobody calls, components not wired anywhere.
4. No commented-out code, no `console.log`, no vague `TODO`. Delete unused code; git remembers it.
5. Each change does only what the current feature needs. If you spot something else worth fixing, note it and tell the user. Do not fix it on the side.

## Naming
- Files and folders: `kebab-case` (`note-card.tsx`, `use-notes.ts`). Exception: special Next.js files (`page.tsx`, `layout.tsx`, `route.ts`).
- Components: `PascalCase`, one main component per file, file name matches the component name (in kebab-case).
- Hooks start with `use`. Constants: `UPPER_SNAKE_CASE`. Types and interfaces: `PascalCase`, no `I` prefix.
- Locale keys: `screen.element` in lowercase, e.g. `library.title`, `review.approve`, `common.save`.
- Use domain names in English: `note`, `category`, `source`, `tag`. Never `data`, `item`, `thing`, `temp`.

## UI text (i18n)
- Never write UI text directly in a component. All text comes from `src/locales/vi.ts` and `en.ts`; adding text means adding it to both files.
- User content (titles, summaries, tags) is never translated.
- Error messages also live in the locale files, written in plain words, and say what the user can do next.

## Server and secrets
- Code that calls the Claude API or Firebase Admin lives only in `src/lib/server/` and API routes. Never import it into components that run in the browser.
- The user id (uid) always comes from the verified session on the server, never from a value sent by the client.
- User data is read and written only under `users/{uid}`.
- Configuration comes from environment variables. Never hard-code keys, private URLs or project ids.

## UI
- Follow `design/README.md`: colors, font sizes, touch targets of at least 44px, no emoji. Declare colors and font sizes in one place (CSS variables or a theme file), not as scattered color codes.
- Use meaningful HTML (`button`, `a`, `label` + `input`) and add `aria-label` to icon-only buttons.

## Quality
- A function does one thing; if it passes ~40 lines, consider splitting it.
- Handle all three states for every async action: loading, error, empty/success.
- Tests sit next to the file: `note-card.test.tsx`. Pure logic (accent stripping, search, normalization) must have tests.
- "Done" means lint, typecheck and tests all run clean.

## Language
- Code, identifiers, comments, commit messages, branch names and PR text are in English.
- Everything the user reads in chat (explanations, questions, hand-over notes, plan files in `docs/features/`) is in Vietnamese, in plain words.
