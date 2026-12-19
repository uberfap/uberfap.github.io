import Yang.GlobalSurfaceAllOrders
import Yang.GlobalClosedCover

/-! # Higher-order Yang periodicity

For every integer k ≥ 4, every nonzero period T of f·f^(k) yields a
positive integer multiple of T that is a period of f, if f is entire
and is not a polynomial. No growth condition or extra geometric
hypothesis is needed. The derivative here is the complex derivative. -/
namespace Yang

/-- Yang's higher-order periodicity theorem for an entire nonpolynomial
function, with no restriction on its growth or on the multiplicities of
the zeros of its differential product. -/
theorem yang_periodicity_higher_entire (k : ℕ) (hk : 4 ≤ k)
    (f : ℂ → ℂ) (T : ℂ) (hT : T ≠ 0) (hf : Differentiable ℂ f)
    (hn : Nonpolynomial f)
    (hp : Function.Periodic (fun z => f z * iteratedDeriv k f z) T) :
    ∃ N : ℕ, 0 < N ∧ Function.Periodic f ((N : ℂ) * T) :=
  GlobalJoint.periodicity_of_geometric_surface k hk (GlobalRawSurface.closed_surface_all k hk)
    f T hT hf hn hp

end Yang
