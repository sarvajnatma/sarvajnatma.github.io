# Sarvajñātma Pratiṣṭhānam — website

Source of **sarvajnatma.in**, built with [Hugo](https://gohugo.io).
Languages: Samskritam (`/sa/`), Tamil (`/ta/`), English (`/en/`). The bare root `/` redirects to `/sa/`.

---

## 1. Preview the site on your computer

**Install Hugo (once).** It must be version 0.154 or newer (Ubuntu's own package, `sudo apt install hugo`, is fine).

```bash
sudo snap install hugo          # Ubuntu and most Linux systems
hugo version                    # check: should say v0.154 or later
```

**Run the preview.** In a terminal:

```bash
cd /mnt/data/bn/web/sarvajnatma-website
hugo server
```

Open <http://localhost:1313> in your browser. Every time you save a file the
page refreshes by itself. Press `Ctrl+C` in the terminal to stop.

---

## 2. Where things are

| Folder / file          | What it holds                                                     |
|------------------------|-------------------------------------------------------------------|
| `content/sa/`          | Samskritam pages                                                  |
| `content/ta/`          | Tamil pages                                                       |
| `content/en/`          | English pages                                                     |
| `hugo.toml`            | Site settings: languages, menu order, e-mail, donation link       |
| `i18n/sa.toml` etc.    | Menu labels and small interface words in each language            |
| `assets/css/main.css`  | Colours, fonts and layout (colours are at the top)                |
| `static/`              | Fonts, logo (`logo.jpg`, `emblem.jpg`), favicon — copied as is    |
| `layouts/`             | Page templates (rarely needs touching)                            |

**The three languages are linked by folder name.** `content/sa/about/index.md`,
`content/ta/about/index.md` and `content/en/about/index.md` are the same page in
three languages, and the language buttons at the top switch between them. If a
page exists in only one language, the buttons lead to that language's home page.

Every page starts with a short header between `---` lines:

```yaml
---
title: "Page title"
date: 2026-12-14
authors: ["Name"]
topics: ["Śikṣā", "Chandas"]
placeholder: true      # shows a "placeholder" notice; delete this line when the real text is in
---
```

Below the header, write ordinary text in **Markdown**: a blank line starts a
new paragraph, `## Heading` makes a heading, `*italic*`, `**bold**`, `- item`
for a list.

---

## 3. Common tasks

### Correct some wording

1. Find the page: the web address tells you the file. For example
   `https://sarvajnatma.github.io/ta/about/` is `content/ta/about/index.md`,
   and the Samskritam home page `/` is `content/sa/_index.md`. Programme pages
   are in `content/<language>/education/<folder>/index.md`.
   Menu names and small words like "Upcoming" are in `i18n/sa.toml`,
   `i18n/ta.toml`, `i18n/en.toml`. The site name and tagline of each language
   are in `hugo.toml` under `[languages.sa]` etc.
2. Open the file in any plain-text editor (for example `gedit`), change the
   text, save. Keep the lines between `---` at the top intact apart from the
   words inside quotes.
3. Run `hugo server` in the website folder and look at <http://localhost:1313>
   to check it (press Ctrl+C to stop).
4. Publish: `git add .` then `git commit -m "Correct wording"` then `git push`.

Tip: the **search** box on the site (or `grep -rn "some words" content`)
quickly finds which file holds a sentence.

### Colour palette

The site has two palettes: **green-blue** (default) and **gold-red**. To switch,
change one line in `hugo.toml`:

```toml
  palette = "green-blue"   # or "gold-red"
```

Both have light and dark versions. The colour values themselves are at the top
of `assets/css/main.css`.

### Logo

`static/logo.jpg` is the full painting; `static/emblem.jpg` (320 px) is shown
round in the header and on the home page; `static/favicon.png` and
`static/apple-touch-icon.png` are the small browser icons. To change the logo,
replace these files with new versions of the same names and sizes.

### Add a research article
1. Make a new folder, e.g. `content/en/research/articles/vedic-accents/`.
2. Inside it, create `index.md` with the header shown above and the text.
3. Put the PDF of the paper (if any) in the same folder; it is listed
   automatically under *Documents* with a download link.
4. For the same article in Tamil or Samskritam, make a folder with the
   **same name** under `content/ta/...` or `content/sa/...`.

Publications (`research/publications/`) and programmes (`education/`)
work exactly the same way. A whole new group, e.g.
`research/jyautisha/`, only needs a folder with an `_index.md` giving its title.

### Set a verse apart
```
{{< verse >}}
first line
second line
{{< /verse >}}
```

### Trustees
Edit `content/*/about/trustees/index.md`. Each trustee is one block:
```
{{< trustee name="Name" role="Managing Trustee" photo="name.jpg" >}}
A few lines about the trustee.
{{< /trustee >}}
```
Put `name.jpg` in the same folder; it is cropped to a circle automatically.

### Contact e-mail and donation link
In `hugo.toml`, under `[params]`, set `email` and, once the payment page
exists, `razorpayPaymentPage`. The Donate button becomes active by itself.

### Hidden sections
The *Research Articles* archive is kept but not published yet. To publish it,
delete the `build:` lines at the top of its `_index.md`.

### Programme announcements
Each programme is a folder under `content/*/education/`, named by year and
month (e.g. `2612-vaidika-vijnana-shibiram`). The header can carry
`when:` (dates as they should be shown), `venue:` and `upcoming: true`
(shows an *Upcoming* badge; remove it once the programme is over).

### Donation buttons
`{{< donate-button label="…" >}}` uses the general Razorpay link;
`{{< donate-button label="…" page="razorpayShibiramPage" >}}` uses another
link defined under `[params]` in `hugo.toml`.

### Policy pages
`content/en/terms/`, `privacy/` and `refunds/` are the pages Razorpay asks
for. They are drafts: please have them checked by the trustees.

### Old-URL redirects (remove about 2027-02-19)

Until December 2026 Samskritam pages lived at the site root (`/programmes/...`)
and the programmes section was called `programmes` in every language. The old
links were widely shared, so each moved page keeps an `aliases:` entry in its
front matter (marked with `# legacy-redirect`) that redirects the old URL to
the new one. After about two months (around **2027-02-19**) remove them all:

    sh scripts/remove-legacy-redirects.sh

then run `hugo --gc` to check, and commit.

### Trustees / Contact old-URL redirects (remove about 2027-01-22)

On 2026-12-21 Trustees and Contact moved under About
(`/{lang}/about/trustees/`, `/{lang}/about/contact/`). Their old addresses
(`/{lang}/trustees/`, `/{lang}/contact/`) redirect via aliases marked
`# legacy-redirect-2027-01`. After about a month (around **2027-01-22**) run:

    sh scripts/remove-legacy-redirects-2027-01.sh

then `hugo --gc`, and commit. (This is separate from the 2027-02-19 batch above;
each script removes only its own lines.)

### Obsolete folders (safe to delete)
`content/*/education/vijnana-shibiram/` and
`content/en/research/articles/sample-article/` are left over from the first
draft and are switched off; delete them when convenient.

---

## 4. Publishing on the internet (GitHub Pages, free)

The site is published from the GitHub repository
**sarvajnatma/sarvajnatma.github.io** and appears at
<https://sarvajnatma.github.io>.

### First time only

In a terminal:

```bash
cd /mnt/data/bn/web/sarvajnatma-website
mkdir -p .github/workflows
mv deploy/github-pages-workflow.yml .github/workflows/hugo.yml
git init -b main
git add .
git commit -m "First version of the website"
git remote add origin https://github.com/sarvajnatma/sarvajnatma.github.io.git
git push -u origin main
```

(`_aux/` is listed in `.gitignore`, so the trust deed and other
source files are **not** uploaded. The repository is public.)

Then on GitHub open the repository → **Settings → Pages** and under
*Build and deployment* set **Source** to **GitHub Actions**. Open the
**Actions** tab: if the *Publish site* run did not start or failed because
Pages was not yet enabled, click it and choose **Re-run all jobs**. After a
minute or two the site is live at <https://sarvajnatma.github.io>.

### Updating the site later

Edit files, check with `hugo server`, then:

```bash
git add .
git commit -m "Describe the change"
git push
```

The site updates by itself within a couple of minutes.

### Later: moving to sarvajnatma.in

1. In `hugo.toml`, swap the two `baseURL` lines at the top so the
   `sarvajnatma.in` one is active; commit and push.
2. In the repository's **Settings → Pages**, type `sarvajnatma.in` under
   **Custom domain** and save; once it works, tick **Enforce HTTPS**.
3. At the domain registrar's DNS settings add:

   | Type  | Name / Host | Value                    |
   |-------|-------------|--------------------------|
   | A     | `@`         | `185.199.108.153`        |
   | A     | `@`         | `185.199.109.153`        |
   | A     | `@`         | `185.199.110.153`        |
   | A     | `@`         | `185.199.111.153`        |
   | CNAME | `www`       | `sarvajnatma.github.io`  |

   DNS changes take from a few minutes up to a day.

---

## 5. Fonts

Self-hosted in `static/fonts/` (all under the SIL Open Font License):

- **Noto Serif Devanagari** — Samskritam
- **Noto Serif Tamil**, Semi-Condensed width — Tamil
- **Libertinus Serif** — Latin. This is the maintained continuation of Linux
  Libertine and looks the same. If a visitor has Linux Libertine installed,
  their copy is used instead.

### Awareness: saṅkramaṇa tables and the map
The *Awareness* section (`content/*/awareness/`) draws its tables from data
files, so sa, ta and en always agree: `data/sankramana.yaml` (the 24
saṅkramaṇa-s, flagged-row detail per city, Devanagari saṅkalpa names) and
`data/ayana.yaml` (the four ayana/viṣuva cards). Names, weekdays and months
are translated in `i18n/*.toml`. When the saṅkramaṇa map is ready, set
`map_url` in `data/sankramana.yaml`: the "Map" placeholder (hover/focus
tooltip "pending") then becomes a real link everywhere.

### The `_aux/` folder (not published, not in Git)
`_aux/` is listed in `.gitignore` and holds working material that is not part of the site:
- `_aux/input-materials/`: the source documents given for each part of the site (trust deed, Shrimukham, awareness ODTs and tables, the Mahākāla clock project, …).
- `_aux/previews/`: standalone design previews (e.g. the saṅkramaṇa card layouts).
- `_aux/for-later-use/`: files kept for use elsewhere later (e.g. the Nakṣatra Darśaḥ conferment photo, banner and logo).
Nothing under `_aux/` is read by Hugo or published.
