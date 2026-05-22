# Model Shared Foundation Layer

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Shared infrastructure and contract ownership under SchedulingModel, including infrastructure interfaces, shared data contracts, and manager-level abstractions.
- Verified Against: `SchedulingModel/AspenTech.Psc.SchedulingModel.Infrastructure`, `SchedulingModel/AspenTech.Psc.SchedulingModel.SharedDataContracts`, `SchedulingModel/AspenTech.Psc.SchedulingModel.ScheduleManager`, `SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace`
- Status: draft

## Purpose

Use this page when the issue is not isolated to one API slice and instead affects shared contracts, interfaces, or manager-level orchestration across multiple SchedulingModel families.

## Foundation Layers

| Layer | Representative projects | Main concern |
| --- | --- | --- |
| Shared contracts | `SharedDataContracts` | DTO and payload definitions reused by multiple API surfaces |
| Infrastructure abstractions | `Infrastructure` | Common interfaces and abstractions such as schedule manager contracts |
| Runtime orchestration neighbors | `Workspace`, `ScheduleManager` | Model manager wiring and shared schedule behavior |

## Key Anchors

- `SchedulingModel/AspenTech.Psc.SchedulingModel.SharedDataContracts/AspenTech.Psc.SchedulingModel.SharedDataContracts.csproj`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.Infrastructure/IScheduleManager.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.Infrastructure/AspenTech.Psc.SchedulingModel.Infrastructure.csproj`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ScheduleManager/GlobalScheduleManager.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace/SchedulingModelManager.cs`

## When To Start Here

- Multiple API families fail with the same contract or semantic drift.
- Request handlers are correct, but shared abstractions produce inconsistent behavior.
- A fix must be reused by model-data, gantt, optimizer, and reconciliation paths together.

## Investigation Order

1. Validate shared DTO and contract shape in `SharedDataContracts`.
2. Validate shared interfaces and helper abstractions in `Infrastructure`.
3. Trace manager-level behavior in `ScheduleManager` and `Workspace`.
4. Return to concrete API family pages after owning shared layer is identified.

## Related Pages

- [Scheduling Model](index.md)
- [Model API Family Map](api-family-map.md)
- [Model Reconciliation Layer](reconciliation-layer.md)
