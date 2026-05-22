# Scheduling UI

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Frontend runtime ownership for Scheduling shell, workspace behavior, and UI-to-host/model request initiation.
- Verified Against: `UI/webpack.config.js`, `UI/package.json`, `UI/aus-workspace/shell/index.ts`, frontend defect patterns
- Status: draft

## Purpose

This module covers UI composition, view-level behavior, permission-gated interactions, and user preference persistence.

## System Boundary

- Upstream: user gestures, route navigation, screen/dialog activation.
- Downstream: host endpoints and model/optimizer APIs via service wrappers.
- UI layer is where permission gating and persistent client-side state usually diverge first.

## Key Paths

- `AspenTech.Psc.Scheduling.AgentProvider/UI/webpack.config.js`
- `AspenTech.Psc.Scheduling.AgentProvider/UI/package.json`
- `AspenTech.Psc.Scheduling.AgentProvider/UI/aus-workspace/shell/index.ts`
- `AspenTech.Psc.Scheduling.AgentProvider/UI/aus-workspace/shell/scheduling-shell.ts`
- `AspenTech.Psc.Scheduling.AgentProvider/UI/aus-workspace/shell/run-dialog/run-optimizer-dialog.ts`
- `AspenTech.Psc.Scheduling.AgentProvider/UI/aus-workspace/workspace/scheduling-workspace.ts`
- `AspenTech.Psc.Scheduling.AgentProvider/UI/aus-workspace/services/simulation-service.ts`
- `AspenTech.Psc.Scheduling.AgentProvider/UI/aus-workspace/services/simulator-service.ts`
- `AspenTech.Psc.Scheduling.AgentProvider/UI/aus-workspace/services/user-preferences-service.ts`
- `AspenTech.Psc.Scheduling.AgentProvider/Pages/Index.cshtml.cs`

## Responsibilities

- Workspace interaction behavior
- Grid rendering, filtering, and presentation logic
- View-only gating and action-level permissions
- User preference persistence for interactive tables/panels

## UI Feature Slices

| Slice | Primary Path | Coupled Backend Surface |
| --- | --- | --- |
| Workspace shell and navigation | `UI/aus-workspace/shell/` | Host page bootstrap + model APIs |
| Optimizer run dialog | `shell/run-dialog/run-optimizer-dialog.ts` | ScheduleOptimizer API + optimizer agent |
| Simulation behavior | `services/simulation-service.ts` | Simulator and scheduling model APIs |
| User preference persistence | `services/user-preferences-service.ts` | Host/model preference storage contract |

## Entry Points

- Webpack entries in `webpack.config.js`: `landingPage`, `scheduling`, `excelAddin`
- Scheduling shell bootstrap in `UI/aus-workspace/shell/index.ts`
- Workspace-level behavior in `UI/aus-workspace/workspace/scheduling-workspace.ts`

## Runtime Chain (Typical)

1. Webpack entry `scheduling/main` initializes workspace bundle.
2. Shell index imports/registers major shell components.
3. Shell or dialog triggers service calls.
4. Service wrapper calls host/model/optimizer endpoints.
5. Returned state maps back into screen/grid/panel render logic.

## Debug Starting Points

- For bundling issues, start in `webpack.config.js` and inspect output path settings.
- For runtime screen behavior, start in `shell/index.ts` then follow into shell submodules.
- For permission and state issues, inspect workspace services under `UI/aus-workspace/services/`.

## Failure Mode Checklist

| Symptom | First Check | Likely Next Module |
| --- | --- | --- |
| Bundle builds but screen fails at runtime | `shell/index.ts` import chain and component init order | Scheduling Host |
| Run optimizer button does nothing | run dialog event wiring and service invocation | Schedule Optimizer |
| Grid state not restored | `user-preferences-service.ts` get/set path | Scheduling Model |
| View-only still exposes actions | panel composition-level guard in shell/dialog | Scheduling Model |

## Quick Validation Commands

- Install dependencies: `cd Scheduling/AspenTech.Psc.Scheduling.AgentProvider/UI && npm install`
- Dev server: `npm run start`
- Development bundle once: `npm run build:dev-no-watch`
- Production bundle: `npm run build:prod`

## Related Knowledge

- [Frontend Fix Patterns](../../patterns/frontend-fix-patterns.md)
