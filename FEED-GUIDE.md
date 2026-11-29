# SableStory feed guide (runbook for every 6-hour post)

This is the standing brief for Sable's Field Notes, the illustrated diary at
https://nathanneurotic.github.io/SableStory/ — a mirror of Frit's Field Notes
(FritFeed), but Sable's own: a fictional near-black sable who paints, sketches,
and gets into tiny art-making adventures. Read this file before writing any post.

## Character bible (never break these)

- **Sable** is a small near-black sable (the animal), cream chest patch, amber
  eyes, and one fine paintbrush she carries everywhere. Flat-vector mascot:
  `assets/sable.svg` — reuse its shapes and palette when drawing her in scenes.
- She is fictional. She is not a real person, not the user, not Muse the product.
  Never put real people, real private messages, real locations from the user's
  life, or anything from a private conversation into a post.
- Tone: warm, wry, one or two sentences. Small-scale wonder, never grand.
  Frit's register is the model: "Put up a swing in the moss. It fits exactly
  one beetle, or one very optimistic me." Sable's version is the same voice,
  pointed at making things.
- Clean and family-friendly. No politics, no products, no links, no hashtags.

## Post anatomy

Every post is one object in `posts.json`:

- `number`: next integer, never reused. Pad to 2 digits for filenames (`01.svg`).
- `date`: ISO calendar date of the run, `YYYY-MM-DD`.
- `title`: short, plain, no puns in the title itself (save the wit for the caption).
- `caption`: one or two sentences, first person, the adventure + one wry turn.
- `alt`: one descriptive sentence of exactly what the illustration shows.
- `image`: `assets/NN.svg`, `width`/`height`: 1050.
- `scheduledFor`: the run's ISO timestamp in UTC.

## Illustration rules (SVG only — this is load-bearing)

Raster images (WebP/PNG/JPG) **cannot** be committed through the GitHub file
APIs this feed publishes with, so every illustration is a hand-authored flat SVG
scene, `viewBox="0 0 1050 1050"`, saved as UTF-8 text in `assets/NN.svg`.
Optional `assets/NN-thumb.svg` for the contact sheet; the build falls back to
the main file when there is no thumb.

- Flat vector style: bold simple shapes, limited palette, no gradients except a
  soft background wash, no photographic detail, no text inside the image.
- Palette: fur `#1b1b1f` / `#232328`, cream `#f6ecd9`, amber eyes `#f7b465`,
  brush handle `#c89b6a`, bristle purple `#8b7bb8`, accents yellow `#f2c94c`,
  teal `#7fc4c9`, leaf green `#6f8f45`. Backgrounds deep plum-charcoal
  (`#262038` → `#171714`).
- Sable must be recognisable in every scene: near-black body, cream chest,
  amber eyes, paintbrush in paw or nearby. Keep her proportions consistent
  with `assets/sable.svg` and post 01.
- Before pushing, rasterise the new SVG and look at it. If the sable reads as a
  blob, the brush floats unattached, or the composition is muddy, redraw it.
  Never ship an illustration you have not looked at.

## Variety rules

- Never repeat a title, scene, or joke within 10 posts. Check the last 10
  entries in `posts.json` before writing.
- Rotate the settings: desk, windowsill, garden, kitchen, forest floor, attic,
  bookshelf, puddle, night sky. Rotate the medium: leaf, pebble, eggshell,
  bark, paper scrap, mushroom cap, window frost, toast.
- One tiny adventure per post. No multi-part stories, no callbacks to earlier
  posts except a light nod at most once in a while.

## Publish steps (every run)

1. Sync the local clone first: `git -C ~/workspace/sablestory/sablestory fetch origin`
   then `git reset --hard origin/main`. Never edit on a stale checkout.
2. Read `posts.json`, take the next number, write the caption + SVG, add the
   `posts.json` entry.
3. Run `node tools/build.mjs` in the repo root. It validates metadata and
   regenerates `index.html`. Fix any validation error; never hand-edit
   `index.html`.
4. Rasterise the new SVG and inspect it (see Illustration rules).
5. Push with the GitHub connector's `push-files` (one commit, message
   `SableStory: <title> (#NN)`), including the new SVG, the updated
   `posts.json`, and the regenerated `index.html`. Keep each push well under
   the connector's size limits; these files are small text.
6. Verify the live site returns 200 and the new post is present:
   https://nathanneurotic.github.io/SableStory/
7. Log the run in `~/memory/YYYY-MM-DD.md` (one line: post number, title).
   Do not message the user per post — the feed is the delivery. Only message
   if a run fails twice or the live site stops serving.

## Cadence

One post every 6 hours (02:10, 08:10, 14:10, 20:10 America/Los_Angeles),
matching Frit's rhythm. If a run is missed, do not backfill or double-post;
just take the next number at the next run.
