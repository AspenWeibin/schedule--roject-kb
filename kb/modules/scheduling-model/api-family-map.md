# Model API Family Map

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: API family ownership and registration map for Scheduling model.
- Verified Against: `SchedulingModel/*/HostBuilderExtensions.cs`
- Status: draft

## Workspace Core

- `SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace/HostBuilderExtensions.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.Workspace/SchedulingModelManager.cs`

## Capability Families

- Gantt/Event: `GanttApi`, `GanttEventEditingApi`
- Case/Data: `CaseApi`, `ModelDataApi`, `InventoryGridApi`
- Optimizer: `ScheduleOptimizerApi`
- Simulator/Trends/UOM: `SimulatorApi`, `SimulationsApi`, `TrendsApi`, `UOMApi`
- Other: `GraphQL`, `DashboardApi`, `ReconciliationApi`, `CatalogApi`

## Change Impact Rule

- Any new UI-visible field must be aligned across API registration, domain composition, and DTO/contract surfaces.
- Any API family refactor must verify host registration path and consumer endpoint expectations.
