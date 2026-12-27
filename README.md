# Wedding invitation

A lightweight, static wedding invitation designed to publish with GitHub Pages.

## Personalize it

Open `index.html` and replace the sample names and event details:

- `Amina` and `Adam`: both names wherever they appear
- `18 September 2027`, `4:30 in the afternoon`, and the pavilion address
- The Google Maps URL on the `FIND US ON THE MAP` link (use a directions/share link for your venue)
- The RSVP deadline and `hello@example.com` email address
- The opening page title and romantic story, if you want different wording

The Quran quotation is from Surah An-Naba (78:8). You can replace it with the verse and translation your family prefers.

## Add your meeting video

Create an `assets` folder beside `index.html` and put your short MP4 there as `meet-cute.mp4`. The opening video plays muted and advances to the invitation when it finishes. Until the video is added, the illustrated scene appears and the invitation opens automatically after a short pause. Visitors can also use **Open our invitation**.

## Publish with GitHub Pages

Commit and push the project to a GitHub repository. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose your publishing branch and the `/ (root)` folder, then save. GitHub Pages will serve `index.html` from the repository root.

The typefaces load from Google Fonts. The invitation itself remains usable if the fonts cannot load.
