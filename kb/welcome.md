# Welcome - Scheduling Project KB

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Entry page for the Scheduling project knowledge base, including read order and first pages to open.
- Verified Against: `.github/kb` structure and project folders under `D:\Source\Releases\Main\Psc\Scheduling`
- Status: draft

## Purpose

This KB is for code-oriented work in the Scheduling project workspace. It answers:

- which module owns the change
- how UI, host, model, and optimizer connect across layers
- which reusable fix patterns already exist
- which runbook or troubleshooting page to open next

## Read Order

1. Start with [Project Map](project-map.md) to identify the owning project area.
2. Open the relevant page under [Modules](modules/index.md).
3. If the issue spans multiple layers, open [Flows Index](flows/index.md).
4. Use [Patterns Index](patterns/index.md), [Runbooks Index](runbooks/index.md), and [Troubleshooting Index](troubleshooting/index.md) as supporting material.

## Current Information Model

- `modules` - who owns the code
- `flows` - how multiple layers connect
- `patterns` - reusable fix and review knowledge
- `runbooks` - build, validate, and operation steps
- `troubleshooting` - failure-isolation entry points

## First Pages To Open

- [Table of Contents](table-of-contents.md)
- [Project Map](project-map.md)
- [How To Use This KB](how-to-use.md)
- [Modules Index](modules/index.md)
- [Patterns Index](patterns/index.md)

## Workspace Snapshot

- Project root: `D:\Source\Releases\Main\Psc\Scheduling`
- Host and UI entry project: `AspenTech.Psc.Scheduling.AgentProvider`
- Core backend/domain projects: `SchedulingModel`, `ScheduleOptimizer`, `EntityModel`
- Supporting projects: `SchedulingAdmin`, `SchedulingManifest`, `X_SchedulingTests`, `Testing`
