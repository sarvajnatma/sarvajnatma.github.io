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
| `awareness/ayana-vishuva` | exists, unverified | exists, unverified | exists, unverified |
| `awareness/mahakala-time` | exists, unverified | exists, unverified | exists, unverified |
| `awareness/nadika-vinadika` | exists, unverified | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/` | exists, unverified | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/dakshinayana` | — | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/uttarayana` | — | exists, unverified | exists, unverified |
| `awareness/nakshatra-darsha/vakyam-drik` | — | exists, unverified | — |
| `awareness/sankramana` | exists, unverified | exists, unverified | exists, unverified |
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
- `awareness/nakshatra-darsha/*` (except the index) exist only in the language they were originally written in (ta, en; the Vākya/Dṛk article only in ta); the Samskritam index page is Claude's draft.
- The original language of pages other than Shrimukham is not recorded here yet; fill in `source` when known.
