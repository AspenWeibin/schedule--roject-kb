# Host Request Map

## Metadata

- Owner: TBD
- Backup Owner: TBD
- Last Updated: 2026-05-22
- Scope: Route-to-service-to-model request map for Scheduling host.
- Verified Against: `AspenTech.Psc.Scheduling.AgentProvider/Program.cs`, `Controllers/`, `Services/`
- Status: draft

## Route Families

- `Controllers/ModelsController.cs`
- `Controllers/ModelApplicationController.cs`
- `Controllers/AdminController.cs`
- `Controllers/Public/BpdHubController.cs`
- `Controllers/HealthCheckController.cs`

## Request Map (Host Perspective)

1. HTTP request enters ASP.NET middleware pipeline configured in `Program.Main`.
2. Route dispatch selects controller action.
3. Controller delegates into service/model application boundary.
4. Service/model result returns through controller action response.

## Validation Focus

- Route attribute and auth policy consistency.
- Controller input/output contract consistency with UI/model expectations.
- Service registration/lifetime correctness in `InternalConfigureServices`.
