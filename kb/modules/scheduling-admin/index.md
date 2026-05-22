# Scheduling Admin

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Administrative API/CLI ownership for model lifecycle operations, import, and environment-level command execution.
- Verified Against: `SchedulingAdmin/.../AdminAgent/Program.cs`, `ApiControllers/`, `Services/`, `Verbs/`
- Status: draft

## Purpose

This module covers administrative configuration surfaces and release/runtime manifest-adjacent coordination.

## System Boundary

- Upstream: operator CLI commands and admin API requests.
- Core: admin agent dual run modes (resource-agent mode and command mode).
- Downstream: model workspace/catalog services and scheduling app services.

## Key Paths

- `SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/Program.cs`
- `SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/ApiControllers/SchedulingAdminApiController.cs`
- `SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/ApiControllers/ModelTasksController.cs`
- `SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/ApiControllers/`
- `SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/Services/`
- `SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/Verbs/ImportVerb.cs`
- `SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/Verbs/CreateSchedulingModelVerb.cs`
- `SchedulingManifest/`

## Responsibilities

- Admin-level configuration behavior
- Manifest and deployment-adjacent coordination
- Support for environment-specific setup and metadata

## Run Mode Matrix

| Mode | Trigger | Path |
| --- | --- | --- |
| Agent mode | args contain `--ResourceAgentStartup:` | `RunAsync(AgentClass)` via resource agent pipeline |
| Command mode | no resource-agent startup argument | `HandleCommandAsync(args)` + command verbs |

## Entry Points

- `Program.Main(string[] args)` dual mode entry
- `RunAsAgent(args)` for resource-agent mode detection
- `HandleCommandAsync(args)` for CLI verb execution mode

## Cross-Module Coupling

| Coupling Point | Peer Module | Why It Matters |
| --- | --- | --- |
| Admin API surface | Scheduling Host | host and admin route boundaries must stay aligned |
| Model import/create operations | Scheduling Model | command/API output depends on workspace service behavior |
| Deployment/config context | Scheduling Manifest | environment consistency and startup assumptions |

## Debug Starting Points

- Start in `Program.Main` and verify whether request is routed to agent mode or command mode.
- For HTTP admin behavior, trace controllers under `ApiControllers/`.
- For CLI behavior, breakpoint `HandleCommandAsync` and target verb class in `Verbs/`.

## Failure Mode Checklist

| Symptom | First Check | Likely Next Module |
| --- | --- | --- |
| Command works locally but not in agent mode | run mode branch in `Program.Main` | Scheduling Host |
| Verb parsed but action not executed | verb registration path and delegate resolution | Scheduling Model |
| Admin endpoint unavailable | controller registration and middleware pipeline | Scheduling Host |
| Import/create behavior inconsistent | admin service to model workspace dependency path | Scheduling Model |

## Quick Validation Commands

- Build admin agent: `dotnet build Scheduling/SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/AspenTech.Psc.SchedulingModel.AdminAgent.csproj`
- Command help check: `dotnet run --project Scheduling/SchedulingAdmin/AspenTech.Psc.SchedulingModel.AdminAgent/AspenTech.Psc.SchedulingModel.AdminAgent.csproj -- --help`
