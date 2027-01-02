---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcd66536135c83ce0a10f8270f8620bfdde3b065d8a5640051c909bfb2e9d7dd
title: Data 360 Legacy MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/references/servers/data-cloud-sql.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data-cloud-sql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d734a3e55bcfb3a159a85dcb078fb6dabd587c10d55e884ec71775129e420f9
products:
  - Salesforce Platform
---
# Data 360 Legacy MCP Server

The `data/data-cloud-queries` server lets AI agents query and explore Data 360 objects using SQL. Use this server to build agents that analyze customer data, generate insights, or answer natural-language questions about unified profiles.

This server provides two tools:

- Data space object discovery
- SQL query execution

**Note:** This server provides query-only access to Data 360. For full Connect API access (segments, activations, data streams, transforms), use the [Data 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data360-mcp.md).

## Prerequisites

- **Data 360 license** enabled in your org
- **View Data 360 permission** for query access
- **MCP client** installed and configured with OAuth authentication

For setup instructions, see [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/setup/setup-overview.md).

## Server URL

Use these server URLs to access the production, sandbox, and scratch versions of the `data-cloud-queries` server.

- **Production:** `https://api.salesforce.com/platform/mcp/v1/data/data-cloud-queries`
- **Sandbox/Scratch:** `https://api.salesforce.com/platform/mcp/v1/sandbox/data/data-cloud-queries`

## Example Prompts

- "What data is available about Sarah Chen in Data 360?"
- "Query the unified customer profile for contacts at Acme Corp — show engagement scores and last interaction dates."
- "What are the top 20 accounts by product usage events in the last 30 days?"
- "Show me all customers who received a marketing email last week but haven't opened it."
- "Pull the behavioral data for customer ID cust_abc123 from Data 360."

## Available Tools

The `data/data-cloud-queries` server provides the following tools.

### `get_dc_metadata`

Lists all objects available in the Data 360 data space. Use this information to understand what data is available before you write a query.

**Annotations:** `readOnlyHint: true` · `openWorldHint: false`

**Inputs:**

| Parameter | Type | Required | Description            |
| --------- | ---- | -------- | ---------------------- |
| _(none)_  | —    | —        | No parameters required |

**Outputs:** A list of available entities in the Data 360 data space, with metadata describing each entity's purpose and structure.

### `post_dc_query_sql`

Executes a SQL query against the Data 360 data space and returns the first chunk of results with accompanying metadata. This function uses [Query SQL syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/data-cloud-sql-context.html). Useful for ad hoc analysis, data exploration, and pulling aggregated data.

Because Data 360 stores large volumes of data, be specific in your WHERE clause and use LIMIT to control result size. The response includes the first chunk of data. Pagination metadata is included for large result sets.

**Annotations:** `readOnlyHint: true` · `openWorldHint: false`

**Inputs:**

| Parameter | Type   | Required | Description                               |
| --------- | ------ | -------- | ----------------------------------------- |
| `sql`     | string | Yes      | A valid SQL query using Query SQL syntax. |

**Outputs:** Returns the first chunk of query results with metadata describing total result size and pagination details if the result set is larger than one chunk.

## Related Resources

- [Query SQL Reference](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/data-cloud-sql-context.html)
- [Data 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data360-mcp.md) (for full Connect API access)
