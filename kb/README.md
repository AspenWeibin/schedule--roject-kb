# Knowledge Base Index - Scheduling Project Workspace

This knowledge base documents the Scheduling project workspace. The preferred reading order is:

1. Find the owning module first.
2. Follow a cross-layer flow only when the change spans UI, host, model, and optimizer.
3. Use fix patterns, runbooks, and troubleshooting pages as supporting material.

## Start Here

- [Welcome](welcome.md)
- [Table of Contents](table-of-contents.md)
- [Project Map](project-map.md)
- [How To Use This KB](how-to-use.md)
- [Progress Dashboard](progress.md)
- [Progress Source Data](progress.json)

## Information Model

The target structure for this KB is:

```text
modules         -> who owns the code
flows           -> how UI, host, model, and optimizer connect
patterns        -> reusable fix and review knowledge
runbooks        -> how to build, validate, and operate
troubleshooting -> how to isolate failures
```

## Modules

Use module pages when ownership is not yet clear.

- [Modules Index](modules/index.md)
- [Scheduling Host](modules/scheduling-host/index.md)
- [Scheduling UI](modules/scheduling-ui/index.md)
- [Scheduling Model](modules/scheduling-model/index.md)
- [Schedule Optimizer](modules/schedule-optimizer/index.md)
- [Scheduling Admin](modules/scheduling-admin/index.md)

## Cross-Layer Flows

- [Flows Index](flows/index.md)

## Reusable Patterns

`patterns/` is now the primary physical location for maintained pattern pages.

- [Patterns Index](patterns/index.md)
- [Frontend Fix Patterns](patterns/frontend-fix-patterns.md)
- [Backend Fix Patterns](patterns/backend-fix-patterns.md)

## Runbooks

- [Runbooks Index](runbooks/index.md)

## Troubleshooting

- [Troubleshooting Index](troubleshooting/index.md)

## Legacy Compatibility

The legacy `defects/` folder remains available for historical links.

- [Defects Index (Compatibility)](defects/index.md)

## Workspace

- Location: `D:\Source\Releases\Main\Psc\Scheduling`
- Scope: Scheduling project knowledge including host, UI, model, optimizer, and reusable defect-to-pattern insights.

## Progress Workflow

Use `progress.json` as the single source of truth, then regenerate `progress.md`:

1. Update statuses in `progress.json`.
2. Run `node _build-progress.js` under `.github/kb`.
3. Review generated `progress.md` before commit.

## Maintenance Rules

1. Keep documentation aligned with actual project structure.
2. Update KB pages when module boundaries, startup paths, or validation procedures change.
3. Mark unknown facts as `TBD` or `Pending confirmation` instead of guessing.

## Page Metadata Template

New KB pages must include a `Metadata` section near the top using the fields below.

```markdown
## Metadata

- Owner: <name or TBD>
- Backup Owner: <name or TBD>
- Last Updated: YYYY-MM-DD
- Scope: <one-sentence scope of the page>
- Verified Against: <code path or version this page was verified against>
- Status: draft | verified | stale
```
