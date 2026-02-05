# Maven OnePager

A React application built with Material-UI (MUI) and Vite.

## Prerequisites

- **Node.js** (v18 or newer recommended), which includes npm. Install from [nodejs.org](https://nodejs.org).

All other dependencies (React, MUI, Emotion, Vite, TypeScript) are installed automatically when you run `npm install`.

## Getting Started

1. Clone the repo.
2. From the project root, run `npm install`.
3. Run `npm run dev` to start the development server.

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Project Structure

```
src/
  components/     # Reusable UI components
  assets/             # Static assets
    images/           # Image files
    fonts/            # Font files
  theme/              # MUI theme configuration
  utils/              # Utility functions
  hooks/              # Custom React hooks
  services/           # API services and external integrations
  constants/          # App constants and configuration
```

## Theme

The theme configuration is located in `src/theme/theme.js`. Customize it to match your design requirements.

## Working with Cursor AI

This repo has project rules (`.cursorrules`) so Cursor follows MUI and theme conventions. If you're new to prompting, try being **specific** and **mentioning the file or area** you mean.

**Good prompts (examples):**

- **Edit copy:** “Update the hero headline in `src/constants/homepageContent.json` to say [your text].”
- **Change styling:** “In `src/pages/Homepage/sections/HeroBanner.jsx`, make the CTA button use the primary color from the theme and add more padding.”
- **New UI:** “Add a new section below the hero that shows three feature cards in a row. Use MUI `Stack` and `Card`, and use spacing/colors from the theme.”
- **Theme:** “Add a new palette color in `src/theme/theme.ts` called `accent` and use it for the footer background in `Footer.jsx`.”
- **Debug:** “The testimonials section isn’t wrapping on small screens. Fix the layout in `TestimonialsSection.jsx` so it stacks on mobile.”

**Tips:**

- Use **@filename** (e.g. `@src/theme/theme.ts`) to give Cursor the exact file when it matters.
- Say *what* you want (e.g. “use theme colors,” “match existing spacing”) so the AI follows project style.
- For big changes, break it into steps: “First add the component, then wire it into the homepage.”
