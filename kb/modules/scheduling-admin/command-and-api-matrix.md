# Admin Command And API Matrix

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Admin run-mode split and operation matrix for command and API pathways.
- Verified Against: `SchedulingAdmin/.../Program.cs`, `ApiControllers/`, `Verbs/`
- Status: draft

## Run Modes

- Agent mode: `--ResourceAgentStartup:` present, runs resource-agent pipeline.
- Command mode: no resource-agent startup argument, runs verb command path.

## Operation Anchors

- API controllers:
  - `ApiControllers/SchedulingAdminApiController.cs`
  - `ApiControllers/ModelTasksController.cs`
- Command verbs:
  - `Verbs/ImportVerb.cs`
  - `Verbs/CreateSchedulingModelVerb.cs`

## Validation Focus

- Run mode branch correctness in `Program.Main`.
- Verb registration and delegate resolution.
- Controller availability and middleware integration.
- Model workspace side-effect consistency.
