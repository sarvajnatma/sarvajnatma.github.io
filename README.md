# Sarvajñātma Pratiṣṭhānam — website

Source of **sarvajnatma.in**, built with [Hugo](https://gohugo.io).
Languages: Samskritam (site root `/`), Tamil (`/ta/`), English (`/en/`).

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
| `static/`              | Fonts, emblem, favicon — copied to the site as they are           |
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

### Add a research article
1. Make a new folder, e.g. `content/en/research/articles/vedic-accents/`.
2. Inside it, create `index.md` with the header shown above and the text.
3. Put the PDF of the paper (if any) in the same folder; it is listed
   automatically under *Documents* with a download link.
4. For the same article in Tamil or Samskritam, make a folder with the
   **same name** under `content/ta/...` or `content/sa/...`.

Publications (`research/publications/`), programmes (`programmes/`) and
prachāra items (`prachara/`) work exactly the same way. A whole new group, e.g.
`research/jyautisha/`, only needs a folder with an `_index.md` giving its title.

### Set a verse apart
```
{{< verse >}}
first line
second line
{{< /verse >}}
```

### Trustees
Edit `content/*/trustees/index.md`. Each trustee is one block:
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
*Prachāra & Outreach* and the *Research Articles* archive are kept but not
published yet. To publish one, delete the `build:` lines at the top of its
`_index.md` (for Prachāra also the `cascade:` lines), and for Prachāra
un-comment its menu entry in `hugo.toml`.

### Programme announcements
Each programme is a folder under `content/*/programmes/`, named by year and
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

### Obsolete folders (safe to delete)
`content/*/programmes/vijnana-shibiram/` and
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

(`input-materials/` is listed in `.gitignore`, so the trust deed and other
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
