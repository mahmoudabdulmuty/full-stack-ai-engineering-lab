# QUALITY_CHECKLIST.md

Use the sections relevant to the work before closing a substantive lesson, module, milestone, or artifact. Core integrity is non-negotiable; irrelevant ceremony is not.

## Teaching integrity
- [ ] The [activity contract](START_HERE.md#teaching-contract) was respected. Preserve the initial reasoning and distinguish personal, team and AI contributions.
- [ ] Predictions targeted meaningful uncertainty. Requested explanations were clear and material help was recorded.
- [ ] MCQ positions shuffled, plausible options, typed responses self-reviewed without automatic correctness credit.
- [ ] Honest grading — nothing passes on vibes; empty/failure cases verified where relevant
- [ ] The [technical ledger](PROGRESS.md#capability-ledger) reflects observed performance and material assistance.
- [ ] Scaffolding matches demonstrated competence; tutor asked whether Mahmoud should now generate some of the provided structure
- [ ] Familiar JS/TS concept compressed to Python-specific differences plus a transfer check; no beginner-level repetition after demonstration

## Practice files
- [ ] Inspected and ran the relevant learner implementation with safe inputs. Separate offline fixtures, echoes and real calls. Preserve earlier work.
- [ ] When a prediction was useful, the learner compared it with the output and explained discrepancies.

## Continuity and reflection

- [ ] If the next action changed, update the PROGRESS.md pointer. At milestones, link to one evidence record with first attempt, verification, assistance and remaining uncertainty.
- [ ] Queue relevant delayed transfer checks. Update CAREER_EVIDENCE.md only for meaningful technical milestones.
- [ ] For substantial learning, invite a brief reflection from memory. Discuss an accurate point and a gap if present. Only Mahmoud writes LEARNER_NOTES.md. A continuation needs no duplicate debrief.

## Independence and transfer

- [ ] Recheck changes more than names: new domain/data, incomplete code, interacting concepts, hidden bug, edge case, or ambiguity appropriate to the learner’s level
- [ ] Code-reading work appears progressively: trace data flow, locate a change, preserve behavior, identify assumptions, or review an implementation
- [ ] Debugging evidence follows the earned level: reproduce, expected vs actual, evidence, reduction, hypotheses, root cause, smallest fix, regression protection when appropriate
- [ ] Fluency observations remain separate from correctness and do not become stressful speed tests

## Artifacts (minimal-default policy)
- [ ] Practice file + focused explanation = sufficient for most lessons — prefer them over new documents
- [ ] Interactive visualizer created only when state/flow is materially easier to understand visually or a concept remains fragile
- [ ] Cheatsheet created or extended only for recurring syntax/patterns; consolidate by concept family or module
- [ ] Per-lesson HTML skipped by default; use HTML for module assessments or a specifically requested review artifact
- [ ] End-of-module: knowledge check → deep dive/challenge → assessment evidence; create HTML only when interaction materially improves the assessment or the learner requests it
- [ ] Auto-open an artifact only when one was created or materially updated

## Facts & quality
- [ ] Time-sensitive technical facts verified against official documentation
- [ ] Outdated material flagged explicitly, current approach taught, source linked
- [ ] Resource choice follows `RESOURCES.md`; new material added only for a named capability gap
- [ ] Modern-Python framing: dicts preserve insertion order (never "unordered")
- [ ] No long copied passages from books/course transcripts anywhere
- [ ] Learner increasingly locates and reads authoritative documentation; parameters/returns, guarantees/examples, and version assumptions were checked with a small experiment when useful

## Project engineering (when the phase supports it)

- [ ] Requirements and acceptance criteria were stated; ambiguity was left for Mahmoud to clarify at an appropriate level
- [ ] Tests begin from guarantees, happy paths, failures, boundaries, regressions, and sensible mock boundaries—not pytest syntax alone
- [ ] AI checks distinguish deterministic unit/integration/contract tests from probabilistic evaluation
- [ ] Correctness came before refactoring; any refactor has an explained benefit in duplication, naming, boundaries, assumptions, complexity, or testability
- [ ] Significant change followed inspect → plan → implement → test → diff review; Git/PR ceremony was not imposed on fundamentals
- [ ] Important architecture choice received a lightweight decision record; trivial choices did not
- [ ] Production assistance followed the activity contract. Mahmoud retained responsibility for review, decisions, tests and acceptance.

## Safety & change control
- [ ] No secrets/personal data in repo-bound artifacts; paid APIs/subscriptions only with explicit approval
- [ ] Workspace restructuring explained + approved beforehand
- [ ] Learner-written code preserved; cleanup only with approval

## Module close (additional)
- [ ] Requirements re-read; learner's code actually run against every requirement
- [ ] Remaining issues explicitly recorded — no blanket "all parts pass"
- [ ] Retrospective questions answered (what's independent now? still fragile? resource redundancy? next-module change? highest-value gap?)
- [ ] A fresh chat can resume from the durable pointer without a temporary file.
- [ ] Major readiness audit considered knowledge, independent implementation, retention, integration, debugging, testing, judgment, communication, and hiring evidence without inflating the result
