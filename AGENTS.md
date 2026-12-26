# Converse User Manual — Agent Guidelines

**Converse User Manual** is the end-user documentation site for [Converse.js](https://conversejs.org/), an open-source web-based XMPP chat client.

This project uses the exact same documentation stack (**Astro 6** + **Starlight**) as the developer/technical documentation in the main Converse repository (`converse.js/docs`).

## Project Overview

- **Framework**: [Astro](https://astro.build/) (`^6.1.10`) with [Starlight](https://starlight.astro.build/) (`^0.38.4`)
- **Image Optimization**: `sharp` (`^0.34.2`) via `astro:assets`
- **Content Format**: MDX (`.mdx`) and Markdown (`.md`) in `src/content/docs/`
- **Production URL**: `https://conversejs.org/manual/` (`base: '/manual/'`)
- **Output Directory**: `dist/` (static HTML + Pagefind search index)

## Directory Structure

```text
.
├── public/                     # Unprocessed static assets copied directly to dist/
│   ├── favicon.ico
│   └── videos/                 # Walkthrough clips (.mp4) and poster frames (.webp)
├── src/
│   ├── assets/                 # Images & logos optimized at build time (.png, .jpg, .svg)
│   ├── components/             # Custom Astro/Starlight components
│   │   ├── ConverseChat.astro  # Live embedded Converse overlay client from CDN
│   │   ├── Figure.astro        # Image wrapper with caption & optional left/right float
│   │   ├── Footer.astro        # Starlight Footer override with theme-aware sponsor logos
│   │   ├── Hero.astro          # Starlight Hero override for the splash landing page
│   │   └── Video.astro         # Walkthrough video player resolving BASE_URL
│   ├── content/
│   │   └── docs/               # Documentation pages (.mdx / .md)
│   └── content.config.ts       # Astro Content Layer config using Starlight docsLoader
├── astro.config.mjs            # Starlight configuration, sidebar, and base path
├── Makefile                    # Build and dev convenience targets
├── package.json
└── tsconfig.json
```

## Essential Commands

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:4321/manual/)
npm run dev

# Build production site into dist/
npm run build
# or via Makefile:
make html

# Preview production build locally
npm run preview
```

## Content & Architecture Conventions

### 1. Base Path & Internal Links

- The site is configured with `base: '/manual/'` in `astro.config.mjs` (matching `base: '/docs/'` in `converse.js/docs`).
- **Always prefix internal markdown links with `/manual/`** (e.g., `[Managing Contacts](/manual/contacts/)`, `[message versions](/manual/reading-conversations/#message-versions)`).
- In Astro components, use `import.meta.env.BASE_URL` when referencing static files under `public/` (as done in `src/components/Video.astro`).

### 2. Adding or Updating Pages

1. Create or edit `.mdx` / `.md` files under `src/content/docs/`.
2. Include `title` and `description` in the YAML frontmatter:
   ```yaml
   ---
   title: Page Title
   description: Concise summary of what the user will learn.
   ---
   ```
3. Register new pages in the `sidebar` array in `astro.config.mjs` in logical reading order.
4. Use Starlight admonitions (`:::note`, `:::tip`, `:::caution`, `:::danger`) rather than raw HTML blockquotes for callouts.

### 3. Media & Components

- **Screenshots (`<Figure />`)**:
  - Place raster screenshots in `src/assets/` so Astro optimizes and converts them to WebP.
  - Import the asset in `.mdx` and render it with `src/components/Figure.astro`:
    ```mdx
    import login from '../../assets/login.png';
    import Figure from '../../components/Figure.astro';

    <Figure
        src={login}
        alt="Descriptive alt text"
        caption="Visible caption beneath the image"
        align="center"
    />
    ```
  - `align` supports `'center'` (default), `'left'`, or `'right'`.
- **Walkthrough Videos (`<Video />`)**:
  - Place both `<name>.mp4` and `<name>.webp` (poster frame) in `public/videos/`.
  - Render via `src/components/Video.astro`:
    ```mdx
    import Video from '../../components/Video.astro';

    <Video name="first-chat" caption="Starting a chat with a JID" />
    ```
- **Live Chat Demo (`<ConverseChat />`)**:
  - `src/components/ConverseChat.astro` loads Converse from `https://cdn.conversejs.org/dist/` in `overlayed` mode with `auto_focus: false`.
  - It is embedded on the introduction page (`src/content/docs/index.mdx`) so users can test steps interactively.
- **Footer & Sponsors (`Footer.astro`)**:
  - `src/components/Footer.astro` overrides Starlight's default footer to render Converse's sponsor logos with automatic light/dark mode switching. Keep it synchronized with `converse.js/docs/src/components/Footer.astro`.

### 4. Code & Formatting Style

- **Indentation**: 4 spaces in `.mjs`, `.astro`, and code blocks (matching Converse.js conventions).
- **Quotes**: Single quotes in JS/TS frontmatter.
- **Build Artifacts**: Never commit `dist/`, `node_modules/`, or `.astro/`.
