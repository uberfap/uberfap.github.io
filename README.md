# Personal website

Portfolio and academic website of [uberfap](https://uberfap.github.io/). The
[research index](research/) lists publications and their formalizations. Uncopy
and tensor-geometry are published here under [uncopy/](uncopy/) and [tensor-geometry/](tensor-geometry/). The Uncopy application, technical documentation and releases remain in [uberfap/uncopy](https://github.com/uberfap/uncopy).

## Research projects

| Project | PDF and citation | Lean |
| --- | --- | --- |
| [Dobbertin axis multiplicity](research/dobbertin-axis/) | [Preprint](papers/dobbertin-axis/dobbertin-axis.pdf) · [BibTeX](papers/dobbertin-axis/dobbertin-axis.bib) | [Source and reproduction instructions](lean/dobbertin-axis/) · [Main theorem](lean/dobbertin-axis/ApnRigidity/AxisTheorem.lean) · [Audit](lean/dobbertin-axis/Audit.lean) |
| [Yang periodicity, second derivative](research/yang-periodicity/) | [Preprint](papers/yang-periodicity/yang-periodicity.pdf) · [BibTeX](papers/yang-periodicity/yang-periodicity.bib) | [Project archive and theorem](lean/yang-periodicity/) |

Both papers are preprints, not peer-reviewed. The Dobbertin formalization has
explicit external hypotheses and does not resolve the unrestricted APN
rigidity conjecture. The Yang formalization covers the second derivative only
and has no growth hypothesis.

## Layout and deployment

- `research/<project>/`: public project page.
- `papers/<project>/`: canonical PDF and BibTeX.
- `lean/<project>/`: formalization project or complete public project archive.
- `assets/`: shared presentation assets.

Deploy from the `main` branch at `/ (root)` in GitHub **Settings → Pages**.
The [Dobbertin Lean CI workflow](.github/workflows/lean.yml) builds and audits
the project at `lean/dobbertin-axis/`.

Canonical downloads are linked above. Files at earlier direct-download paths
are compatibility copies; update both the canonical file and its legacy copies
if replacing one of those assets. The former `apn-rigidity-public/` directory was removed. Its replacement is
[`research/dobbertin-axis/`](research/dobbertin-axis/). The private research
repository and unpublished notes are not included.
