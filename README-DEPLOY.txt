Antony's Web & Marketing - cinematic website update
====================================================

DEPLOY (GitHub Pages)
1. Open your website's GitHub repository.
2. Upload everything in this ZIP to the repository root (Add file > Upload files),
   replacing index.html. Keep folder names exactly: assets/, work/, industries/.
3. Commit. GitHub Pages republishes in a minute or two.
   DNS, custom domain and SSL are untouched. CNAME holds the same domain
   you use today (antonysweb.co.in), so nothing changes there.

WHAT'S NEW
- assets/site.css     All new styles (intro, hero, industries, festive, portals)
- assets/intro.js     Opening animation (once per browser session, Skip button, Esc)
- assets/fx.js        Hero particles, parallax, 3D hover, scroll reveals
- assets/festive.js   Snow, stars, header lights (Christmas & New Year 2027 only)
- assets/chat.js      Website chat assistant (runs in the browser, no server needed)
- industries/         Industry photos (Play School photos are your own; the rest
                      are free-licence Unsplash photos)

EASY EDITS
- Festive dates: index.html <head>, FEST_START / FEST_END. After 6 Jan 2027 the
  festive look switches off by itself.
- Festive offer text: search index.html for "Christmas &amp; New Year 2027 offer".
- Chat answers: assets/chat.js, the KB list near the top.
- Reviews: index.html, section "What our clients say" - copy the commented example card
  and fill in a real review. Cards appear automatically once one is added.
- Hero device screens: screens/ (cropped from your portfolio images in work/).
- Prices: index.html Packages section, plus the "price" answer in assets/chat.js.

PREVIEW SWITCHES (add to the URL)
- ?intro=1 replays the intro   - ?festive=1 / ?festive=0 forces the festive look on or off
