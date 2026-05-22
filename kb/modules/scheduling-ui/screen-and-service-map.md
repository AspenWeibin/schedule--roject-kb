# UI Screen And Service Map

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Screen-level ownership and service call map for Scheduling UI.
- Verified Against: `UI/aus-workspace/shell/`, `UI/aus-workspace/services/`, `webpack.config.js`
- Status: draft

## Screen Anchors

- `UI/aus-workspace/shell/scheduling-shell.ts`
- `UI/aus-workspace/shell/run-dialog/run-optimizer-dialog.ts`
- `UI/aus-workspace/workspace/scheduling-workspace.ts`

## Service Anchors

- `UI/aus-workspace/services/simulation-service.ts`
- `UI/aus-workspace/services/simulator-service.ts`
- `UI/aus-workspace/services/user-preferences-service.ts`

## UI-to-Backend Chain

1. Screen/dialog interaction triggers service call.
2. Service wrapper invokes host/model/optimizer endpoint.
3. Response maps back to screen state and grid/panel rendering.

## Validation Focus

- Screen action wiring and command propagation.
- Service endpoint path and payload compatibility.
- View-only gating and persisted UI state consistency.
