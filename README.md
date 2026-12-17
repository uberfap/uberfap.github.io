# Personal website

Personal portfolio and academic website of uberfap. The homepage highlights selected software projects; the [research page](research/) preserves the full publication and formalization details. Uncopy maintains its own project website at https://uberfap.github.io/uncopy/.

Website: https://uberfap.github.io/

The PDF is temporarily withdrawn while its attribution is updated.

## Preprint

**Kaleyski's axis multiplicity conjecture for the Dobbertin APN family** — uberfap, 5 December 2026.

- [BibTeX](papers/dobbertin-axis.bib)

The manuscript establishes the two unit-axis values for the even-dimensional Dobbertin APN family. Its new mathematical argument was formalized in Lean 4 under explicit external hypotheses. It is a preprint, not a peer-reviewed publication, and discloses substantial AI assistance. The unrestricted APN rigidity conjecture remains open.

## Deployment

This repository is a static website. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. No custom domain is configured.

Only approved public material belongs here. The ongoing research repository and unpublished research notes remain private; the Dobbertin formalization is public in [`lean/`](lean/). No publication license, DOI, or arXiv identifier is asserted.

## Formal verification

- [Lean source and reproduction instructions](lean/README.md)
- [Main theorem](lean/ApnRigidity/AxisTheorem.lean)
- [Axiom audit](lean/Audit.lean)

The 112 selected source and configuration files match the original verified snapshot by Git blob hash. No private research history has been copied.
