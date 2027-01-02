---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 569b62f031cb7020dc722251926ce585caf37338012596ba9d3946781a44fd40
title: Standard MCP Servers Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/references/servers/servers-reference.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c75181c101b60ee25433f8576ae4bdd447452915745b5183ceca03cf290db6bc
products:
  - Salesforce Platform
---
# Standard MCP Servers Reference

Salesforce provides a set of standard MCP servers that expose built-in platform and product capabilities. These servers are pre-configured by Salesforce and provide a fixed set of tools. Standard servers are disabled by default and can be enabled by an administrator, but their tool sets cannot be modified.

All servers enforce per-user authentication and respect Salesforce's standard security model: field-level security, object permissions, and sharing rules apply to every tool call.

## Salesforce MCP Server

- **[Salesforce](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.md)** - Access the full breadth of Salesforce through a library of skills and tools like Discover, Describe, and Dispatch

## SObject Servers

- **[SObject All](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-all.md)** - Full CRUD operations (create, read, update, delete) plus query and search across all Salesforce objects
- **[SObject Reads](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-reads.md)** - Read and query only, no mutations
- **[SObject Mutations](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-mutations.md)** - Create and update operations, no delete
- **[SObject Deletes](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-deletes.md)** - Delete operations only

## Product-Specific Servers

- **[Content Read-Only](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/content-readonly.md)** and **[Content Write](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/content-write.md)** - Get read and write access to Salesforce CMS assets including workspaces, channels, content, and folders
- **[Data 360](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data360-mcp.md)** - Query unified customer data in Data 360
- **[Headless 360 (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/headless-360-mcp.md)** - Access the full breadth of Salesforce Setup and platform capabilities through tools like Discover, Describe, and Dispatch.
- **[Insurance Design Advisor](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/insurance-design-advisor.md)** - Validate insurance product setup, pricing configuration, API payloads, and user permissions before runtime.
- **[Metadata Grounding](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/metadata-grounding.md)** - Discover and reuse Salesforce metadata from a connected org such as standard and custom objects and fields, Lightning web components (LWC), users, permission sets, flows, Apex classes, and so on.
- **[Tableau Next](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/tableau-next.md)** - Discover semantic models, query KPIs, and execute analytics
- **[CRM Analytics (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/crm-analytics-mcp.md)** - Discover analytics apps, inspect dataset schemas, run SAQL queries, and read dashboard and lens metadata
- **[Reports (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/reports-mcp.md)** - Discover report types, run saved reports and ad hoc report queries, create and update reports and custom report types, and read and refresh dashboards.
