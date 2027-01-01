---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40f64ad5a102d057f17397135dbc480928cbfd7df6a6cb16862d515887d5596f
title: Products Supporting MCP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/products-supporting-mcp.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/products-supporting-mcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaa0a1f6387af0a55cf5f9ccbdc870cff840cd8b4054f191c93a8fc61c84fa61
products:
  - Salesforce Platform
---
# Products Supporting MCP

Many Salesforce products are available through pre-built integrations in Hosted MCP Servers. These integrations give AI agents secure access to your data, automation, and analytics without requiring custom integration work.

## Salesforce

[Salesforce](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.html) (`platform/headless`) — Access the full breadth of Salesforce through a single connection. A small set of tools, including Discover, Describe, and Dispatch, is backed by a library of almost 1,700 Salesforce skills and counting. To learn more, see [About the Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/salesforce-mcp-server.md).



## Apex Invocable Actions

Expose Apex classes annotated with `@InvocableMethod` as custom MCP tools. The right choice for business logic, data validation, and multi-step operations that go beyond basic record operations. [Learn more about `@InvocableMethod`](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm).

## AuraEnabled Apex Methods

Expose Apex methods annotated with `@AuraEnabled` as custom MCP tools. If your org already has Lightning components backed by `@AuraEnabled` controller methods, those same methods can be surfaced to AI agents — no new code required. [Learn more about `@AuraEnabled`](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_AuraEnabled.htm).

## Apex REST Methods

Custom Apex REST endpoints (classes annotated with `@RestResource`) can be exposed as MCP tools. Use these when you have existing custom REST APIs built on the Salesforce platform that agents should be able to call. [Learn more about Apex REST](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_rest.htm).

## APIs from API Catalog

REST API endpoints registered in the Salesforce API Catalog can be mapped to custom tools. This includes standard platform APIs and a growing subset of product-specific [Connect APIs](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_overview.htm). There are thousands of Connect API endpoints across Salesforce products, but not all are in the catalog. Connect APIs are authored by Salesforce — customers cannot create their own.

## CRM Analytics (Beta)

[CRM Analytics](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/crm-analytics-mcp.html) — Discover analytics apps, inspect dataset schemas, run SAQL queries, and read dashboard and lens metadata. Read-only and available on sandbox and scratch orgs only.

## Data 360

[Data 360](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data-cloud-sql.html) — Query unified customer data in Data 360 using SQL.

## Flows

Lightning Flows exposed as custom MCP tools. Reuse declarative automation you've already built in Flow Builder without writing integration code. [Learn more about Flow Builder](https://help.salesforce.com/s/articleView?id=sf.flow.htm).

## Prompts from Prompt Builder

Prompt templates created in Prompt Builder exposed as MCP prompts, surfacing your organization's curated, admin-approved templates directly in compatible MCP clients. Client support for MCP prompts varies — check your client before relying on this capability. See the Prompt Builder documentation for details.

## Reports (Beta)

[Reports](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/reports-mcp.html) — Discover report types, run saved reports and ad hoc report queries, create and update reports and custom report types, and read and refresh dashboards. The Reports server includes read and write tools.

## SObject Access

Multiple pre-configured SObject servers are available to allow access to standard and custom objects in your org via the MCP protocol. Each provides administrators different levels of control over which operations they expose:

- [SObject All](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-all.html) (`platform/sobject-all`) — Full CRUD: create, read, update, delete, query, search
- [SObject Reads](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-reads.html) (`platform/sobject-reads`) — Read and query only (no mutations)
- [SObject Mutations](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-mutations.html) (`platform/sobject-mutations`) — Create and update (no delete)
- [SObject Deletes](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-deletes.html) (`platform/sobject-deletes`) — Delete operations only

All SObject tools respect each user's field-level security, object permissions, and sharing rules.

## Tableau Next

[Tableau Next](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/tableau-next.html) (`analytics/tableau-next`) — Discover semantic models, retrieve dashboard and visualization metadata, query KPIs, and run natural-language analytical questions via the Analytics Agent.
