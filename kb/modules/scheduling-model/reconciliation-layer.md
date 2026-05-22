# Model Reconciliation Layer

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Reconciliation-specific backend ownership under SchedulingModel, including request boundary, data contracts, and GraphQL reconciliation mutations.
- Verified Against: `SchedulingModel/AspenTech.Psc.SchedulingModel.ReconciliationApi`, `SchedulingModel/AspenTech.Psc.SchedulingModel.GraphQL`
- Status: draft

## Purpose

Use this page when the issue is about reconciliation correctness, reconciliation data accept/fetch flows, or reconciliation mutation/query behavior.

## Quick Routing

| If the symptom is mainly about | Start from |
| --- | --- |
| Reconciliation request/response API behavior | `ReconciliationApiController.cs` |
| Reconciliation acceptance and data transformation | `ReconciliationManager/*` classes |
| Reconciliation GraphQL mutation behavior | `GraphQL/MutationTypes/ModelReconciliationMutationsGraphType.cs` |

## Primary Project Cluster

- `SchedulingModel/AspenTech.Psc.SchedulingModel.ReconciliationApi/`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.GraphQL/`

## Key Anchors

- `SchedulingModel/AspenTech.Psc.SchedulingModel.ReconciliationApi/ReconciliationApiController.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ReconciliationApi/ReconciliationManager/ReconciliationDataContracts.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ReconciliationApi/ReconciliationManager/AcceptReconciliationDataRequest.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.ReconciliationApi/ReconciliationManager/GetAllReconciliationDataRequest.cs`
- `SchedulingModel/AspenTech.Psc.SchedulingModel.GraphQL/MutationTypes/ModelReconciliationMutationsGraphType.cs`

## Investigation Order

1. Confirm request entry boundary in `ReconciliationApiController.cs`.
2. Trace manager-level reconciliation data flow in `ReconciliationManager/`.
3. If issue is mutation/query surface, verify GraphQL reconciliation types.
4. If issue appears across multiple API families, switch to shared foundation layer.

## Related Pages

- [Scheduling Model](index.md)
- [Model API Family Map](api-family-map.md)
- [Model Shared Foundation Layer](shared-foundation-layer.md)
- [Backend Fix Patterns](../../patterns/backend-fix-patterns.md)
