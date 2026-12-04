# Suhail Khan – Portfolio (GitHub Pages)

Pure HTML/CSS/JS. No build step, no backend.

## Edit content (all in `js/script.js`, top "EDIT YOUR CONTENT HERE")
- **Profile photo:** replace `assets/images/profile.jpg` (square image works best).
- **Award photos:** replace `assets/images/awards/award-1.jpg` and `award-2.jpg`; edit captions in the `AWARDS` array.
- **Certificates:** put image in `assets/images/certificates/`, add a line to `CERTS`.
- **Customer reviews:** edit the `REVIEWS` array with REAL feedback only: `{name:'..',text:'..',project:'..'}` (remove `ph:1`).
- **Projects:** add an object to `PROJECTS`; put screenshots in `assets/images/projects/` (replace the placeholder images).
- **Social links:** edit the three links in the Contact section of `index.html`; set the canonical URL in `<head>`.

## Publish on GitHub Pages
1. github.com → New repository (e.g. `suhail-portfolio`), Public.
2. Add file → Upload files → drag the CONTENTS of this folder (index.html, css, js, assets, README.md) → Commit.
3. Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.
4. After 1–2 minutes the site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.
