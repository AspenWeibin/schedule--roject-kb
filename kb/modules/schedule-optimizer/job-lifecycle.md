# Optimizer Job Lifecycle

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Execution lifecycle from optimizer request intake to job result handling.
- Verified Against: `ScheduleOptimizer.Agent/TaskHandlers/ScheduleOptimizerTaskHandler.cs`, `SchedulingModel.ScheduleOptimizerApi/`
- Status: draft

## Lifecycle Stages

1. Request intake via Scheduling model optimizer API.
2. Task dispatch to optimizer agent handler.
3. Solve strategy and guard checks in handler flow.
4. Job state tracking and result handling through execution manager/job manager.

## Primary Anchors

- `ScheduleOptimizer/AspenTech.Psc.ScheduleOptimizer.Agent/TaskHandlers/ScheduleOptimizerTaskHandler.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ScheduleOptimizerApi/OptimizerExecutionManager.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ScheduleOptimizerApi/JobManager/`

## Validation Focus

- Task registration and task dispatch integrity.
- Horizon/fixed-window guard correctness.
- Job terminal state and result propagation consistency.
