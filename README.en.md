# Columbina Astro

[中文文档 and previews](README.md)

A Chinese-language blog theme built on [Firefly](https://github.com/CuteLeaf/Firefly) and [Fuwari](https://github.com/saicaca/fuwari). The navigation theme switch selects dawn, moonlight, or the system preference.

Use Node.js 24 and pnpm 12.23.0. Run `pnpm install --frozen-lockfile`, then `pnpm dev`. Run `pnpm build` and `pnpm preview` to test the static site and search index.

Set your URL in `src/config/siteConfig.ts`, edit `src/config/profileConfig.ts`, and replace the examples under `src/content`. Keep the two image paths in the Chinese guide when replacing banners. Theme styles live in `src/styles/columbina.css`.

For root-level GitHub Pages hosting, clone only the `theme` branch as shown above in the Chinese guide, rename the local branch to `main`, create a new `username.github.io` repository, select GitHub Actions in Settings → Pages, enable workflows and push to `main`. The deployment workflow skips the theme repository.

Code uses the [MIT license](LICENSE). This unofficial fan theme includes AI-generated Columbina artwork. Character designs, third-party images, fonts and music remain subject to their respective rights. Review or replace these assets before publishing.
