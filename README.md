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
