# The Converse User Manual

This repository contains the source files for the user manual of [Converse](https://conversejs.org/).

It is built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/),
matching the technical documentation setup in [`converse.js/docs`](https://github.com/conversejs/converse.js/tree/master/docs).

## Project structure

```text
.
├── public/                 # Static assets served as-is (favicon, video clips & posters)
│   ├── favicon.ico
│   └── videos/
├── src/
│   ├── assets/             # Screenshots & logos, optimized at build time by Astro
│   ├── components/         # Hero.astro, Figure.astro, Video.astro, ConverseChat.astro, Footer.astro
│   ├── content/docs/       # User manual pages (Markdown/MDX)
│   │   ├── index.mdx
│   │   ├── access-the-chat.mdx
│   │   ├── logging-in.mdx
│   │   ├── first-message.mdx
│   │   ├── sending-messages.mdx
│   │   ├── reading-conversations.mdx
│   │   └── contacts.mdx
│   └── content.config.ts   # Starlight content collection configuration
├── astro.config.mjs        # Title, logo, sidebar, and `/manual/` base path
├── Makefile                # Convenience build targets (`make html`, `make dev`, `make serve`)
├── package.json
└── tsconfig.json
```

Pages are `.md` or `.mdx` files in `src/content/docs/`. Every page needs `title` and
`description` frontmatter, and must be listed in the `sidebar` array in `astro.config.mjs`.

## Development

Install the dependencies:

```bash
npm install
```

Run the development server with live reloading:

```bash
npm run dev
```

The site is served at http://localhost:4321/manual/.

Build for production:

```bash
npm run build
# or: make html
```

The static HTML files are generated in `dist/`. Please don't commit them.

## Live chat demo

`src/components/ConverseChat.astro` loads Converse from
[cdn.conversejs.org](https://cdn.conversejs.org) and starts it in overlay mode,
so readers can try out the manual on the page itself. It is included on the
introduction page (`src/content/docs/index.mdx`).

## License

The user manual documentation is released under the Creative Commons license
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode#languages).
