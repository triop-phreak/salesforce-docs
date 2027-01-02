---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 527765b3d84216dbe895f1859775245d60ab9ab857f2922f2082573ebee56855
title: APIs from API Catalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/custom-servers/api-catalog.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/api-catalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16f1db7febac2b2e8f604c281108c816dae21d40150c06663265780d65d63269
products:
  - Salesforce Platform
---
# APIs from API Catalog

The Salesforce API Catalog is a curated registry of REST API endpoints that admins can map to custom MCP tools through the Setup UI. Rather than writing integration code, you select an endpoint from the catalog, configure its parameters, and publish it as a named tool on a custom server.

## How It Works

You configure API Catalog-backed tools through the custom server Setup UI. Browse or search the catalog for an endpoint, set any fixed parameters, name the tool, and publish.

When an agent invokes the tool, the MCP server makes the corresponding REST API call using the authenticated user's credentials. All calls respect the user's object permissions and field-level security.

## When to Use This

**Use API Catalog tools when:**

- The operation exists as a Salesforce REST endpoint that isn't covered by the standard pre-configured servers (SObject tools, Invocable Actions, Data 360, or Tableau).
- You're working with product-specific Connect APIs (Billing, CPQ, Field Service, Health Cloud, etc.) that have structured endpoints beyond basic SObject CRUD.

**Use [Invocable Actions](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/invocable-actions.md) instead when:**

- The operation requires server-side logic that isn't expressed as a single REST API call — for example, multi-step business logic, conditional branching, or operations that need to span multiple calls.
- You want admin-maintainable automation using Flow Builder rather than a fixed API endpoint.

## Example Use Cases

- **Billing operations**: An agent helping sales reps answer customer billing questions invokes a Salesforce Billing API endpoint to retrieve invoice status, payment history, or outstanding balance — without giving the agent broad SObject access to billing records.

- **Field Service scheduling**: An agent coordinating field service appointments invokes a Field Service Connect API to check technician availability and schedule a visit, using the structured scheduling endpoints rather than direct SObject manipulation.

## Limitations

- Only endpoints registered in the API Catalog are available for selection. Not every Salesforce API endpoint is cataloged at GA — coverage expands over time.
- Fixed parameters are set at configuration time and cannot be overridden by the agent at runtime. Parameters left open can be passed by the agent at call time.
- Each tool maps to a single REST endpoint. Operations that require multiple API calls should use Flows or Invocable Actions, which can orchestrate multiple calls server-side.
- API Catalog tools run as the authenticated user — the same permissions and rate limits apply as they would to any REST API call made by that user.

## See Also

[Manage Salesforce Hosted MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_manage_salesforce_hosted_mcp_servers.htm&type=5)
