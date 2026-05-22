# Schedule Optimizer

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Optimizer execution lifecycle ownership for Scheduling, including task dispatch, horizon strategy, and job result flow.
- Verified Against: `ScheduleOptimizer/.../Agent/Program.cs`, `TaskHandlers/`, and `SchedulingModel.ScheduleOptimizerApi`
- Status: draft

## Purpose

This module owns optimization loops, horizon strategies, simulation boundaries, and solve execution safeguards.

## System Boundary

- Upstream: model optimizer API requests and UI run actions.
- Core: optimizer task-agent process and task handlers.
- Downstream: job/result manager path in SchedulingModel optimizer API.

## Key Paths

- `ScheduleOptimizer/AspenTech.Psc.ScheduleOptimizer.Agent/Program.cs`
- `ScheduleOptimizer/AspenTech.Psc.ScheduleOptimizer.Agent/TaskHandlers/ScheduleOptimizerTaskHandler.cs`
- `ScheduleOptimizer/AspenTech.Psc.ScheduleOptimizer.Agent/Support/`
- `ScheduleOptimizer/AspenTech.Psc.ScheduleOptimizer.Agent/App.config`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ScheduleOptimizerApi/OptimizerExecutionManager.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ScheduleOptimizerApi/JobManager/`

## Responsibilities

- Iterative horizon strategy logic
- Optimization window validation guards
- Simulation and solve loop orchestration

## Execution Lifecycle

1. Task-agent bootstrap in optimizer `Program.Main`.
2. Task registration via `AddTaskExecutionHandler<TaskHandlers.ScheduleOptimizerTaskHandler>()`.
3. Handler executes optimizer flow with strategy and guard logic.
4. `OptimizerExecutionManager` and `JobManager` coordinate result lifecycle and status.

## Entry Points

- `Program.Main(string[] args)` for task-agent bootstrap and logging setup
- `ConfigureServices(IServiceCollection services, IConfigurationRoot configuration)` for optimizer service graph
- `TaskHandlers.ScheduleOptimizerTaskHandler` as task execution handler entry

## Cross-Module Coupling

| Coupling Point | Peer Module | Why It Matters |
| --- | --- | --- |
| Run command and options payload | Scheduling UI | UI request shape must match optimizer contract |
| API dispatch and job creation | Scheduling Model | Execution manager/job manager define lifecycle semantics |
| Startup, config, environment | Scheduling Host/Admin | task-agent configuration and runtime dependencies |

## Debug Starting Points

- First breakpoint in optimizer `Program.Main` to confirm task-agent startup path.
- Second breakpoint in `ScheduleOptimizerTaskHandler` for execution request intake.
- For run lifecycle issues, inspect `OptimizerExecutionManager` and `JobManager` flow.

## Failure Mode Checklist

| Symptom | First Check | Likely Next Module |
| --- | --- | --- |
| Task never starts | agent startup + task handler registration | Scheduling Model |
| Task starts but no results | `OptimizerExecutionManager` and job state transitions | Scheduling UI |
| Horizon/fixed-window edge case | handler guard logic and strategy parameter validation | Scheduling Model |
| Environment-specific run failure | `App.config` and external dependency configuration | Scheduling Admin |

## Quick Validation Commands

- Build optimizer agent: `dotnet build Scheduling/ScheduleOptimizer/AspenTech.Psc.ScheduleOptimizer.Agent/AspenTech.Psc.ScheduleOptimizer.Agent.csproj`
- Run optimizer tests: `dotnet test Scheduling/X_SchedulingTests/ScheduleOptimizerUnitTests/ScheduleOptimizerUnitTests.csproj`

## Related Knowledge

- [Backend Fix Patterns](../../patterns/backend-fix-patterns.md)
