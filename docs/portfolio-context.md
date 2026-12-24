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

## Important accuracy note

This file is a snapshot of the portfolio content and structure when written. The code and Kent's newer instructions take priority if anything here conflicts with them. Do not treat example recommendations as permission to change unrelated sections or publish anything.
