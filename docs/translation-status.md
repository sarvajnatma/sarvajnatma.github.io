# Translation status (internal)

Not part of the website: Hugo only builds `content/`, `static/`, `layouts/` etc., and the GitHub Pages
workflow deploys `./public` only, so nothing in `docs/` is published to the site. (It is visible in the
Git repository itself, so keep it free of anything private.)

**In short, for Sarvajnatma:** to remove the DRAFT label from a page, delete the line `draft_translation: true` in
that page's front matter (the block between the two `---` lines at the top of the file), and tell Claude so the row below is updated.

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
marked `DRAFT label` below are exactly the pages carrying that line. Original-language pages carry no label. Source languages (confirmed by
Sarvajnatma): Shrimukham was supplied in Samskritam (its Tamil and English are Claude translations that Sarvajnatma has
revised and approved: verified, no label). For every other older page Sarvajnatma supplied the Tamil and English
and Claude created the Samskritam, so all those Samskritam pages carry the label; English-only pages (Terms, Privacy,
Refunds) are original and need none.

**Keeping it current.** Whenever a page or a translation is added or changed, update its row in the
same commit; when Sarvajnatma verifies a version, change its status here (and add the date).
Rows that are changed after verification go back to `exists, unverified`.

**So far only the Shrimukham translations (Samskritam → English and → Tamil) are verified.** Everything else
is unverified, including all Awareness pages (the Samskritam and Tamil wording there was drafted by Claude;
the Tamil prose adapted from Sarvajnatma's own drafts and the imported Nakṣatra Darśaḥ articles is
Sarvajnatma's own text, but the adaptation is still unverified).

| Page (under `content/<lang>/`) | sa | ta | en |
|---|---|---|---|
| `(home)` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `about/` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `about/contact` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `about/trustees` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `awareness/` | exists, unverified · DRAFT label | exists, unverified | exists, unverified |
| `awareness/ayana-vishuva` | exists, unverified · DRAFT label | exists, unverified | exists, unverified |
| `awareness/mahakala-time` | exists, unverified · DRAFT label | exists, unverified · DRAFT label | exists, unverified |
| `awareness/nadika-vinadika` | exists, unverified · DRAFT label | exists, unverified · DRAFT label | exists, unverified · DRAFT label |
| `awareness/nakshatra-darsha/` | exists, unverified · DRAFT label | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/dakshinayana` | — | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/uttarayana` | — | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/vakya-drik` | exists, unverified · DRAFT label | exists, unverified | exists, unverified · DRAFT label |
| `awareness/sankramana` | exists, unverified · DRAFT label | exists, unverified | exists, unverified |
| `donate` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `education/` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `education/2505-vaidika-samskriti-shibiram` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `education/2506-ganita-pravesha` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `education/2612-vaidika-vijnana-shibiram` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `education/vijnana-shibiram` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `privacy` | — | — | source (supplied by Sarvajnatma) |
| `refunds` | — | — | source (supplied by Sarvajnatma) |
| `research/` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `research/articles/` | Claude draft from ta/en, unverified (not labelled: hidden page) | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `research/articles/sample-article` | — | — | source (supplied by Sarvajnatma) |
| `research/publications/` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `research/publications/smaranam` | Claude draft from ta/en, unverified · DRAFT label | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `search` | Claude draft from ta/en, unverified (not labelled: utility page) | source (supplied by Sarvajnatma) | source (supplied by Sarvajnatma) |
| `shrimukham` | source | verified (from sa) | verified (from sa) |
| `terms` | — | — | source (supplied by Sarvajnatma) |

Notes
- Awareness pages: the English and Tamil text taken from Sarvajnatma's own documents (ayana sheet, saṅkramaṇa tables, Mahākāla clock explanation, Nakṣatra Darśaḥ articles) is original; Claude's additions and all Samskritam text are unreviewed. Pages where Claude drafted the text in the Awareness section carry the label.
- `awareness/nakshatra-darsha/*` articles exist in the language they were written in (Uttarāyaṇa and Dakṣiṇāyana in ta and en, Vākya/Dṛk in ta); the English and Samskritam Vākya/Dṛk versions are Claude drafts (DRAFT label).
- `search` is a utility page with no running text and `research/articles` is hidden; neither is labelled.
