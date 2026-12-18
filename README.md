# oshcsim.com

The website for Open Source Health Care Simulation (OSHCS): free, 3D-printable simulation models for health care education.

It is a static site built with [Astro](https://astro.build) and hosted free on GitHub Pages. Every push to `main` rebuilds and publishes it.

## Where things live

| What | Where |
| --- | --- |
| One file per model | `src/content/models/<slug>.md` |
| Model images (to-scale renders on the cutting mat) | `public/images/models/<slug>.jpg`, `-card.jpg`, `-og.jpg` |
| Extra photos and figures for a model | `public/images/<slug>/` |
| 3D previews | `public/models/<slug>.glb` |
| Site settings (form link, analytics, prices, repo) | `src/data/site.ts` |
| Page layouts and styles | `src/layouts/`, `src/components/`, `src/styles/global.css` |
| Download files | `public/downloads/` |

## Add a model

1. Copy an existing file in `src/content/models/` to `src/content/models/<new-slug>.md`. The file name becomes the address: `oshcsim.com/models/<new-slug>/`.
2. Fill in the fields at the top. The template below lists every field.
3. Write the page text under the `---` line, using `## Intended use`, `## Setup overview` and `## Known limitations` as headings.
4. Put the main image in `public/images/models/` and any photos in `public/images/<new-slug>/`.
5. Put the print files in `public/downloads/` and list them under `downloads`.
6. Commit and push. The site updates in a minute or two.

To hide a model without deleting it, set `draft: true`.

```yaml
---
title: Name of the model
summary: One sentence on what it is and what it trains.
procedure: The procedure it trains
specialties: [Specialty one, Specialty two]
audience: Who it is for.
printMethod: FDM            # FDM | Resin | FDM, resin optional | To be confirmed
status: published           # published | prototype
order: 6                    # position in the list
version: "1.0"
updated: 2027-01-15
authors: [Zach Bromet]
largestPart: { name: Base, mm: [200, 140, 20] }
printerBed: Every part fits a 256 x 256 x 256 mm printer bed.
cost:
  printed: About 300 g of PLA, roughly $6.
  perLearner: About $1 per learner.          # optional
  other:
    - { item: Rubber bands, note: About $14 for a box of 950. }
downloads:
  - { label: Print files, host: site, file: oshcsim-new-slug-v1.zip, size: 3 MB }
  - { label: Thingiverse listing, host: thingiverse, url: "https://www.thingiverse.com/thing:0000000" }
glb: new-slug.glb            # optional 3D preview
cameraOrbit: 130deg 62deg 95%   # optional starting view of the 3D preview
image: new-slug.jpg
imageAlt: Describe the image for someone who cannot see it.
gallery:                     # optional
  - { src: /images/new-slug/photo1.jpg, alt: What the photo shows, caption: Short caption. }
source:                      # optional, for models derived from someone else's scan
  { title: "Scan name (3DPX-000000)", url: "https://3d.nih.gov/entries/3DPX-000000", by: Author, licence: CC BY 4.0 }
todo: [Anything still to confirm. Not shown on the site.]
---
```

## Add photos

Put photos in `public/images/<slug>/` (JPEG, about 1600 px on the long side) and list them under `gallery` in the model's file. Do not publish photos of identifiable people without their permission.

## Download files

Print files live in `public/downloads/` and are served by the site at `https://oshcsim.com/downloads/<file>`. To add or update one, put the file there and list it in the model's Markdown as `{ label: ..., host: site, file: <file name>, size: ... }`. Give updated files a new name with the version in it, so old links never serve the wrong version.

GitHub refuses files over 100 MB, so very large files (such as the clamshell STEP file) stay on Google Drive with `host: drive` and a `url`.

If the files ever outgrow the repository, they can move to GitHub Releases instead: `scripts/publish-release.sh` uploads them, and `host: github` with a `tag` points the download button there.

## Analytics

The site supports [GoatCounter](https://www.goatcounter.com), which is free for a site this size and sets no cookies. Create an account, choose a site code (for example `oshcsim`), and put it in `goatcounter` in `src/data/site.ts`. Every download link is counted as an event named `download-<slug>-<file>`.

## Old addresses

These addresses from the Google Site and the 2024 poster QR code redirect to the new pages: `/home`, `/cric`, `/edt`, `/chest-reopening`, `/contact`. They are listed in `astro.config.mjs`.

## Run it on your computer

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the finished site to dist/
```

## Licences

Models, images and documents: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Website code: MIT (see `LICENSE`).
