# Scheduling Model

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Backend and domain capability map for SchedulingModel, including API families, reconciliation, and shared foundation layers.
- Verified Against: `SchedulingModel/.../Workspace/HostBuilderExtensions.cs`, `SchedulingModelManager.cs`, API `HostBuilderExtensions.cs` files
- Status: draft

## Start Here

Use this page when the change is clearly backend/model-side, but you still need to determine the owning layer.

| If the question is mainly about | Start from | Why |
| --- | --- | --- |
| Which API slice or handler owns a request or response | [Model API Family Map](api-family-map.md) | API families define request-facing ownership and registration boundaries. |
| Reconciliation data acceptance, reconciliation data fetch, or reconciliation mutations | [Model Reconciliation Layer](reconciliation-layer.md) | Reconciliation is a dedicated capability cluster with its own request and GraphQL paths. |
| Shared contracts, infrastructure abstractions, and manager-level runtime wiring | [Model Shared Foundation Layer](shared-foundation-layer.md) | Shared layers affect multiple API families at once and need separate ownership reasoning. |
| Host middleware, ASP.NET startup, or controller exposure boundary | [Scheduling Host](../scheduling-host/index.md) | Host owns process startup and route entry boundary. |

## System Boundary

- Upstream: host controllers and UI-triggered API requests.
- Downstream: optimizer APIs, simulator APIs, reporting, reconciliation, and persistent model state.
- This is the highest business-density module in Scheduling.

## Layer Navigation

Use Scheduling Model as a layered backend capability with three high-value child pages:

| Layer | Start here when | Current KB page |
| --- | --- | --- |
| API families | You need to locate ownership among API slices and request-facing projects. | [Model API Family Map](api-family-map.md) |
| Reconciliation | You are debugging reconciliation flows, acceptance/update, or reconciliation query/mutation paths. | [Model Reconciliation Layer](reconciliation-layer.md) |
| Shared foundation | You are touching shared contracts, infrastructure interfaces, manager wiring, or cross-API abstractions. | [Model Shared Foundation Layer](shared-foundation-layer.md) |

## Key Paths

- `SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace/HostBuilderExtensions.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace/SchedulingModelManager.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace/SchedulingModelVersionControl.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace/ApplicationEventHub.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.GanttApi/HostBuilderExtensions.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ScheduleOptimizerApi/HostBuilderExtensions.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ReconciliationApi/HostBuilderExtensions.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.CaseApi/HostBuilderExtensions.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ModelDataApi/HostBuilderExtensions.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.GraphQL/HostBuilderExtensions.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.Infrastructure/AspenTech.Psc.SchedulingModel.Infrastructure.csproj`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.SharedDataContracts/AspenTech.Psc.SchedulingModel.SharedDataContracts.csproj`
- `EntityModel/`

## Responsibilities

- Domain entity behavior and invariants
- Spec/value ownership and migration logic
- DTO/contract alignment with backend response shape

## Backend Ownership Map

| Question shape | Best starting projects | What you are usually looking for |
| --- | --- | --- |
| Request ownership and API registration | `CaseApi`, `ModelDataApi`, `GanttApi`, `InventoryGridApi`, `FlowsheetApi`, `DashboardApi`, `GraphQL` | Controller/handler boundaries and API family registration points. |
| Optimizer-adjacent model behavior | `ScheduleOptimizerApi`, `ScheduleManager`, `SimulationsApi`, `SimulatorApi` | Request-to-job semantics and runtime orchestration neighbors. |
| Reconciliation behavior and data flow | `ReconciliationApi`, `GraphQL` reconciliation mutation/query types | Reconciliation request/response mapping and data acceptance workflow. |
| Shared abstractions and cross-API contracts | `Infrastructure`, `SharedDataContracts`, `Workspace`, `ScheduleManager` | Reusable interfaces, DTOs, manager contracts, and shared options/helpers. |

## Child Pages

- [Model API Family Map](api-family-map.md)
- [Model Reconciliation Layer](reconciliation-layer.md)
- [Model Shared Foundation Layer](shared-foundation-layer.md)

## Cross-Layer Change Chain

1. UI/host requirement introduces contract or behavior change.
2. Corresponding model API family registration and service composition updated.
3. Domain manager/entity behavior or reconciliation/shared-layer logic updated.
4. DTO/contract alignment validated against UI and/or optimizer consumers.

## Debug Starting Points

- Start at `AddSchedulingWorkspaceServices` to confirm service graph registration.
- For model state and event propagation, inspect `SchedulingModelManager` and `ApplicationEventHub`.
- For endpoint behavior mismatch, trace the target API module `HostBuilderExtensions.cs` first.
- For reconciliation-specific issues, pivot to [Model Reconciliation Layer](reconciliation-layer.md).
- For cross-API contract issues, pivot to [Model Shared Foundation Layer](shared-foundation-layer.md).

## Failure Mode Checklist

| Symptom | First Check | Likely Next Module |
| --- | --- | --- |
| Endpoint exists but logic not applied | API family registration path and service lifetime | Scheduling Host |
| UI field missing or stale | DTO composition path and mapping logic | Scheduling UI |
| Event/spec migration inconsistent | entity/value migration helpers and manager workflow | Schedule Optimizer |
| Behavior differs by environment | workspace config options and model manager config section | Scheduling Host/Admin |

## Quick Validation Commands

- Build SchedulingModel solution area: `dotnet build Scheduling/SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace/AspenTech.Psc.SchedulingModel.Workspace.csproj`
- Run focused tests (example): `dotnet test Scheduling/X_SchedulingTests/SchedulingSpecFlowTests/SchedulingAgentSpecFlowTests.csproj`

## Related Knowledge

- [Backend Fix Patterns](../../patterns/backend-fix-patterns.md)
