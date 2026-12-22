# Translation status (internal)

Not part of the website: Hugo only builds `content/`, `static/`, `layouts/` etc., and the GitHub Pages
workflow deploys `./public` only, so nothing in `docs/` is published to the site. (It is visible in the
Git repository itself, so keep it free of anything private.)

**Purpose.** Records which language versions of which pages have been checked by Sarvajnatma.
Drafts written by Claude (and anything not listed as verified) must be reviewed before being treated as final.

**Status values**
- `source`: the language the text was originally written in.
- `verified (from X)`: reviewed and approved by Sarvajnatma, as a translation of the X version.
- `exists, unverified`: published but not yet reviewed.
- `—`: no such language version.

**DRAFT label.** A page-language that is an unreviewed translation shows a small "DRAFT / प्रारूपम् / வரைவு" notice
near the top. It is switched on by one front-matter line, `draft_translation: true`, and removed by deleting that line
when Sarvajnatma verifies the page (then also update the row below). This file stays the source of truth: the rows
marked `DRAFT label` below are exactly the pages carrying that line. Original-language pages carry no label. For pages
other than Shrimukham and the Awareness pages, the original language has not been recorded, so no label is set yet;
ask Sarvajnatma which language each was written in and add the label to the translations.

**Keeping it current.** Whenever a page or a translation is added or changed, update its row in the
same commit; when Sarvajnatma verifies a version, change its status here (and add the date).
Rows that are changed after verification go back to `exists, unverified`.

**So far only the Shrimukham translations (Samskritam → English and → Tamil) are verified.** Everything else
is unverified, including all Awareness pages (the Samskritam and Tamil wording there was drafted by Claude;
the Tamil prose adapted from Sarvajnatma's own drafts and the imported Nakṣatra Darśaḥ articles is
Sarvajnatma's own text, but the adaptation is still unverified).

| Page (under `content/<lang>/`) | sa | ta | en |
|---|---|---|---|
| `(home)` | exists, unverified | exists, unverified | exists, unverified |
| `about/` | exists, unverified | exists, unverified | exists, unverified |
| `about/contact` | exists, unverified | exists, unverified | exists, unverified |
| `about/trustees` | exists, unverified | exists, unverified | exists, unverified |
| `awareness/` | exists, unverified | exists, unverified | exists, unverified |
| `awareness/ayana-vishuva` | exists, unverified · DRAFT label | exists, unverified | exists, unverified |
| `awareness/mahakala-time` | exists, unverified · DRAFT label | exists, unverified · DRAFT label | exists, unverified |
| `awareness/nadika-vinadika` | exists, unverified · DRAFT label | exists, unverified · DRAFT label | exists, unverified · DRAFT label |
| `awareness/nakshatra-darsha/` | exists, unverified | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/dakshinayana` | — | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/uttarayana` | — | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/vakya-drik` | exists, unverified · DRAFT label | exists, unverified | exists, unverified · DRAFT label |
| `awareness/sankramana` | exists, unverified · DRAFT label | exists, unverified | exists, unverified |
| `donate` | exists, unverified | exists, unverified | exists, unverified |
| `education/` | exists, unverified | exists, unverified | exists, unverified |
| `education/2505-vaidika-samskriti-shibiram` | exists, unverified | exists, unverified | exists, unverified |
| `education/2506-ganita-pravesha` | exists, unverified | exists, unverified | exists, unverified |
| `education/2612-vaidika-vijnana-shibiram` | exists, unverified | exists, unverified | exists, unverified |
| `education/vijnana-shibiram` | exists, unverified | exists, unverified | exists, unverified |
| `privacy` | — | — | exists, unverified |
| `refunds` | — | — | exists, unverified |
| `research/` | exists, unverified | exists, unverified | exists, unverified |
| `research/articles/` | exists, unverified | exists, unverified | exists, unverified |
| `research/articles/sample-article` | — | — | exists, unverified |
| `research/publications/` | exists, unverified | exists, unverified | exists, unverified |
| `research/publications/smaranam` | exists, unverified | exists, unverified | exists, unverified |
| `search` | exists, unverified | exists, unverified | exists, unverified |
| `shrimukham` | source | verified (from sa) | verified (from sa) |
| `terms` | — | — | exists, unverified |

Notes
- Awareness pages: the English and Tamil text taken from Sarvajnatma's own documents (ayana sheet, saṅkramaṇa tables, Mahākāla clock explanation, Nakṣatra Darśaḥ articles) is original; Claude's additions and all Samskritam text are unreviewed.
- `awareness/nakshatra-darsha/*` articles (except the index) exist only in the language they were written in: Uttarāyaṇa and Dakṣiṇāyana in ta and en, Vākya/Dṛk in ta; its English and Samskritam versions are Claude drafts (DRAFT label).
- The original language of pages other than Shrimukham and the Awareness pages is not recorded yet; fill in `source` when known.
