# Scheduling Project Map

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Module ownership map and workspace entry guide for the Scheduling project.
- Verified Against: Scheduling workspace structure under `D:\Source\Releases\Main\Psc\Scheduling`
- Status: draft

## How To Use

1. Identify the owning module from the table below.
2. Open the module page first.
3. Use patterns, runbooks, and troubleshooting pages as supporting material.

## Workspace Scope

- Root: `D:\Source\Releases\Main\Psc\Scheduling`
- Core projects: `AspenTech.Psc.Scheduling.AgentProvider`, `SchedulingModel`, `ScheduleOptimizer`, `EntityModel`, `SchedulingAdmin`, `SchedulingManifest`
- Supporting test projects: `X_SchedulingTests`, `Testing`

## Module Groups

| Module | Responsibility | Entry Page | Primary Path |
| --- | --- | --- | --- |
| Scheduling Host | Host startup, endpoint wiring, static assets, integration boundary | [Scheduling Host](modules/scheduling-host/index.md) | `AspenTech.Psc.Scheduling.AgentProvider/` |
| Scheduling UI | Frontend interactions, grids, permission-gated panels, preference state | [Scheduling UI](modules/scheduling-ui/index.md) | `AspenTech.Psc.Scheduling.AgentProvider/` |
| Scheduling Model | Domain entities, business rules, data-shape consistency | [Scheduling Model](modules/scheduling-model/index.md) | `SchedulingModel/`, `EntityModel/` |
| Schedule Optimizer | Iterative horizon strategy and solve-loop behavior | [Schedule Optimizer](modules/schedule-optimizer/index.md) | `ScheduleOptimizer/` |
| Scheduling Admin | Administrative configuration and manifest-adjacent ownership | [Scheduling Admin](modules/scheduling-admin/index.md) | `SchedulingAdmin/`, `SchedulingManifest/` |

## Supporting Navigation

- [Modules Index](modules/index.md)
- [Patterns Index](patterns/index.md)
- [Flows Index](flows/index.md)
- [Runbooks Index](runbooks/index.md)
- [Troubleshooting Index](troubleshooting/index.md)

## Compatibility

- Legacy entry: [Defects Index](defects/index.md)
