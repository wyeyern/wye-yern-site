# Wye Yern website

Personal site for Wye Yern (@wyeyern). Plain HTML and CSS, no build step, hosted on Vercel.

## What's in here

```
index.html      the whole site (styles are in the <style> block at the top)
images/         photos used on the page
vercel.json     Vercel settings (clean URLs, image caching)
```

## Editing

Open `index.html` in any editor (VS Code is easiest). To preview, double-click the file to open it in your browser, then refresh after each change.

Handy spots in the file:

- **Colours and fonts**: the `:root` block near the top (`--accent` is the yellow, `--glow` is the orange glow)
- **Each section** has an id you can search for: `about`, `soft-launch`, `san`, `music`, `tour`, `local`, `live`, `vox`, `collabs`, `contact`
- **Big-number panels** (`class="panel"` and `class="media text"`) are stand-ins where photos are still to come. Swap them for an `<img>` when you have one

To swap a photo, drop the new file into `images/` and update the `src="images/..."` path. Keep images under about 300 KB so the page stays fast.

## Deploying

Every push to the `main` branch on GitHub redeploys the site on Vercel automatically.

First-time setup:

1. On GitHub, create a new empty repository (no README) called `wye-yern-site`
2. Upload this folder's contents to it (drag and drop on the repo page works)
3. On vercel.com, choose **Add New > Project**, import the repo, leave Framework Preset as **Other**, and deploy
4. Optional: add your own domain under the project's **Settings > Domains**
