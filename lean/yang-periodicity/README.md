# Yang periodicity, second-order case

Public Lean 4 project accompanying uberfap’s preprint
[On Yang’s Periodicity Conjecture for the Second Derivative](../../research/yang-periodicity/).

- [Complete Lean project and build instructions](yang-periodicity-lean.zip)
- [Exact theorem source](yang-periodicity-theorem.lean)

Extract the ZIP and open its README for the pinned Lean and Mathlib versions,
build steps, and axiom audit. The formalized theorem is
`Yang.yang_periodicity_k2_entire`. For an entire nonpolynomial function
whose product with its second derivative has nonzero period `T`, the result
gives a period `nT` for some positive integer `n`. The theorem has no
growth hypothesis and does not address derivative orders other than 2.
