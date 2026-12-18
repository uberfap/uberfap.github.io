import Yang.ThirdOrder
import Lean.Util.CollectAxioms
import Lean.Elab.Command

/-! Audit all kernel declarations in the imported order-three modules, including
private helpers and definitions. Transitive dependencies are checked too. -/
/-- Fails if a new assumption is added to the public theorem, even if its
proof continues to use only standard axioms. -/
example (f : ℂ → ℂ) (T : ℂ) (hT : T ≠ 0) (hf : Differentiable ℂ f)
    (hn : Yang.Nonpolynomial f)
    (hp : Function.Periodic (fun z => f z * deriv (deriv (deriv f)) z) T) :
    ∃ n : ℕ, 0 < n ∧ Function.Periodic f ((n : ℂ) * T) :=
  Yang.yang_periodicity_k3_entire f T hT hf hn hp

#print axioms Yang.yang_periodicity_k3_entire

open Lean in
run_cmd do
  let env ← getEnv
  let mut names : Array Name := #[]
  let mut modules : Array Name := #[]
  for (mod, data) in env.header.modules.zip env.header.moduleData do
    if mod.module.toString.startsWith "Yang.ThirdOrder" then
      names := names ++ data.constNames
      modules := modules.push mod.module
  if names.isEmpty then throwError "No imported third-order declarations"
  let (_, audit) := ((names.forM CollectAxioms.collect).run env).run {}
  let allowed : List Name := [`propext, `Classical.choice, `Quot.sound]
  for ax in audit.axioms do
    unless allowed.contains ax do throwError "Unexpected axiom: {ax}"
  logInfo m!"Audited {names.size} kernel declarations in {modules.size} order-three modules (including aggregate); axiom union: {audit.axioms}"
