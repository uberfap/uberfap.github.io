import Yang.AffineLineOnly
import Yang.AffineLineNative

/-! # Yang periodicity, second-order case

There are no analytic or geometric hypotheses beyond those in the conjecture
itself. The finite étale affine-line input is proved on this same toolchain. -/

namespace Yang

/-- If the product of a transcendental entire function and its second
derivative has a nonzero period, the function has a positive integer
multiple of that period. -/
theorem yang_periodicity_k2 : FullK2 :=
  fullK2_of_affineLineTrivial AffineLineNative.affine_line_trivial

/-- Explicit formulation of the second-order Yang theorem. -/
theorem yang_periodicity_k2_entire (f : ℂ → ℂ) (T : ℂ)
    (hT : T ≠ 0) (hf : Differentiable ℂ f) (hn : Nonpolynomial f)
    (hp : Function.Periodic (fun z => f z * deriv (deriv f) z) T) :
    ∃ n : ℕ, 0 < n ∧ Function.Periodic f ((n : ℂ) * T) :=
  yang_periodicity_k2 f T hT hf hn hp

end Yang
