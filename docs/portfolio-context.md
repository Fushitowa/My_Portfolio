# Portfolio context for AI assistants

Use this file as background when reviewing or suggesting improvements to Kent Carbonell's portfolio. It is a guide to the current project, not a request to change anything by itself. Check the live code before proposing edits because this file can become outdated.

## Purpose and audience

This is Kent Carbonell's professional developer portfolio. It should help potential clients, employers, and collaborators quickly understand what Kent builds, see real projects, review his stated technical skills, and contact him. The portfolio should feel credible and personal, with claims that match the actual project status and Kent's experience.

## Identity and direction

- Name: Kent Carbonell
- Role: Software Developer
- Education shown on the portfolio: third-year student at ACLC College of Bukidnon
- Location shown on the portfolio: Valencia, Maramag, Bukidnon
- Visual direction: dark navy and blue, clean typography, restrained lighting, crisp borders, and deliberate motion
- Main message: building useful digital products with care, curiosity, and a practical focus on people using them
- Public contact email: `fushitowa@gmail.com`
- Public profiles: [GitHub](https://github.com/Fushitowa), [Facebook](https://www.facebook.com/kentoy2136), [Instagram](https://www.instagram.com/_k3ntoyyy/)

## Design System and Visual Guidelines

These values are taken from `styles.css` and `portfolio-id-card.css`. Keep the existing dark navy and blue identity. Component-specific colors below are intentional examples from the current styles, not a second palette to replace the shared tokens.

### Color palette

| Role | Current value | Use |
| --- | --- | --- |
| Primary page background (`--bg`) | `#080e1c` | Main page and footer base |
| Secondary section background | `#0a1120` | Work and skills section bases |
| Surface (`--surface`) | `#0d1729` | Project surfaces |
| Raised surface (`--surface-raised`) | `#111e33` | Declared token; currently not referenced by component rules |
| Main text (`--text`) | `#f1f5ff` | Headings and high-priority text |
| Muted text (`--muted`) | `#a2b1c9` | Supporting copy and secondary labels |
| Blue accent (`--blue`) | `#75b4ff` | Links, highlights, focus, and small accents |
| Primary action (`--primary`) | `#83baff` | Primary buttons and high-contrast actions |
| Shared border (`--line`) | `#22334d` | Section dividers and common borders |

Other current component colors include the About background `#0d1728`, skill-card border `#293c57`, and dark blue button fills such as `#14243a` and `#1a3150`. The availability status uses restrained green (`#102a24` background, `#a1ebc9` text). Amaya's warm logo colors are project branding within its preview, not a site-wide accent.

### Typography

- Sans stack: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Inter is listed first but is not imported or bundled by this project, so the actual font depends on the visitor's installed fonts.
- Monospace stack: `"Cascadia Code", "SFMono-Regular", Consolas, monospace`; used for eyebrow labels, metadata, and technical details.
- Base body: `16px / 1.6`, normal weight, antialiased.
- Hero heading: `clamp(46px, 5.65vw, 86px)`, weight `720`, line-height `1.04`, tight negative letter spacing; at mobile it becomes `clamp(42px, 9.6vw, 66px)` and `39px` below `381px`.
- Section headings: `clamp(36px, 4.3vw, 62px)`, weight `700`, line-height `1.1`.
- Project and service headings: `clamp(24px, 2.3vw, 34px)`, weight inherited from headings, line-height `1.2`; service-card headings are `21px`.
- Supporting project, service, and About copy: `15px / 1.75`; section summaries: `15px / 1.7`. The About lead is `22px / 1.45`, weight `600`.
- Eyebrows use `11px` monospace, weight `600`, line-height `1.5`, and `.12em` tracking. Keep body copy muted and headings/high-priority content near `--text`.

### Spacing and layout

- Main container: `--shell: 1200px`; `.shell` uses `min(1200px, calc(100% - 112px))` by default.
- Section vertical padding: `100px` by default, `72px` at widths up to `900px`, and `60px` at widths up to `700px`.
- Desktop sections use CSS Grid or Flexbox with content-first columns; service and skill grids use three columns, and featured projects use a `1.17fr / .83fr` split.
- Common grid gaps are `18px`; smaller screens reduce grid gaps and stack content instead of compressing it.
- Component padding generally uses fixed values for compact controls and `clamp()` for larger panels. Featured project copy uses `clamp(24px, 3vw, 42px)`.
- Radius convention: `6px` for tags, `7–8px` for buttons, `10px` for small icon controls, `14px` for service/skill cards, and `16px` for featured project/contact panels. The ID card uses `19px`; pill controls use `999px`.

### Components and states

- Primary buttons use `--primary` (`#83baff`) with dark text; secondary buttons use dark navy fill and a subtle blue-gray border. Both use `8px` corners, `48px` minimum height, and `14px` bold text. Contact buttons use slightly tighter gaps and add a soft blue hover shadow.
- Project cards use `--surface`, a `1px` `--line` border, `16px` corners, and a two-column preview/copy layout on larger screens. Service and skill cards use `14px` corners and dark blue fills; skill cards have restrained border/shadow hover changes.
- Navigation is sticky with a translucent `#080e1c` background, `16px` backdrop blur, and a bottom `--line` border. Links use muted text and brighten on hover/current section; the contact action is visually emphasized.
- Skill tokens use `#182a43` fill, `#304563` border, and `6px` corners. Project technology tags use `#142137` fill and `#2a3b55` border.
- Interactive controls have a global `2px` `--blue` focus outline with `5px` offset. The skip link becomes visible on focus. Do not remove keyboard focus treatment when adjusting hover styles.
- ID-card colors have separate local tokens in `portfolio-id-card.css`: surface `#0e1a26`, ink `#081018`, line `#30465c`, muted `#a9bdd2`, and ice accent `#a9d2ff`.

### Animations and interactions

- Hover transitions are generally `0.2s`; preview/card treatments use `0.25–0.35s`. The Amaya orbit decoration uses a `0.55s` transition.
- Scroll reveal uses `IntersectionObserver` in `script.js` with an `0.08` threshold. Unseen `.reveal` elements enter with a `16px` rise over `.55s`; content already within the viewport is left visible.
- The About section reveals text with opacity and a `10px` rise over `.65–.75s`, with word delays from `.08–.42s`. Its circuit pulse and node sequence run over `4.8s`; its accent glow runs for `1.8s`.
- Skill-card accent lines animate over `.8s` and skill tokens over `.4s` with small stagger delays. The contact circuit pulse runs over `5s`.
- The ID card uses `1100px` perspective and an `.85s` 3D turn. Its orbit runs over `26s`; the waveform runs over `1.8s`. The card's motion button pauses the orbital, ambient, and waveform motion.
- `prefers-reduced-motion: reduce` is handled in CSS and JavaScript: scroll reveals are not initialized, the intro is hidden, ongoing decorative animation is stopped, transitions are reduced, and the ID-card flip transition is disabled. Keep this behavior in future animation work.

### Responsive design

- At `900px` and below: shell side space becomes `32px`, section padding becomes `72px`, and the skills grid changes to two columns.
- At `820px` and below: the header becomes a compact `68px` row with a menu button and a collapsible navigation panel. JavaScript closes it when a link is selected, Escape is pressed, or the viewport returns to desktop width.
- At `700px` and below: shell side space becomes `20px`, sections use `60px` vertical padding, hero/featured project/service/About layouts stack, skills become one column, and the footer wraps. Hero top padding becomes `42px`; the ID card is centered.
- At `380px` and below: shell side space becomes `16px`, the hero heading is fixed at `39px`, and buttons tighten their padding and gaps.
- The ID card also uses container queries at `390px` and `340px` to tighten its internals independently of the page width.

## Current site structure

The page is a single-page portfolio with anchored navigation and these sections:

1. **Hero and portfolio ID card** — introduces Kent, offers Work and Contact actions, and includes a clickable 3D flip card with contact, education, selected-project, and stack details.
2. **Selected work** — project previews and descriptions for Arisa AI, Amaya Drinks & Bites, and Kent To-do List.
3. **Capabilities** — web interfaces, full-stack applications, and data/integrations.
4. **Technical skills** — skills grouped by languages, frontend, platforms, backend, APIs/AI, and databases.
5. **About** — Kent's student/developer perspective, motivation, approach to building, and toolkit.
6. **Contact and footer** — email and GitHub calls to action, social profile icons, and Back to top.

The current implementation is plain HTML, CSS, and browser JavaScript. There is no package manifest or frontend framework in this portfolio repository. It already uses responsive CSS, a mobile navigation menu, scroll-triggered reveals, reduced-motion handling, local SVG icons, and custom portfolio ID card behavior. Avoid proposing new dependencies unless there is a concrete benefit.

## Projects currently represented

### Arisa AI

- Status shown on the portfolio: **in development, v0.4.0**. Do not describe it as finished or production-ready.
- Described as a personal Windows assistant combining voice and text conversations.
- The portfolio says it shares conversation history, memories, and tasks; animated expressions respond to conversation and audio; v0.4.0 adds adaptive voice handling and selectable conversation styles.
- Listed technologies: React, Electron, FastAPI, SQLite, Groq, and Python.
- The portfolio currently presents an app icon and project information; no public demo is linked.

### Amaya Drinks & Bites

- Described as a full-stack café operations platform connecting customer checkout with recipe-driven inventory and financial reporting.
- Listed technologies: React 19, Node.js, Express, and MariaDB.
- Live customer app: [amaya-customer.vercel.app/about](https://amaya-customer.vercel.app/about)
- Source repository: [github.com/Fushitowa/amaya](https://github.com/Fushitowa/amaya)
- The Selected Work preview uses the Amaya brand logo and links to the live customer app.

### Kent To-do List

- Listed technologies: Svelte, Vite, JavaScript, and Supabase.
- Live demo: [carbonell-to-do-list on Vercel](https://carbonell-to-do-list-9lsavyv36-fushi1.vercel.app/)
- The portfolio links its project preview and Live demo action to the deployed app.

## Skills shown

- **Languages:** JavaScript, TypeScript, Python, C, C++
- **Frontend:** HTML, CSS, Tailwind CSS, React 19
- **Platforms:** GitHub, Vercel
- **Backend:** Node.js, Express, Supabase
- **APIs and AI:** FastAPI, Groq API
- **Databases and SQL:** SQL, SQLite, PostgreSQL, MariaDB

Treat this list as the skills Kent chose to present. Do not infer proficiency levels, years of experience, or professional credentials that are not stated.

## How to give useful portfolio advice

- First inspect the relevant current files and check whether the suggestion has already been implemented.
- Keep recommendations aligned with a polished, client-ready portfolio and its existing navy/blue visual identity.
- Prioritize changes that help visitors understand project outcomes, Kent's contribution, and how to contact him.
- For project case studies, suggest collecting verified details such as the problem, Kent's role, important implementation decisions, challenges, and actual results. Never invent metrics, clients, or features.
- Preserve accurate project status. In particular, keep Arisa AI marked as in development until Kent confirms otherwise.
- Prefer focused, maintainable improvements that preserve working links and responsive/accessibility behavior.
- When offering next steps, explain the visitor benefit and give a manageable priority order instead of a generic redesign checklist.
- Ask Kent for missing facts or URLs rather than filling gaps with assumptions.

## Verification Requirements

Before changing the portfolio, read the relevant source files, understand the existing project structure, and check whether the requested behavior already exists. Protect current functionality, responsive layouts, and accessibility; keep edits focused on the requested work.

After implementation, verify the changed behavior and relevant links, buttons, navigation, and interactions. Check browser console and terminal output, and check desktop and mobile layouts when applicable. Run available tests, builds, and validation commands when appropriate.

In the completion report, list every modified file, summarize the implementation, and state which checks were run and whether they passed or failed. Clearly identify anything untested, blocked, or still needing manual verification. Never claim functionality works or tests passed without actually checking; disclose errors and incomplete work.

## Possible next improvements to evaluate

These are ideas for a future review, not claims about work already completed:

1. Add concise case-study details for each project, using only facts Kent confirms.
2. Add an Arisa AI progress or demo update when Kent has a shareable build or recording.
3. Review the portfolio at mobile and desktop sizes, including keyboard navigation, reduced motion, contrast, and all external links.
4. Check search and social sharing metadata, including an appropriate preview image and page title.
5. Make sure project previews and descriptions clearly distinguish live products from work still in development.
6. When touching styles, consider consolidating repeated component-specific navy and border shades into semantic CSS variables without changing the rendered palette.
7. Check rendered contrast for small muted copy and icon-only controls; source color values alone do not prove contrast in every state.

## Important accuracy note

This file is a snapshot of the portfolio content and structure when written. The code and Kent's newer instructions take priority if anything here conflicts with them. Do not treat example recommendations as permission to change unrelated sections or publish anything.
