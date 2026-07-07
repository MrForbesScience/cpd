# Science Teaching Strategy Hub

Static website for sharing evidence-informed science teaching strategies with a department.

## What is included

- `index.html` - the main static page.
- `styles.css` - all styling.
- `app.js` - hash-based navigation for the eight front-page buttons.
- `data.js` - editable teaching strategies, CPD links, update board content, and page metadata.
- `scripts/weekly_update.py` - weekly update generator used by GitHub Actions.
- `.github/workflows/weekly-updates.yml` - Monday automation for the updates board.
- `.nojekyll` - tells GitHub Pages to serve the files exactly as provided.

## Publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload every file in this folder to the repository root.
3. Go to repository `Settings`.
4. Open `Pages`.
5. Under `Build and deployment`, choose `Deploy from a branch`.
6. Choose the `main` branch and `/root`.
7. Save, then wait for GitHub to show the published Pages URL.

## Weekly updates and history

The New Updates section is organised by week and includes buttons for previous update weeks.

This folder includes a GitHub Actions workflow at `.github/workflows/weekly-updates.yml`. Once the folder is uploaded to GitHub, Actions are enabled, and the workflow has permission to write to the repository, it runs every Monday at 07:00 UTC. It checks trusted sources and adds a new week to `data.js`, then commits the change so GitHub Pages republishes.

You can also run it manually in GitHub from `Actions` -> `Weekly teaching updates` -> `Run workflow`.

If you want to add or adjust a weekly update by hand:

1. Open `data.js`.
2. Find the `"new-updates"` section.
3. Add a new week object at the top of the `weeks` array with `label`, `shortLabel`, and `updates`.
4. Add update objects with `type`, `title`, `why`, `departmentUse`, and `url`.
5. Commit the change to GitHub.

Prioritise reliable sources: EEF, STEM Learning, Ofsted/GOV.UK, subject associations, universities, learned societies, and high-quality peer-reviewed or evidence-review sources.

## Mr Forbes Evidence page

The Mr Forbes Evidence page lets you add evidence posts with date, multiple year groups, ability band, five-pillar tags, comments, and file/image attachments. You can also click the paste screenshot box and press `Ctrl+V` to save a copied screenshot as an evidence file. You can delete individual posts, clear all saved evidence, add CPD courses with optional evidence uploads, delete individual CPD courses, clear all CPD, export a JSON backup, import a JSON backup, or export a printable PDF summary for SLT.

The sticky header includes `+ Evidence` and `+ CPD` quick-add buttons beside the three-line menu. Use these during lessons or meetings to capture hinge questions, quick classroom evidence, CPD ideas, links, or meeting notes without opening the full Evidence page first. Quick-add entries are saved into the same evidence and CPD logs, so they appear in progress counts, search, backup/import, PDF summaries, and cloud sync.

Because GitHub Pages is static, evidence and CPD entries are stored in the browser on the device being used. Use `Export backup` on that page to download a JSON backup, and `Import backup` to restore or move evidence and CPD to another browser. `Export PDF summary` opens a print-ready report; choose `Save as PDF` in the browser print dialog. The PDF can include evidence only, CPD only, or both, and evidence rows can be filtered to all years, KS3, or KS4.

## Viewing evidence across devices

The Evidence page includes optional `Cloud sync` using a private GitHub Gist. This lets you push the full evidence backup from one device and pull it on another device.

How to use it:

1. Create a GitHub token with `gist` permission.
2. Open the Evidence page on your computer.
3. Paste the token into `GitHub token`.
4. Leave `Gist ID` blank the first time.
5. Choose `Push to cloud`; the site creates a private Gist and shows the Gist ID.
6. On your phone, open the same GitHub Pages site, paste the same token and Gist ID, then choose `Pull from cloud`.

After pulling, the phone has its own local copy and can display the evidence without a network connection. To move new changes between devices, use `Push to cloud` on the device with the newest evidence and `Pull from cloud` on the other device when online.

Do not share the GitHub token. It is saved only in that browser's local storage so the static site can talk to your private Gist.

## Pinned subcategories and resource library

Each pillar subcategory has three working buttons:

- `Pin` keeps that subcategory on the front page under `Pinned subcategories`.
- `Evidence this` opens the Mr Forbes Evidence page with that subcategory already linked to the evidence post.
- `Add CPD/resource` opens the CPD Links page and lets you save a CPD link, PDF link or upload, book, YouTube link, article, podcast, or other resource against that exact subcategory.

The CPD Links page still shows the curated evidence-informed CPD sources, and now also includes your personal subcategory resource library underneath. Pinned subcategories and saved resources are included in the JSON backup/import system. They are stored in the browser, so export a backup before changing device or clearing browser data.

## Search and tried-strategy bank

The front page includes a search bar that searches built-in strategies, curated CPD links, saved CPD/resources, logged CPD courses, and the tried-and-worked strategy bank.

Each built-in subcategory shows an estimated timing and whether it is mainly a classroom move, planning task, or both. The CPD Links page includes a `Strategy bank` section where you can save strategies that have worked well, including how long they take, whether they are classroom/planning/department CPD, the impact, and notes for next time. Saved tried strategies are searchable and included in the JSON backup/import system.

## RAG confidence ratings

Each subcategory has a Red/Amber/Green confidence dropdown:

- `Red` means priority support.
- `Amber` means developing.
- `Green` means confident.

The progress dashboard counts Red, Amber and Green areas, and the New Updates board lists your priority focus in Red -> Amber -> Green order. Update cards are matched against these priorities where possible, so red areas are surfaced first when the weekly board is viewed.

Because GitHub Pages is static, the automatic GitHub weekly workflow cannot read ratings stored in your browser. The workflow adds broad focus tags to new update cards; your browser then uses your saved RAG ratings to sort and label the weekly updates locally. RAG ratings are included in the JSON backup/import system.

## Enabling the automatic weekly updater

1. Upload this whole folder to the root of a GitHub repository, including the hidden `.github` folder.
2. In the repository, open `Settings` -> `Actions` -> `General`.
3. Under `Workflow permissions`, select `Read and write permissions`.
4. Save.
5. Open the `Actions` tab and enable workflows if GitHub asks.
6. Open `Weekly teaching updates` and choose `Run workflow` once to test it.
