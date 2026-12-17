# Wye Yern website

Personal site for Wye Yern (@wyeyern). Plain HTML and CSS, no build step, hosted on Vercel.

## What's in here

```
index.html      homepage: intro, moving reel strip, work cards, brand band, contact
about.html      the full About Me
work/           one page per project (soft-launch.html, tour-capture.html and so on)
styles.css      all the styling, shared by every page
404.html        the "page not found" page (Vercel shows it for any missing URL)
fonts/          Allo by Josh Puckett (free, SIL Open Font License, see fonts/OFL.txt)
                Allo-site.woff2 is the one the site loads: trimmed to the characters
                and weights the site uses. AlloVariable.woff2 is the full original
images/         photos used on the site
images/share/   the preview cards shown when a page is shared on LinkedIn, iMessage and so on
media/          video files (intro.mp4 is the one-minute intro on the homepage and About page)
favicon.*       browser-tab icons
sitemap.xml     list of pages for search engines (update it when you add a page)
vercel.json     Vercel settings (clean URLs, image caching)
```

## Editing

Open the files in any editor (VS Code is easiest). To preview, double-click `index.html` to open it in your browser, then refresh after each change.

Handy spots:

- **Colours and fonts**: the `:root` block at the top of `styles.css` (`--accent` is the yellow, `--glow` is the orange glow)
- **Roundness**: Allo has a roundness setting from 0 (sharp) to 100 (round), set with `font-variation-settings: "ROND" 50`. The name at the top follows the cursor, and work titles and brand names round off on hover
- **Homepage work cards**: search `class="wcard"` in `index.html`. Each card has one hook line and one number, and links to its project page
- **Moving reel strip**: search `class="reel"`. Each reel appears twice so the strip loops, so change both copies
- **Brand band**: search `class="brands"`. Same thing, names appear twice
- **Project details** live in `work/`. Big-number panels (`class="panel"` and `class="media text"`) are stand-ins where photos are still to come

Each page's `<head>` has its own title, description and share tags. If you rename a page or change its heading, update those too.

To swap a photo, drop the new file into `images/` and update the `src` path. Keep images under about 300 KB so the site stays fast.

## Deploying

Every push to the `main` branch on GitHub redeploys the site on Vercel automatically.

First-time setup:

1. On GitHub, create a new empty repository (no README) called `wye-yern-site`
2. Upload this folder's contents to it (drag and drop on the repo page works)
3. On vercel.com, choose **Add New > Project**, import the repo, leave Framework Preset as **Other**, and deploy
4. Optional: add your own domain under the project's **Settings > Domains**

## Analytics

Every page loads Vercel Web Analytics. It starts counting once it's switched on in Vercel: open the project, go to **Analytics**, and click **Enable**.
