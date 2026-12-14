BEYONDVIEWS.CO.UK — SITE BUNDLE
================================

Files in this bundle:
1. index.html      - Main website (Hero, 7 Destination Hubs, Editor's Picks, R2 Photo Galleries, Playlists & 308-video archive with in-page video modal & photo lightbox).
2. galleries.js    - Easy-to-edit config file where you add your Cloudflare R2 photo filenames and captions, or customize the hero banner.
3. data.js         - Your complete 308-video & 33-playlist dataset (keeps index.html clean and easy to tweak).

HOW TO DEPLOY TO CLOUDFLARE:
1. Extract this ZIP into a folder on your computer (so index.html, galleries.js, and data.js sit together in the root of that folder).
2. In Cloudflare Dashboard -> Workers & Pages -> Create -> Upload static files (or your existing `beyondviews` project -> Create deployment), upload that folder and click Deploy.
3. Attach `beyondviews.co.uk` under Custom Domains / Domains & Routes.

HOW TO ADD PHOTOS FROM YOUR R2 BUCKET (`media.beyondviews.co.uk`):
1. In your Cloudflare R2 bucket `beyondviews`, upload web-sized photos into a folder such as `mauritius-2026/01.jpg`, `mauritius-2026/02.jpg`.
2. Open `galleries.js` in any text editor, find the matching trip (e.g. `mauritius-2026`), and list your filenames inside `photos: [...]`:
   photos: [
     { file: "01.jpg", caption: "Pereybere Beach at sunset" },
     { file: "02.jpg", caption: "Coastal road after rain" }
   ]
3. Re-upload the updated folder to Cloudflare Pages/Workers—your R2 photo thumbnails and full-screen lightbox will appear automatically!
