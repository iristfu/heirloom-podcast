# Heirloom podcast website

Static one-page site (`index.html`, no build step), hosted on GitHub Pages from `main` at **https://heirloompod.com** (custom domain set by the `CNAME` file; DNS in Iris's Cloudflare: four A records to GitHub Pages' 185.199.108-111.153 and `www` CNAME to iristfu.github.io, all DNS only). The old iristfu.github.io/heirloom-podcast URL redirects there. Use heirloompod.com in every absolute link.

- Look: Silicon Valley tech podcast (think Colossus, Acquired), not an AI startup and not themed. White and black, with the heirloom tomato (`brand/tomato.svg`) as the logo mark and the only color (Iris, 2026-12-06), Instrument Serif headlines, Inter for UI, episode- and video-first. No gradients, eyebrow labels, filler subtitles or "a podcast with..." lines.
- Email signup: both forms post to a Kit form via `KIT.action` at the bottom of index.html. Double opt-in is on.
- Preview locally: `python3 -m http.server 8765` in this folder.
- Wired: YouTube (@listenheirloom), X and Instagram (@heirloompod) in the footer and hero. Not wired yet: Spotify and Apple links (show not public yet), TikTok, host photos.
- Brand images in `brand/` (tomato set, from Iris's designer files): podcast cover (3000², for Spotify/Apple; `cover-1200.jpg` is the site copy), profile avatar (tomato alone, used on every platform), YouTube banner, X header, link-preview image (og), favicon, `tomato.svg` mark. Every platform uses these files. `make_brand.js` and `brand/logo/` are the older wordmark-only and pea-pod drafts: don't regenerate over the tomato set.
