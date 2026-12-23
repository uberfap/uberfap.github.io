import Mathlib

/-!
The precise proposition of Yang's periodicity conjecture (entire functions,
exponent one, derivative order at least two), written without definitions
from the proof project. This file states a proposition without asserting it
as an axiom or giving a proof. AuditUnified.lean verifies the same claim
against the actual formal theorem.
-/

def YangPeriodicityStatement : Prop :=
  ∀ (k : ℕ), 2 ≤ k → ∀ (f : ℂ → ℂ) (T : ℂ), T ≠ 0 →
    (∀ z, DifferentiableAt ℂ f z) →
    (¬ ∃ p : Polynomial ℂ, ∀ z, f z = p.eval z) →
    (∀ z, f (z + T) * (deriv^[k] f) (z + T) =
      f z * (deriv^[k] f) z) →
    ∃ n : ℕ, n ≥ 1 ∧ (n : ℂ) * T ≠ 0 ∧
      ∀ z, f (z + (n : ℂ) * T) = f z
