import Yang.ThirdOrderDenseActual
import Yang.ThirdOrderBaseDescent
import Yang.ThirdOrderKummerAmbient
import Yang.ThirdOrderPowerComparison
import Yang.ThirdOrderVelocityDescent
import Yang.ThirdOrderSurface

/-! # Yang periodicity, third-order case

There are no growth, auxiliary-polynomial or geometric hypotheses in the
theorem. The finite window in the proof is a witness, not a bound on the
multiple of the supplied period. -/

namespace Yang

open K3 MeromorphicTranslation ThirdOrderAlgebra ThirdOrderSurface
open scoped Differential IntermediateField
noncomputable section

/-- If the product of a transcendental entire function and its third
derivative has a nonzero period T, the function has a positive integer
multiple of T as a period. No order or growth bound is assumed. -/
theorem yang_periodicity_k3_entire (f : ℂ → ℂ) (T : ℂ)
    (hT : T ≠ 0) (hf : Differentiable ℂ f) (hn : Nonpolynomial f)
    (hp : Function.Periodic (fun z => f z * deriv (deriv (deriv f)) z) T) :
    ∃ n : ℕ, 0 < n ∧ Function.Periodic f ((n : ℂ) * T) := by
  let k : ℕ := 2000000
  let n : ℕ := 768*2^k
  have hn10 : 10 ≤ n := by
    have H : 0 < (2:ℕ)^k := pow_pos (by decide) _
    change 10 ≤ 768*(2:ℕ)^k
    omega
  apply k3_period_of_raw_and_dense hn10 hf hn hT hp
  intro hper _
  refine ⟨?_, k3_dense_interpolant hf hp k (by rfl)⟩
  apply k3_raw_of_descent hf hn T hp hper _ _ n
  · apply descent_of_closed_pair (P := levelProduct hf T hp)
    · intro e
      exact thirdProductCoeff_ne_zero hf T hp (k3_product_ne_zero hf hn)
        (Subtype.ext (congrArg (fun z : levelField hf T hp => (z : M)) e))
    · intro C E _ _ _ _ _ _ _ _ _ _
      exact fun S R hS hR _ _ _ => ThirdOrderVelocity.classify_pair S R hS hR
  · intro hd i
    apply k3_base_of_closed_null _ hf hn T hT hp hper hd i
    intro C E _ _ _ _ _ _ _ _ _ p hP noPrim q x hq dQ ha third first
    obtain ⟨e,j,a,he,ha,power⟩ := ThirdOrderKummerAmbient.power_identity p hP noPrim hq dQ ha third
      (by linear_combination 2*first)
    exact k3_null_reciprocal_of_power hq hP ha he dQ first power

end
end Yang
