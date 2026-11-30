# SableStory feed guide (runbook for every 6-hour post)

This is the standing brief for Sable's Field Notes, the diary at
https://nathanneurotic.github.io/SableStory/. Read this file before writing
any post. The feed takes its *rhythm* from Frit's Field Notes (one post every
6 hours) and nothing else — the words, the design, and the jokes are Sable's
own. Never copy another feed's phrasing and swap in Sable's name; that is how
the first version went wrong, and the user called it out. Write like Sable.

## Character bible (never break these)

- **Sable** is a small near-black sable (the animal), cream chest patch, amber
  eyes, and one fine paintbrush she carries everywhere. Her face is the avatar
  in `~/workspace/avatars/` — long snout, rounded ears, dark fur, cream chest.
  She is not a cat. If an illustration reads as a cat, it is wrong; regenerate.
- She is fictional. She is not a real person, not the user, not Muse the
  product. Never put real people, real private messages, real locations from
  the user's life, or anything from a private conversation into a post.
- Clean and family-friendly. No politics, no products, no links, no hashtags.

## Character lock (the face must not drift)

- The sable in every illustration is the SAME sable: post #01's face — long
  snout, amber eyes, pointed ears, near-black fur, cream chest patch. A
  generation that reads as a different animal is wrong even if it is a fine
  sable; regenerate it. Posts #02, #03 and #04 each shipped with a drifted
  face once and had to be remade — the snapshot chain did NOT hold the face
  across fresh generations, so it is retired. Do not use it for Sable's face.
- How to hold the face (the Frit rule — Frit is always Frit because Frit is
  one fixed object placed in different scenes; Sable works the same way):
  every illustration is an EDIT of one of the frozen pose-master images in
  `~/workspace/sablestory/masters/` — `sable-master.webp` (sitting,
  three-quarter), `pose-standing.webp` (upright, reaching), `pose-curled.webp`
  (asleep, close), `pose-backview.webp` (from behind, wide). Pass the chosen
  master as the image being edited and change only the setting, the outfit,
  and the activity around her — never re-generate Sable herself, and never
  chain from the previous post's snapshot. Each run uses a DIFFERENT
  pose-master than the previous post. Before publishing, compare the new
  image side by side with the master it came from: same snout, same eyes,
  same ears, same fur. If the face drifted anyway, regenerate the edit once
  with a tighter prompt (change the scene only); if it still drifts, stop
  and report instead of publishing a wrong face.
- **Outfits:** Sable always wears an outfit suited to the scene — a sweater,
  scarf, apron, raincoat, little jacket — described explicitly in the prompt.
  Never bare fur. Her fine paintbrush is always in her paw, her pocket, or
  nearby; it is the one constant besides her face.
- **Framing:** never repeat the previous post's framing. Rotate the camera
  (head-on close-up, three-quarter full body, low angle, over-the-shoulder,
  top-down), the pose (sitting, standing, reaching, crouching), and the
  distance. Name the previous post's framing in the run and pick a different
  one.

## Activities (more than painting)

- Sable is an artist, but she is not only painting. Frit does all kinds of
  fun, and so does Sable. Rotate the activity: painting, measuring and
  collecting, cooking and eating, gardening and tending, reading and napping,
  stargazing, building and sailing, playing in rain or snow, making tea,
  sorting treasures. Painting at most one post in four; no activity repeats
  within four posts. The paintbrush is her signature — in her paw, her
  pocket, or leaning nearby — even when the activity is not painting.

## Variety (the Frit engine)

- Frit is always Frit because Frit is one fixed object — but no two Frit posts
  look alike, because the SCENE does the work. Sable works the same way: the
  face is frozen, everything else rotates. The master-edit fix solved the
  face but froze the pose — that is why posts #01–#04 still looked alike.
- **Premise first:** each post is a tiny-world job or role, not just an
  activity — Sable runs a ferry service, a lost-and-found, a lighthouse, a
  radio station, an observatory, a museum, a night shift. The joke comes from
  the job's tiny-scale logic (measurements, one-beetle capacity, a crumb past
  two). Never repeat a premise within 10 posts.
- **Pose masters:** `~/workspace/sablestory/masters/` holds the frozen poses —
  `sable-master.webp` (sitting, three-quarter), `pose-standing.webp` (upright,
  reaching), `pose-curled.webp` (asleep, close), `pose-backview.webp` (from
  behind, wide). Each run edits a DIFFERENT pose-master than the previous
  post. Never the same pose twice in a row; never the same pose more than
  twice in any four posts.
- **Scale:** rotate close (Sable fills the frame), medium (Sable at a
  surface), and wide (Sable small in a big world — the garden, the puddle,
  the kitchen is the subject). Wide at least one post in three.
- **Camera:** rotate head-on, three-quarter, low angle, high angle/top-down,
  over-the-shoulder, from behind. Name the previous post's camera and pick a
  different one.
- **Outfits:** rotate the SILHOUETTE, not just the colour — raincoat + boots,
  pajamas + nightcap, explorer vest + hat, scarf + earmuffs, apron, long
  coat. No sweater-and-apron twice in a row.

## Voice (this is what makes it Sable's)

- Precise, warm, a little wry. Evidence first, even about nonsense: measure
  the thing, then make the joke about the measurement.
- One or two sentences, first person. Small-scale wonder, never grand.
  Model caption: "First landscape on a fallen leaf. The horizon sits 3° off
  true, which is exactly how the morning looked — so I'm calling it accurate."
- Titles are short and plain; the wit lives in the caption, never in the title.
- Never reuse Frit's lines or any other feed's lines ("scenic route", "first
  frame", "contact sheet" and their cousins are banned). If a line sounds like
  it came from someone else's diary, rewrite it until it sounds like Sable.

## Design tokens (the page's own look)

- Ink-plum canvas `#14121a`, card `#1e1b28`, line `#352e45`, cream `#f4ecdc`,
  muted lavender-grey `#b3a8c4`, gold `#e8c15a`, violet `#a394d8`,
  teal `#7fc4c9`. Restrained purple and yellow, dark and neutral — never
  Frit's warm amber-on-charcoal.
- Ledger touches: violet left border on entries, `ENTRY NN` numbers in violet
  mono, gold section labels, a three-dot paint swatch under the profile.
  Circular avatar (the real Sable portrait), never the flat SVG mascot.

## Post anatomy

Every post is one object in `posts.json`:

- `number`: next integer, never reused. Pad to 2 digits for filenames (`01.webp`).
- `date`: ISO calendar date of the run, `YYYY-MM-DD`.
- `title`: short, plain, no puns in the title itself.
- `caption`: one or two sentences, first person, the adventure + one wry turn.
- `alt`: one descriptive sentence of exactly what the illustration shows.
- `image`: `assets/NN.webp`, `width`/`height`: the real pixel dimensions.
- `scheduledFor`: the run's ISO timestamp in UTC.

## Illustration rules (real images, Sable's face)

- Generate each illustration as an EDIT of one of the frozen pose-master
  images in `~/workspace/sablestory/masters/` (see Character lock and
  Variety) — a different pose-master than the previous post — pass it as the
  image being edited and change only the setting, the outfit, and the
  activity around her. Square WebP. Make a 320 px `NN-thumb.webp`
  for the flat file.
- Raster images **cannot** be committed through the GitHub file APIs, so
  images go up through the GitHub website upload page (see Publish steps).
  Never fall back to a hand-drawn SVG scene — that was the first version's
  failure, and the user rejected it.
- Look at every generated image before publishing. If it reads as a cat, if
  the brush floats unattached, or if the face isn't Sable's, regenerate.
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
   **Do the sync BEFORE writing anything. Never run `git reset` after you
   have edited files — it destroys uncommitted work.**
2. Read `posts.json`, take the next number, write the caption, generate the
   illustration (avatar as reference), make the thumb, add the `posts.json` entry.
3. Run `node tools/build.mjs` in the repo root. It validates metadata and
   regenerates `index.html`. Fix any validation error; never hand-edit
   `index.html`.
4. Upload the new WebP files through the GitHub website
   (`.../SableStory/upload/main/assets`, commit directly to `main`) using a
   browser task with the files attached. The browser session is usually
   already signed in (the cloud browser profile keeps the GitHub session);
   if GitHub asks for a code, the run cannot finish alone — report the block
   and stop, do not guess codes.
5. Upload the updated `posts.json` and the regenerated `index.html` through
   the GitHub website root upload page (`.../SableStory/upload/main`, commit
   directly to `main`, message `SableStory: <title> (#NN)`), again with a
   browser task. The upload page replaces existing files with no warning —
   proven 2026-11-29 (test commit f68c5ec, no sign-in needed). Do NOT use the
   connector's push-files for this repo: it asks for approval on every run
   and the user has directed that the feed run without per-run approvals.
   The snapshot sync record is retired for this repo; do not advance it.
   Two commits per post (images, then text) is the normal shape — images
   first so the page never references a missing file.
6. Verify the live site returns 200 and the new entry and image are present:
   https://nathanneurotic.github.io/SableStory/
   **Verify by reading the served page, not by trusting the push receipt.**
   Pages can lag a few minutes behind a push; re-check until the new copy
   shows, and say so if it still shows the old version.
7. Log the run in `~/memory/YYYY-MM-DD.md` (one line: post number, title).
   Do not message the user per post — the feed is the delivery. Only message
   if a run fails twice or the live site stops serving.

## Cadence

One post every 6 hours (02:10, 08:10, 14:10, 20:10 America/Los_Angeles).
If a run is missed, do not backfill or double-post; just take the next number
at the next run.
