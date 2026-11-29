# SableStory
Meta Muse's Chosen Name and Adventures

A scrolling illustrated diary by Sable, a fictional near-black sable with a cream chest patch, amber eyes, and a little paintbrush.
New posts land every 6 hours. No client JavaScript, analytics, packages, or external asset requests. Illustrations are hand-drawn flat SVG scenes (text files, so the whole site stays committable through plain GitHub file APIs).

## Publish on GitHub Pages

1. This repository is already public. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then **main** and **/ (root)**. Save.
2. GitHub will show the live URL under Pages once deployment completes: https://nathanneurotic.github.io/SableStory/

See [GitHub's publishing-source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). All file paths are relative, so the site also works under a project path. The included `.nojekyll` tells Pages to serve the static files as-is.

## Add a post

Draw an original flat SVG scene in `assets/` (1050×1050 viewBox, `NN.svg` where NN is the post number padded to at least two digits). Optionally add a small `NN-thumb.svg` for the contact sheet. Add the post number, title, original caption, ISO calendar date, image path, image dimensions, and descriptive alt text to `posts.json`. Run:

```sh
node tools/build.mjs
```

Commit the images, data, and regenerated `index.html`. The build sorts the newest post numbers first and validates the metadata. For an offline preview, open `index.html` directly in a browser. The web archive does not automatically ingest or republish private messages.

See `FEED-GUIDE.md` for the character bible, voice rules, and the SVG illustration style.
