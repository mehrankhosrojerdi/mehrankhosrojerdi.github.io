# mehrankhosrojerdi.github.io

Personal academic website of Mehran Khosrojerdi: research articles, research interests, biography, notebook and CV.

The site is plain static HTML and CSS. There is no framework and no build step: GitHub Pages serves the files as they are.

## Structure

| Path | Contents |
| --- | --- |
| `index.html` | Home page |
| `research/` | Research & publications, plus one page per article in `research/<slug>/` |
| `interests/`, `about/`, `notebook/`, `cv/`, `contact/` | The other sections |
| `notebook/superdense-coding/` | Note on superdense coding (maths typeset with KaTeX) |
| `*.html` in the root | Jupyter notebook exports linked from the Notebook page |
| `files/` | The CV PDF |
| `assets/css/main.css` | The whole design system: colour and type tokens, layout, components, figures, dark mode, print |
| `assets/js/` | `main.js` (BibTeX copy button) and `math.js` (KaTeX rendering on pages with maths) |
| `assets/fonts/` | Self-hosted STIX Two Text (text) and IBM Plex Mono (labels), both under the SIL Open Font License |
| `assets/vendor/katex/` | Self-hosted KaTeX 0.16 (MIT licence), loaded only on pages with maths |
| `assets/img/` | Favicon, Apple touch icon, the social-sharing card and the home-page portrait (`mehran-khosrojerdi-160/384/640`, JPEG and WebP) |
| `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll` | GitHub Pages and search-engine files |

## Run locally

From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000>. Links are root-relative (`/research/`), so open the site through a server rather than as `file://` pages.

## Publish

GitHub Pages serves this repository from the `main` branch. Commit and push:

```sh
git add -A
git commit -m "Redesign the website"
git push origin main
```

In the repository settings, under **Settings → Pages**, the source should be **Deploy from a branch**, branch `main`, folder `/ (root)`. The site updates a minute or two after the push.

## Common updates

- **New CV:** replace `files/Mehran_Khosrojerdi_CV.pdf`, keeping the file name. If the file size changes noticeably, update the "PDF · … KB" note in `cv/index.html`.
- **New paper:**
  1. Copy one `<article class="paper">` block in `research/index.html`.
  2. Copy one article folder, e.g. `research/topological-phases-limited-subsystems/`, to `research/<new-slug>/`, then edit the title, authors, summary, abstract, links and BibTeX.
  3. Add a row to the list in `index.html` and a column to the table in `interests/index.html`.
  4. Add the new URL to `sitemap.xml`.
- **Preprint published in a journal:** in the article's page and in `research/index.html`, add the journal reference and DOI, and update the BibTeX block.
- **Unpublished material:** keep it in `private/`, which git ignores, so it is never pushed or served.
- **Colours and type:** edit the tokens at the top of `assets/css/main.css`. Dark mode has its own set of tokens just below them.
