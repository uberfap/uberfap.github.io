# Public verification of Yang's periodicity theorem

The [successful GitHub Actions run 51457396815](https://github.com/uberfap/uberfap.github.io/actions/runs/51457396815) and [verification job 159013798863](https://github.com/uberfap/uberfap.github.io/actions/runs/51457396815/job/159013798863) completed on 23 December 2026 UTC, against PR #11 head `1867c603be5739ffb12a5cb5c2444acf7d17a423`. The PR was merged as `0451e4edf912b6c29fb9d6beea9071defcd663ec`.

- Source: [Zenodo version 2](https://doi.org/10.5281/zenodo.25582795), unchanged source ZIP SHA-256 `faf11958b4e1241639ea663e4fddf28af139b2b23ff10222457db25973e6beb1`.
- Lean 4.24.0, compiler commit `797c613eb9b6d4ec95db23e3e00af9ac6657f24b`; matching lean4checker commit `da26eb05e9959402afcb9bd6dfe5dc4f700f70d6`.
- Manifest verified, clean build successful; all 6,997 declarations in 465 Yang modules audited using only standard axioms. The standalone Mathlib-only statement was separately compiled and its proof checked against the imported proposition. All 465 distinct Yang modules were replayed through the Lean kernel.

The text files here preserve **verbatim timestamped output lines extracted from the successful public job log**, not the entire job log or reconstructed output. The audit and statement files retain the repeated lines emitted by the workflow's checks. The replay file contains all 465 module replay output lines in their recorded order. The original run also uploaded the audit and kernel replay artifacts, which expire under GitHub's retention policy. The earlier workflow run 51452320099 showed success despite a standalone module import error; this corrected run uses explicit Bash pipefail and independently verifies the axiom output. No proof sources or published files changed.

This is reproducible formal kernel verification, not independent mathematical peer review or a second implementation of the kernel.
