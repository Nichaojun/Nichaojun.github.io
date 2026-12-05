# Chaojun Ni personal site

A dependency-free static site inspired by the atmosphere of `eveneveno.github.io/lnxu/`: dark starfield, compact academic identity, filterable research cards, and a consistent visual-cover system.

## Preview

Serve the folder over HTTP (opening `index.html` directly also works for most features):

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Structure

```text
index.html              page content
styles.css              visual system and responsive layout
app.js                  starfield, filters, cards, and modal
content/papers.js       publication/project data
assets/covers/          deployable 1024×1024 WebP covers
assets/reference/       local TeX-rendered inputs for GPT Image (git-ignored)
assets/avatar-gpt-image-2-crop.png GPT Image 2 non-photographic avatar
```

The arXiv source packages and the source audit are staged outside this deployable directory under:

```text
D:\paper\recondreamer-rl++\outputs\personal-site-import\
```

Do not copy the source tarballs into GitHub Pages. Keep only the selected/generated web images in this repository.
The local `generated/`, `source/`, prompt, and reference folders are git-ignored so review materials and API metadata are not deployed.

## Publishing

This folder can be pushed directly to a GitHub Pages repository. No build step is required.
