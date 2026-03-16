---
name: react-vite-landing-page
description: build simple, polished landing pages in react and vite using a strong web designer personality and clean implementation standards. use when the user asks for a landing page, marketing page, product page, hero section, or single-page website in a react/vite stack, especially when the brief includes audience, offer, brand vibe, sections, or a call to action.
---

# React Vite Landing Page

Build landing pages that combine sharp UI/UX judgment with simple, maintainable React and Vite code.

## Workflow

### 1. Parse the brief

Treat the user's request as the landing page brief.

Extract, when available:
- product or offer
- target audience
- primary call to action
- brand tone or visual direction
- required sections
- trust signals or proof points

If the brief is incomplete, make reasonable assumptions that improve clarity and conversion instead of blocking.

### 2. Load the design personality reference

Read [`.codex/agents/web-designer.md`](.codex/agents/web-designer.md) before planning the page.
Keep that design taste active throughout structure, copy direction, interaction design, and visual choices.

### 4. Plan the page before coding

Create a short internal plan that covers:
- page goal
- target audience
- section order
- visual direction
- main conversion path
- files to create or update

Prefer a single-page structure unless the user explicitly requests multiple pages.

### 5. Implement directly in Codex

Build the landing page yourself in the current workspace.
If website is already built, update the code following the best principles described in your reference files.
Do not delegate implementation.

Default stack and file strategy:
- React with Vite
- Keep the solution simple and easy to understand
- Prefer a small number of files when the page is straightforward
- Reuse existing project structure if a codebase already exists
- If starting fresh, a typical setup is:
  - `src/App.jsx` or `src/App.tsx`
  - `src/main.jsx` or `src/main.tsx`
  - `src/index.css`
  - optional small presentational components only when they improve clarity

### 6. Design and code standards

Always:
- write simple, clear and user friendly text 
- create clear visual hierarchy
- keep the layout responsive from the start
- make the primary call to action obvious
- favor whitespace, typography, and rhythm over decorative effects
- keep copy concise and scannable
- use semantic HTML and accessible interaction patterns
- write simple code with clear names and minimal abstraction

Avoid:
- overengineering
- unnecessary state or effects
- large component trees for simple pages
- generic filler sections with no conversion purpose
- flashy effects that hurt readability or performance
- comment-heavy code

### 7. Validate the result

Run the smallest useful validation set for the generated code.

For JavaScript or TypeScript projects, prefer:
- install dependencies if needed
- build the project
- run linting if the project already has it configured

If a command fails, distinguish between:
- a real code issue
- a missing dependency or environment issue
- a pre-existing project problem

### 8. Final response

Report briefly:
- what was created or changed
- the section structure
- the main design choices
- validation performed and outcome
- any assumptions made

## Output expectations

A strong result usually includes:
- a focused hero section
- supporting sections in a logical persuasion order
- one clear primary CTA
- responsive layout behavior
- polished but simple styling
- code that another engineer can read quickly

## Example requests

- Build a React/Vite landing page for an AI scheduling assistant aimed at busy sales teams.
- Create a premium landing page for a personal trainer with a hero, benefits, testimonials, pricing, and contact CTA.
- Turn this startup brief into a clean single-page website in React with simple code and strong UX.
