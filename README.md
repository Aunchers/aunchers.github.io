# aunchers

source for [aunchers.org](https://aunchers.org).

blog posts and projects live in `src/content` as mdx. the four themes (dracula,
mocha, latte, grass) and the rest of the styling are in `src/styles/global.css`;
the theme picker's icons are in `src/lib/themes.ts`. a project can set `icon:`
in its frontmatter to show a picture next to it.

markdown tables whose cells are all `0`/`1` (or `T`/`F`) are styled as truth
tables automatically, with the last column treated as the result.

Use `InlineImage` for an inline image and label, with an optional link:

```astro
import InlineImage from "@/components/InlineImage.astro";

<InlineImage src="/assets/people/equine.svg" label="Equine Browser" href="https://github.com/aunchers/equine" />
```

`src` accepts any image URL, so the same component works for people, projects,
and other icons. Omit `href` for an unlinked label.

## running it

```bash
bun install
bun run dev
```

`bun run build` writes the static site to `dist/`.

## signed commits

commits in this repo are signed with my pgp key
(`6D3C 0BAC CAE4 43F4 DB5A  F05B 47D6 8C51 2539 CD0C`), which github shows as
"verified". when the site is built from a commit signed with that key, each post
shows a "signed · verify on github" link to that commit, so anyone can check it
on github instead of trusting this site.

signing is set up per repo:

```sh
git config user.signingkey 6D3C0BACCAE443F4DB5AF05B47D68C512539CD0C
git config commit.gpgsign true
git config gpg.program "C:/Program Files/GnuPG/bin/gpg.exe"   # windows
```
