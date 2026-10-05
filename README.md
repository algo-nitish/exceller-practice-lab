# Exceller Practice Lab

A browser-based practice app for preparing for the Capgemini Exceller assessment. It combines timed multiple-choice drills, debugging exercises, AI-assisted coding practice, and cognitive challenges in one responsive interface.

## Practice modules

- **359 MCQs** across AI literacy, programming logic, data structures and algorithms, software and data, modern engineering, and logical reasoning.
- **39 debugging patterns** covering trees, graphs, dynamic programming, searching, sorting, heaps, and common implementation errors.
- **22 coding challenges** with Java and C++ reference solutions, including trees, graphs, Fenwick trees, union-find, heaps, and dynamic programming.
- **Cognitive practice:** route planning, a paced grid-memory challenge, logical reasoning, and 50 behavioral prompts.
- **One-click practice sets** drawn from the selected question-bank filters.

## Run locally

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
```

The static files are written to `dist/`.

## Free deployment with Cloudflare Pages

The GitHub repository can stay private while Cloudflare Pages builds and serves the static app. Connect the GitHub repository to Cloudflare Pages and grant the Cloudflare GitHub app access to this repository. Configure:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | repository root |

Cloudflare Pages will build and deploy each push to `main`. Its free plan currently allows 500 builds per month, up to 20,000 site files, and a maximum 25 MiB per individual asset. The `*.pages.dev` site is public by default even while the source repository remains private, so do not store secrets or private assessment materials in the app. Cloudflare supports private and public GitHub repositories ([Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/), [Git provider setup](https://developers.cloudflare.com/learning-paths/personal-website/pages-setup/connect-git-pages/), [Pages limits](https://developers.cloudflare.com/pages/platform/limits/)).

## Data and limitations

This is a static client-side app. Practice progress and behavioral responses are kept in the visitor's browser; there is no shared account or server database. The coding assistant is a guided local practice coach with curated references. It does not call a live AI model or compile arbitrary code, so learners should run their own drafts in an authorized compiler.

This is an independent study resource based on the supplied assessment framework. It is not an official assessment product and is not affiliated with or endorsed by Capgemini or Aon.
