# Heirloom podcast website

Static one-page site (`index.html`, no build step) for Heirloom, the podcast Iris Fu and Nami Lindquist host.

- Podcast context (vision, guests, decisions) lives in Iris's private brain repo: `/Users/irisfu/my-personal-brain/projects/podcast-with-nami.md`. Read it for context; log meaningful podcast decisions back there.
- Look: Silicon Valley tech podcast (think Colossus, Acquired), not an AI startup and not themed. White and black, Instrument Serif headlines, Inter for UI, episode- and video-first. No gradients, eyebrow labels, filler subtitles or "a podcast with..." lines.
- Preview: `python3 -m http.server 8765` in this folder.
- Email signup: both forms post to Kit form "Heirloom website" (id 10257892) via `KIT.action` at the bottom of index.html. Double opt-in is on (new signups show as Unconfirmed until they click the email).
- Not wired yet: listen links, host photos.
