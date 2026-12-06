# Heirloom podcast website

Static one-page site (`index.html`, no build step), hosted on GitHub Pages from `main`.

- Look: Silicon Valley tech podcast (think Colossus, Acquired), not an AI startup and not themed. White and black, Instrument Serif headlines, Inter for UI, episode- and video-first. No gradients, eyebrow labels, filler subtitles or "a podcast with..." lines.
- Email signup: both forms post to a Kit form via `KIT.action` at the bottom of index.html. Double opt-in is on.
- Preview locally: `python3 -m http.server 8765` in this folder.
- Not wired yet: listen links, host photos.
- Brand images in `brand/`: podcast cover (3000², for Spotify/Apple), profile avatar, YouTube banner, X header, link-preview image (og). Regenerate with `node brand/make_brand.js <fonts-dir> brand` (fonts-dir = unpacked `@fontsource/instrument-serif` and `@fontsource/inter` from `npm pack`).
