# Yang periodicity in Lean, every derivative order k ≥ 2

Source package accompanying Skander Jeddi’s preprint
[On Yang’s Periodicity Conjecture for Derivative Orders k ≥ 2](../../research/yang-periodicity/).

- [Unified Lean source package and build instructions](yang-periodicity-unified-lean.zip)
- [SHA-256 checksum](yang-periodicity-unified-lean.zip.sha256)

The theorem is `Yang.yang_periodicity_entire`. For every natural derivative
order k ≥ 2, if an entire nonpolynomial function has a nonzero period T
for its product with its kth derivative, then some positive integer
multiple of T is a period of the function itself. No growth,
zero-multiplicity or zero-drift assumption is required.

The unified package includes the previously checked proofs for k = 2,
k = 3 and every k ≥ 4, combined by a checked theorem. The independently
reproduced local clean build and audit cover 465 Lean modules and 6,997
kernel declarations, with only the standard axioms `propext`,
`Classical.choice` and `Quot.sound`. The archive contains the pinned
Lean 4.24.0 / Mathlib dependencies manifest, source inventory, per-file
checksums and build instructions; the manuscript has not been
independently peer-reviewed.

## Reproduce

From the downloaded archive's directory:

```sh
sha256sum -c yang-periodicity-unified-lean.zip.sha256
unzip yang-periodicity-unified-lean.zip
cd yang-periodicity-lean
sha256sum -c MANIFEST.sha256
lake exe cache get
lake --wfail build Yang
lake env lean -DwarningAsError=true AuditUnified.lean
```

Extract the archive and follow its README for the pinned toolchain and
dependency revisions. Do not run `lake update` when reproducing the check.

## Historical second-order materials

- [Second-order Lean project and its original instructions](yang-periodicity-lean.zip)
- [Exact second-order theorem source](yang-periodicity-theorem.lean)

These remain available for earlier citations. The historical theorem
`Yang.yang_periodicity_k2_entire` proves the second-order case; use the
unified source package for the full range of derivative orders.
