# Scheduling Host

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: ASP.NET host runtime ownership including boot pipeline, route boundary, and UI/model integration seam.
- Verified Against: `AspenTech.Psc.Scheduling.AgentProvider/Program.cs`, `Controllers/AdminController.cs`, `Services/AdminServices.cs`
- Status: draft

## Purpose

This module owns host startup, endpoint wiring, static asset hosting, and UI-to-backend integration boundaries.

## System Boundary

- Upstream: browser requests, static UI bundles, agent startup environment.
- Downstream: `IConfigurationModelApplication`, data services, model directory/catalog integrations.
- This is the primary seam where UI, model, and admin services are composed together.

## Key Paths

- `AspenTech.Psc.Scheduling.AgentProvider/Program.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/SchedulingModelApplication.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/SchedulingAgentConfigurationProvider.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/Controllers/ModelsController.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/Controllers/ModelApplicationController.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/Controllers/Public/BpdHubController.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/Controllers/HealthCheckController.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/Controllers/AdminController.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/Services/AdminServices.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/Services/HealthMonitorService.cs`
- `AspenTech.Psc.Scheduling.AgentProvider/Pages/Index.cshtml.cs`

## Responsibilities

- Host startup and dependency wiring
- API endpoint exposure and hosting boundaries
- UI bundle serving and host integration points

## Request/Dependency Chain

1. `Program.Main` creates builder and configures SSL, logging, managed host, DI, middleware.
2. `InternalConfigureServices` wires platform data services, model application, admin/health services.
3. Controllers expose route boundary and delegate into model/admin services.
4. Razor pages (`Index.cshtml.cs`) bootstrap UI shell response headers and CSP.

## Entry Points

- `Program.Main(string[] args)` for host boot sequence and middleware composition
- `InternalConfigureServices(IServiceCollection services, IConfigurationRoot configuration)` for DI wiring and service registration
- `IndexModel.OnGetAsync` for main page render path and CSP behavior

## Key Contracts To Watch

- Service registration contract: singleton lifetimes for admin and health monitor services.
- Swagger/public API visibility rule: only public controller namespace included in generated doc.
- Ingress base path handling in swagger server URL (`/unified/UnifiedScheduling`).

## Typical Change Hotspots

- Startup and bootstrap configuration in `Program.cs`
- Controller route and API contract changes in `Controllers/`
- Host-to-UI integration and static asset routing

## Failure Mode Checklist

| Symptom | First Check | Likely Module After Host |
| --- | --- | --- |
| UI page loads blank | `Program.cs` middleware and static path setup | Scheduling UI |
| API route 404/401 | Controller route attributes and auth wiring | Scheduling Model |
| Service not resolved | `InternalConfigureServices` registration mismatch | Scheduling Model or Admin |
| Startup certificate/config issue | `ConfigureUnifiedSSL` vault replacement path | Infrastructure/ops config |

## Debug Starting Points

- Place first breakpoint in `Program.Main` to confirm startup path and environment.
- Place second breakpoint in `InternalConfigureServices` to verify service registrations.
- For page load failures, breakpoint `Pages/Index.cshtml.cs` in `OnGetAsync`.

## Quick Validation Commands

- Build host only: `dotnet build Scheduling/AspenTech.Psc.Scheduling.AgentProvider/AspenUnified.SchedulingServices.csproj`
- Run host locally: `dotnet run --project Scheduling/AspenTech.Psc.Scheduling.AgentProvider/AspenUnified.SchedulingServices.csproj`
