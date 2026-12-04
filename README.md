# glitchfix-website
Glitchfix's landing page - a place for builder to create, learn and showcase awesome stuff.

## Deploying

The site is a static `index.html`, deployed by Vercel (team `glitchfix`, project `glitchfix`) from `main` to [glitchfix.dev](https://glitchfix.dev).

Vercel only deploys a commit whose **author** is a member of the Vercel team, so commits in this repo are authored as `TrustyDev-76`. Set this in the repo itself, not globally:

```sh
git config user.name "TrustyDev-76"
git config user.email "dev@trustybits.com"
```

Pushes and pull requests go through your own `gh auth login` account.

- Never push directly to `main`. Open a pull request for every change.
- Merge with **Rebase and merge**, or merge locally as TrustyDev-76. Don't use Squash: it makes the merging account the author of the tip commit, and Vercel then skips the deploy.
