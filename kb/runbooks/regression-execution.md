# Regression Execution Runbook

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Project-specific runbook for executing Scheduling browser regression from ADO test cases in Unified.
- Verified Against: Scheduling KB structure and Unified browser regression workflow validated on 2026-05-22
- Status: draft

## When To Use This Page

Use this page when a Scheduling test case needs to be executed in the Unified web UI and the operator needs project-specific guidance that should not live in the global regression skill.

## What Belongs Here

This runbook should contain Scheduling-specific execution knowledge only:

- Environment URLs used for Scheduling regression
- ADO plan, suite, and test case mappings that are actively used by the team
- Model or snapshot mappings required to execute a case
- Stable page entries and equivalent fallback paths inside Scheduling UI
- Known baseline warnings or expected pre-existing validation noise
- Evidence expectations that are specific to Scheduling behaviors

Do not move cross-project rules here. General browser regression method belongs in the global skill.

## Preconditions

- User can access the target Unified environment and is already authenticated.
- Required model or snapshot file is available.
- The target ADO test case has readable steps.
- Known environment health or model validity issues are recorded before execution starts.

## Recommended Execution Order

1. Confirm target environment, model, and ADO test case.
2. Capture baseline warnings before changing any data.
3. Prefer stable UI surfaces over fragile canvas-only actions.
4. Validate the immediate effect after each state-changing step.
5. Record evidence continuously instead of reconstructing it at the end.

## Environment And Model Mapping

Use this section to track the concrete Scheduling mappings that are already verified and frequently reused.

| Purpose | Value | Notes |
| --- | --- | --- |
| Unified environment | https://shunified1505.rnd.aspentech.com/unified/home/ | Verified accessible during browser regression on 2026-05-22 after user login |
| ADO plan | 84382 | AspenTech SAFe test plan used for Scheduling regression access validation |
| ADO suite | 103035 | Verified readable from ADO before execution |
| Test case | 76283 | Validated as a browser-executable Scheduling case with partial manual judgment points |
| Model or snapshot | AcelenV1.0 | Model was opened successfully after importing a Scheduling snapshot |

## Verified Example Run

The following example is already validated and can be reused as the seed case for future runbook expansion.

| Item | Value | Notes |
| --- | --- | --- |
| Environment | https://shunified1505.rnd.aspentech.com/unified/home/ | Active Unified target used in regression execution |
| Test plan | 84382 | ADO access verified |
| Suite | 103035 | ADO access verified |
| TC | 76283 | Steps parsed and used for browser execution |
| Model | AcelenV1.0 | Opened successfully in Scheduling |
| Snapshot handling | Copy source file to local temp before upload | Needed because browser upload cannot reach arbitrary source paths |

Validated actions completed in this example run:

1. Imported Scheduling snapshot through browser upload after copying the file to a temp-accessible location.
2. Opened model AcelenV1.0.
3. Navigated through stable Scheduling surfaces instead of relying only on direct Gantt interaction.
4. Opened Event Summary Grid.
5. Opened Receipt Event details.
6. Updated Receipt Event quantity to 1600 and applied the change.
7. Opened Trends for follow-up validation.
8. Opened Add Resource dialog.
9. Submitted optimizer run.
10. Confirmed Job Status reached Queued.

## Baseline Warnings To Capture First

Record warnings that already exist before the test starts so they are not misclassified as new failures.

| Warning or symptom | Where observed | Expected during baseline | Notes |
| --- | --- | --- | --- |
| Initial simulation state is invalid | Model validation or optimizer-related dialogs | Yes | Observed before and during optimizer-related work |
| Validation Failed | Scheduling model state before execution | Yes | Treat as baseline unless the test explicitly expects a clean model |
| The schedule contains 4 tanks(s) with missing initial compositions | Run Optimizer dialog | Yes | Known model-data warning during validated execution |

Known examples observed during Scheduling regression:

- Initial simulation state is invalid
- Validation Failed
- The schedule contains tanks with missing initial compositions

Do not mark these as regressions unless the test case explicitly expects them to be absent or their behavior changes unexpectedly.

## Stable Execution Paths In Scheduling UI

Prefer the following surfaces when they can validate the same behavior more reliably than direct canvas interaction.

| Goal | Preferred path | Avoid when possible | Notes |
| --- | --- | --- | --- |
| Open or validate event details | Event Summary Grid -> row -> details dialog | Raw Gantt-only selection | Easier to target and verify |
| Inspect track settings | Event Track Properties | Manual canvas inspection | Better for deterministic checks |
| Validate event edits | Event details dialog -> Apply -> Event Summary Grid or Trends | Visual-only timeline scan | Use explicit values whenever available |
| Open creation flows | Search or context-driven dialog entry points such as Add Resource | Canvas-first navigation | Prefer searchable and labeled controls |
| Validate execution after submit | Job Status | Waiting on transient toast only | Use explicit status transitions such as Queued, Running, Completed, or Failed |

If a test case was authored around Gantt gestures, document the stable equivalent path here instead of forcing automation through a brittle canvas sequence.

## Step Logging Template

Use this structure while executing a test case.

| Step | Intended action | Actual action taken | Expected result | Actual result | Evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | TBD | TBD | TBD | TBD | Screenshot, value, or note |

Example rows from validated Scheduling execution:

| Step | Intended action | Actual action taken | Expected result | Actual result | Evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | Open target model | Imported snapshot, then opened AcelenV1.0 | Model opens in Scheduling workspace | Model opened successfully | Browser snapshot and model name |
| 2 | Open event details | Used Event Summary Grid to open Receipt Event details | Event details are reachable without fragile Gantt selection | Details dialog opened successfully | Dialog title and visible fields |
| 3 | Edit event quantity | Changed Qnty to 1600 and applied | Change is accepted without immediate blocking error | Apply succeeded; follow-up verification remained partially judgment-based | Dialog value and post-apply UI state |
| 4 | Submit optimizer | Used stable submit path and opened Job Status | Job is created and status becomes visible | Job Status showed Queued | Job Status page |

## Optimizer Submission And Validation

Use this section when the test includes optimizer execution.

1. Record any model warnings visible before optimizer submission.
2. Submit optimizer from the stable dialog path.
3. Capture the exact submit inputs when they affect behavior.
4. Validate that Job Status reflects the expected lifecycle state.
5. Separate submit success from downstream optimization correctness.

Suggested evidence to capture:

- Submit dialog values
- Any warning text shown before confirmation
- Job Status state after submit
- Follow-up result page or downstream data change if the test case requires it

Known Scheduling-specific validation rule from the verified run:

- If optimizer submission succeeds and Job Status becomes visible with a concrete state such as Queued, treat submit-path validation as successful even if downstream optimization correctness still needs separate judgment.

## Pass Fail Blocked Rules

Use these rules for consistent result classification.

- Pass: The expected Scheduling behavior is observed and evidence is captured.
- Fail: The expected behavior is not observed and the difference is attributable to the tested change or product behavior.
- Blocked: Execution cannot continue because of environment access, missing model data, unrecoverable baseline issues, or tool limitations.

When marking Blocked, always record the exact blocker and the earliest failed step.

## Evidence Checklist

- Environment URL
- ADO plan, suite, and test case IDs
- Model or snapshot used
- Baseline warnings captured before edits
- Evidence for each state-changing step
- Final result with Pass, Fail, or Blocked classification

## Scheduling-Specific Notes

Use this section for durable project details that should survive across regression runs.

- Temporary upload workaround: copy local model files to a browser-accessible temp location before upload when direct source paths are blocked.
- Prefer non-canvas validation paths when Scheduling offers an equivalent grid, dialog, trend, or status page.
- TC 76283 is a good seed case for refining this runbook because it already exercised import, model open, event edit, trend check, and optimizer submission.
- When the UI still shows ambiguous results after an edit, classify the step carefully instead of forcing a false Pass. In the validated run, quantity edit follow-up in the grid remained partially ambiguous and required cautious interpretation.

## Pending Fill-In Items

- Add the active Scheduling regression environment list.
- Add the recurring ADO suites and their model mappings.
- Add more verified stable paths for the highest-value Scheduling scenarios.
- Add known baseline warnings per commonly used model.
- Add one worked example each for event editing, resource creation, and optimizer validation.