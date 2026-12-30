# Amjad Hossain portfolio

Static Astro portfolio for [amjadhossainrahat.github.io](https://amjadhossainrahat.github.io/).

## Local setup

Use Node from `.node-version` and Yarn from `package.json`. Install Corepack separately if your Node installation does not provide it.

```sh
corepack enable
yarn install --immutable
yarn dev
```

Use `yarn build` and `yarn preview` for the production preview at [localhost:4321](http://localhost:4321/). For the complete quality suite:

```sh
yarn playwright install chromium firefox webkit
yarn check
yarn npm audit --all --recursive --severity moderate
```

Run `yarn test:perf` with the production preview running. It records three Lighthouse runs per device profile and route in `.lhci/`, using the mobile and desktop presets. It checks median scores and Core Web Vitals lab measurements for Home, Work, the featured case study, the decision lab, and Writing. Lighthouse TBT is a lab measurement. Field INP requires real-user data.

## Content and release

Edit collection entries under `src/content` and profile/navigation data in `src/data/portfolio.ts`. See [content inventory](docs/content-inventory.md) and [asset inventory](docs/asset-inventory.md).

The existing root files retain the previous branch-hosted site until the owner changes the Pages deployment source. Pull requests run read-only checks. The publishing job runs only after a successful verification on a manual dispatch from the default branch with `publish` selected.

To release, merge the reviewed code and select **GitHub Actions** in **Settings → Pages → Build and deployment → Source**. From **Actions → Portfolio quality and Pages**, run the workflow on the default branch with **Publish the verified build to GitHub Pages** checked. It publishes only `dist/` and then checks the exact release SHA, deep links, crawler files, and public Open Graph and Twitter image bytes. Once the job succeeds, use LinkedIn Post Inspector to refresh the share card. Platform cache refresh is separate from serving the image.

To roll back, redeploy a previous verified artifact or restore the former branch source. The last pre-redesign Pages deployment was `565e212` on `main`. Dependabot proposes weekly Yarn and GitHub Actions updates for review through the same quality gates.

Analytics is disabled. Public contact links are GitHub and LinkedIn.
