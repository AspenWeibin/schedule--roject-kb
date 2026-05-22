# Modules Index - Scheduling

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Module-first engineering map for cross-layer changes in Scheduling (UI + host + model + optimizer + admin).
- Verified Against: Scheduling project folders under `D:\Source\Releases\Main\Psc\Scheduling`
- Status: draft

## Role In This KB

Use this page as a system map, not just a folder index. Most real changes cross at least two modules.

## Cross-Layer Ownership Matrix

| Concern | Primary Module | Secondary Modules | First File To Open |
| --- | --- | --- | --- |
| Page bootstrap, middleware, auth pipeline | [Scheduling Host](scheduling-host/index.md) | Scheduling UI, Scheduling Model | `AspenTech.Psc.Scheduling.AgentProvider/Program.cs` |
| Screen behavior, panels, grid interactions | [Scheduling UI](scheduling-ui/index.md) | Scheduling Host, Scheduling Model | `AspenTech.Psc.Scheduling.AgentProvider/UI/aus-workspace/shell/index.ts` |
| Domain rules and API service registration | [Scheduling Model](scheduling-model/index.md) | Schedule Optimizer, Scheduling Host | `SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace/HostBuilderExtensions.cs` |
| Solve execution and horizon strategy | [Schedule Optimizer](schedule-optimizer/index.md) | Scheduling Model, Scheduling UI | `ScheduleOptimizer/AspenTech.Psc.ScheduleOptimizer.Agent/TaskHandlers/ScheduleOptimizerTaskHandler.cs` |
| Model creation/import/admin commands | [Scheduling Admin](scheduling-admin/index.md) | Scheduling Host, Scheduling Model | `SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/Program.cs` |

## Typical Cross-Module Request Paths

1. UI interaction path: UI shell action -> host route/controller -> model API registration -> domain/service execution.
2. Optimizer execution path: UI run action -> model optimizer API -> optimizer agent task handler -> job lifecycle/result callback.
3. Admin operation path: CLI/API call -> admin agent verb/controller -> model workspace/catalog services -> persistent model metadata updates.

## Current Module Pages

- [Scheduling Host](scheduling-host/index.md)
	- [Host Request Map](scheduling-host/request-map.md)
- [Scheduling UI](scheduling-ui/index.md)
	- [UI Screen And Service Map](scheduling-ui/screen-and-service-map.md)
- [Scheduling Model](scheduling-model/index.md)
	- [Model API Family Map](scheduling-model/api-family-map.md)
	- [Model Reconciliation Layer](scheduling-model/reconciliation-layer.md)
	- [Model Shared Foundation Layer](scheduling-model/shared-foundation-layer.md)
- [Schedule Optimizer](schedule-optimizer/index.md)
	- [Optimizer Job Lifecycle](schedule-optimizer/job-lifecycle.md)
- [Scheduling Admin](scheduling-admin/index.md)
	- [Admin Command And API Matrix](scheduling-admin/command-and-api-matrix.md)

## When To Start Here

- You need ownership first before code changes.
- A change may cross multiple projects.
- You are onboarding into Scheduling code areas.

## Next Expansion

- Add deeper child pages per module (UI screen map, model API family map, optimizer job lifecycle, admin command matrix).
- Link each child page into `progress.json` so deep-dive coverage is tracked and non-duplicated.
