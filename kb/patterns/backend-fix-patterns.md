# Scheduling Backend Fix Patterns

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Reusable backend fix patterns for Scheduling model and optimizer behavior.
- Verified Against: Defect 102167, Defect 105951, and Defect 95415 change notes
- Status: draft

## 1) Rolling horizon optimization must skip fixed-window-only iterations

### Problem
Bug 102167 showed failures when rolling horizon iterations had no solvable window because fixed days consumed the entire horizon.

### Anti-pattern
Blindly iterating from initial to total horizon and running optimization even when `horizon <= fixedDays`.

### Fix
Added an early-continue guard before setting fixed/short-term windows and before simulation/solve.

```csharp
for (int currentHorizonDays = iterativeStrategy.initialHorizon; ...)
{
    if (currentHorizonDays <= fixedDays.Value)
    {
        continue;
    }

    SetFixedAndShortTermForRollingHorizon(request, currentHorizonDays, fixedDays.Value, shortTerm.Value);
    ...
}
```

### Rule
In iterative solvers, validate the effective optimization window before entering expensive simulation or solve steps.

### References
- Defect: 102167
- Changeset: C241756
- Area: Schedule optimizer task handling

## 2) Cross-type spec transitions must preserve values and remove stale duplicates

### Problem
Bug 105951 occurred when a blend spec switched between property and additive after blend material changes, causing inconsistent overrides.

### Anti-pattern
Create/update specs directly in separate collections without migration logic between `PropertySpecs` and `AdditiveValues`.

### Fix
Introduced `GetOrCreateAdditiveSpec` and `GetOrCreatePropertySpec` helpers:
- When creating target spec, copy values from the previous collection if present.
- Remove old entry after migration.
- Reused helpers in event handler update path.

```csharp
BlendAdditiveSpecValue additiveSpec = this.AdditiveValues.FirstOrDefault(add => add.Id == additiveId);
if (additiveSpec == null)
{
    additiveSpec = this.AdditiveValues.AddNew();
    additiveSpec.Id = additiveId;

    BlendPropertySpecValue propertySpec = this.PropertySpecs.FirstOrDefault(prop => prop.Id == additiveId);
    if (propertySpec != null)
    {
        additiveSpec.Minimum = propertySpec.Minimum;
        ...
        this.PropertySpecs.Remove(propertySpec);
    }
}
```

### Rule
When domain identity remains stable but subtype/category changes, implement explicit migration helpers to preserve semantic values and guarantee single-source ownership.

### References
- Defect: 105951
- Changeset: C241741
- Area: Blend event details and entity model

## 3) New response fields require synchronized request/response model updates

### Problem
Bug 95415 required exposing event attribute group names end-to-end, including backend API response shape.

### Anti-pattern
Adding UI field projection without extending backend response models and request builders.

### Fix
- Added `AttributeGroupNames` to response contract.
- Populated field from associated attribute groups in request summary composition.

```csharp
var associatedGroups = eventEntity.GetAssociatedAttributeGroups().Where(g => g != null).ToList();
summary.AttributeGroupNames = [.. associatedGroups.Select(g => g.Name)];
```

### Rule
Any newly visible UI aggregation field must be wired through backend composition and DTO contracts in the same change to avoid partial rollout.

### References
- Defect: 95415
- Changeset: C241765
- Area: Gantt case comparison API
