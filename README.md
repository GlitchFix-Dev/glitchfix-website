# glitchfix-website
Glitchfix's landing page - a place for builder to create, learn and showcase awesome stuff.

## The site

A Next.js app (App Router, plain JavaScript):

- `app/page.js` is the whole landing page. The links and the dates are constants at the top. Dates stay TBD until enough people sign up; seat availability is tracked on Hop.
- `app/globals.css` holds the styles and the GlitchFix palette.
- `app/layout.js` loads the fonts (self-hosted at build time by `next/font`, so visitors never call Google) and the effects script.
- `public/spellcasts.js` adds the micro-effects. It's a copy of Spellcasts v1.1, recoloured to the GlitchFix lime and pink. Effects go on clickable things only, via `data-spell` (on click) and `data-spell-hover` (on hover). The comment at the top of the file lists every spell. Visitors who turn on reduced motion get no effects.

## Running it locally

This project uses **pnpm**, not npm. `pnpm-workspace.yaml` only installs package versions that have been public for at least 7 days.

```sh
pnpm install
pnpm dev
```

Then open http://localhost:4396.

## Deploying

Vercel (team `glitchfix`, project `glitchfix`) deploys `main` to [glitchfix.dev](https://glitchfix.dev). It picks up Next.js automatically from `package.json`.

Vercel only deploys a commit whose **author** is a member of the Vercel team, so commits in this repo are authored as `TrustyDev-76`. Set this in the repo itself, not globally:

```sh
git config user.name "TrustyDev-76"
git config user.email "dev@trustybits.com"
```

Pushes and pull requests go through your own `gh auth login` account.

- Never push directly to `main`. Open a pull request for every change.
- Merge with **Rebase and merge**, or merge locally as TrustyDev-76. Don't use Squash: it makes the merging account the author of the tip commit, and Vercel then skips the deploy.
