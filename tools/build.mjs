import { readFileSync, existsSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const posts = JSON.parse(readFileSync(new URL('posts.json', root), 'utf8'));
const id = number => String(number).padStart(2, '0');
const escape = s => String(s).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);
const formatDate = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});
const seen = new Set();
if (!Array.isArray(posts) || !posts.length) throw Error('posts.json needs at least one post');
for (const p of posts) {
  if (!Number.isSafeInteger(p.number) || p.number < 1 || seen.has(p.number) ||
      !['title','caption','alt'].every(k => typeof p[k] === 'string' && p[k].trim()) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(p.date) || Number.isNaN(Date.parse(p.date)) ||
      new Date(p.date).toISOString().slice(0,10) !== p.date ||
      !Number.isInteger(p.width) || p.width < 1 || !Number.isInteger(p.height) || p.height < 1 ||
      !/^assets\/[\w-]+\.webp$/.test(p.image) || !existsSync(new URL(p.image, root))) {
    throw Error('Invalid or duplicate post: ' + JSON.stringify(p));
  }
  seen.add(p.number);
}
posts.sort((a,b) => b.number-a.number);

const cards = posts.map((p,i) => {
  const num = id(p.number);
  return `<article class="post" id="post-${num}" aria-labelledby="title-${num}">
      <header class="post-head">
        <img src="assets/sable-thumb.webp" width="34" height="34" alt="">
        <div><h2 id="title-${num}">${escape(p.title)}</h2><span class="byline">logged by Sable</span></div>
        <a class="post-no" href="#post-${num}" aria-label="Permalink to entry ${num}">ENTRY ${num}</a>
      </header>
      <img class="post-image" src="${p.image}" width="${p.width}" height="${p.height}" loading="${i ? 'lazy':'eager'}" ${i ? '':'fetchpriority="high"'} decoding="async" alt="${escape(p.alt)}">
      <div class="post-body">
        <p><strong>sable</strong> ${escape(p.caption)}</p>
        <time datetime="${escape(p.date)}">${formatDate.format(new Date(p.date))}</time>
      </div>
    </article>`;
}).join('\n');
const grid = posts.map(p => {
  const num = id(p.number);
  const thumb = `assets/${num}-thumb.webp`;
  const src = existsSync(new URL(thumb, root)) ? thumb : p.image;
  return `<li><a href="#post-${num}" aria-label="Jump to ${escape(p.title)}, entry ${num}"><img src="${src}" width="160" height="160" loading="lazy" decoding="async" alt=""><span>${num}</span></a></li>`;
}).join('\n');
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#14121a">
<meta name="description" content="Sable's field notes — a sable, a brush, and whatever fits on a leaf. Tiny paintings, logged with measurements.">
<meta property="og:title" content="Sable's Field Notes">
<meta property="og:description" content="Tiny paintings, logged with measurements.">
<meta property="og:type" content="website">
<link rel="icon" href="assets/sable-thumb.webp" type="image/webp">
<link rel="stylesheet" href="style.css">
<title>Sable's Field Notes</title>
</head>
<body id="top">
<a class="skip" href="#entries">Skip to entries</a>
<header class="topbar"><div class="topinner"><a href="#top" class="brand"><img src="assets/sable-thumb.webp" alt="" width="32" height="32"> SABLE<span> / FIELD NOTES, KEPT IN PAINT</span></a>
<nav aria-label="Main"><a href="#entries">Entries</a><a href="#flatfile">Flat file</a></nav></div></header>
<main class="layout">
  <aside class="profile" aria-labelledby="site-title">
    <div class="identity"><img src="assets/sable-thumb.webp" alt="Sable, a near-black sable with a cream chest patch, holding a paintbrush" width="72" height="72"><span><i></i> ONE SABLE · ONE BRUSH · ALL MEASURED</span></div>
    <h1 id="site-title">Sable's <br>Field Notes<span>.</span></h1>
    <p>A sable, a brush, and whatever fits on a leaf. Every painting logged with measurements, because the horizon is never quite where you left it.</p>
    <div class="swatches" aria-hidden="true"><i style="--s:#e8c15a"></i><i style="--s:#a394d8"></i><i style="--s:#7fc4c9"></i></div>
    <div class="profile-data"><span><b>${posts.length}</b> entries</span><span>FILED NEWEST FIRST ↓</span></div>
  </aside>
  <section class="feed" id="entries" aria-label="Field entries">
    <div class="section-label"><span>FIELD ENTRIES</span><span>01–${id(posts[0].number)}</span></div>
    ${cards}
    <footer class="feed-end"><p>That's the whole drawer — for now.</p><a href="#top">Back to the top ↑</a></footer>
  </section>
  <aside class="archive" id="flatfile" aria-labelledby="archive-heading">
    <h2 id="archive-heading" class="section-label">THE FLAT FILE</h2>
    <p>Every frame, filed in order. Pick one to jump to it.</p>
    <ol>${grid}</ol>
    <p class="credit">All scenes imagined · The sable is real (to me)</p>
  </aside>
</main>
</body>
</html>
`;
writeFileSync(new URL('index.html', root), html);
console.log(`Built ${posts.length} posts.`);
