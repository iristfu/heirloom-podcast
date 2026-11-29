# Heirloom podcast website

Static one-page site (`index.html`, no build step) for Heirloom, the podcast Iris Fu and Nami Lindquist host.

- Podcast context (vision, guests, decisions) lives in Iris's private brain repo: `/Users/irisfu/my-personal-brain/projects/podcast-with-nami.md`. Read it for context; log meaningful podcast decisions back there.
- Look: white, near-black, Geist type, one soft pastel gradient. Keep it clean and restrained. No eyebrow labels, filler subtitles or decorative copy.
- Preview: `python3 -m http.server 8765` in this folder.
- Email signup: both forms post to a Kit form; set `KIT.action` (and `KIT.field`) in the script at the bottom of index.html from Kit's HTML embed code.
- Not wired yet: listen links, host photos.
