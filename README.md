# Wedding invitation

A lightweight, static wedding invitation designed to publish with GitHub Pages.

## Personalize it

Open `index.html` to personalize the invitation. The current design follows the supplied reference and uses the details shown in it:

- Omar and Maha
- Wednesday, 31 March 2027, 7:00–11:00 PM
- White Plaza, Egyptian Shooting Club, Katameya
- The Google Maps URL on the `FIND THE VENUE` link
- The opening page title and romantic story, if you want different wording

The Arabic verse and English translation are Surah An-Naba (78:8).

## Add your meeting video

Create an `assets` folder beside `index.html` and put your short MP4 there as `meet-cute.mp4`. The opening video plays muted and advances to the invitation when it finishes. Until the video is added, the illustrated scene appears and the invitation opens automatically after a short pause. Visitors can also use **Open our invitation**.

## Publish with GitHub Pages

Commit and push the project to a GitHub repository. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose your publishing branch and the `/ (root)` folder, then save. GitHub Pages will serve `index.html` from the repository root.

The typefaces load from Google Fonts. The invitation itself remains usable if the fonts cannot load.
