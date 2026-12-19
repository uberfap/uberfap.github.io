import Yang.YangPeriodicityHigher

/-- Acceptance check with no project-defined condition, no period shorthand,
and the actual iterated complex derivative. -/
example (k : ℕ) (hk : k≥4) (f : ℂ → ℂ) (T : ℂ) (hT : T≠0)
    (entire : ∀ z, DifferentiableAt ℂ f z)
    (transcendental : ¬∃ p : Polynomial ℂ, ∀ z, f z=p.eval z)
    (periodicProduct : ∀ z, f (z+T)*(deriv^[k] f) (z+T) = f z*(deriv^[k] f) z) :
    ∃ n : ℕ, n≥1 ∧ (n:ℂ)*T≠0 ∧ ∀ z, f (z+(n:ℂ)*T)=f z := by
  obtain ⟨n,hn,per⟩ := Yang.yang_periodicity_higher_entire k hk f T hT entire transcendental
    (by simpa only [Function.Periodic,iteratedDeriv_eq_iterate] using periodicProduct)
  exact ⟨n,hn,mul_ne_zero (Nat.cast_ne_zero.mpr hn.ne') hT,per⟩

#print axioms Yang.yang_periodicity_higher_entire
