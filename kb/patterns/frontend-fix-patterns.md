# Scheduling Frontend Fix Patterns

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Reusable frontend fix patterns for Scheduling UI behavior and grid surfaces.
- Verified Against: Defect 95415 and Defect 105456 change notes
- Status: draft

## 1) Grid column rollout must include value formatting, filter value, and i18n key

### Problem
Bug 95415 reported that event group attributes were not available as selectable columns in case comparison.

### Anti-pattern
Only adding a new field in one layer (for example, data only or UI only) causes hidden or unusable grid columns.

### Fix
- Added a dedicated column definition for `attributeGroupNames`.
- Reused one formatter across `valueGetter`, `filterValueGetter`, and tooltip.
- Added enum and data model field support.
- Added i18n key `attributeGroupNames`.

```ts
{
  headerName: Resources.caseComparisonSummary.attributeGroupNames,
  field: "attributeGroupNames",
  ausField: EventGridColumnType.AttributeGroupNames,
  filter: "agSetColumnFilter",
  valueGetter: (params) => this.formatAttributeGroupNames((params.data as IGanttComparisonEventSummary)?.attributeGroupNames),
  filterValueGetter: (params) => this.formatAttributeGroupNames((params.data as IGanttComparisonEventSummary)?.attributeGroupNames),
}
```

### Rule
For every new grid-visible domain field, update all four surfaces together: data contract, UI enum/model, column config, and locale resource.

### References
- Defect: 95415
- Changeset: C241765
- Area: Scheduling UI case comparison

## 2) View-only mode must gate interactive panels and execution controls

### Problem
Bug 105456 (with 105461/105488 in same changeset) fixed script dialog and execution behavior inconsistencies.

### Anti-pattern
Interactive test/execute UI is always mounted regardless of workspace permission mode.

### Fix
- Custom Script Test panel is now only inserted when workspace is not view-only.
- Execute grid now restores and persists table state via user preferences key.
- Runtime state cleanup sets `isRunning = false` after async completion.

```ts
if (!this.workspace.isViewOnly) {
  panels.unshift({ id: SchedulingPanelType.CustomScriptTest, ... });
}
```

```ts
this.userPreferencesService.get(CustomScriptsUserPreferences.EXECUTE_SCRIPTS_TABLESTATES).then(tableState => {
  this.createGrid();
  this.getData(tableState);
});
```

### Rule
Permission gating should happen at panel composition level, not only at click handler level; otherwise hidden state still leaks into execution paths.

### References
- Defect: 105456 (co-fixed: 105461, 105488)
- Changeset: C241727
- Area: Scheduling custom scripts UI
