import Yang.YangPeriodicityHigher
import Lean.Util.CollectAxioms
import Lean.Elab.Command

open Lean in
run_cmd do
  let env ← getEnv
  let mut seen : Std.HashSet Name := {}
  let mut names : Array Name := #[]
  let mut moduleCount : Nat := 0
  for (mod, md) in env.header.modules.zip env.header.moduleData do
    if mod.module.toString.startsWith "Yang." then
      moduleCount := moduleCount + 1
      for n in md.constNames do
        unless seen.contains n do
          seen := seen.insert n
          names := names.push n
  unless moduleCount == 393 && names.size == 5515 do
    throwError "Unexpected proof cone: {moduleCount} Yang modules, {names.size} declarations"
  unless names.contains `Yang.yang_periodicity_higher_entire do
    throwError "Missing the higher-order Yang theorem"
  let (_, audit) := ((names.forM CollectAxioms.collect).run env).run {}
  for ax in audit.axioms do
    unless [`propext, `Classical.choice, `Quot.sound].contains ax do
      throwError "Unexpected axiom: {ax}"
  logInfo m!"Higher-order proof cone: {moduleCount} Yang modules, {names.size} unique declarations"
  logInfo m!"Axioms: {audit.axioms}"

#print axioms Yang.yang_periodicity_higher_entire
