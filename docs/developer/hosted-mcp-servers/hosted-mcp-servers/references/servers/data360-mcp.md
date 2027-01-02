---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64d09e2cd49283fb8e9ba15692be8abca74c375a4ee9219ea39cd56adb9bb23c
title: Data 360 MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/references/servers/data360-mcp.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data360-mcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc14f0a38a4d8b011934f161588fe43ecb79cb8e939b37645423c14f9f2fb720
products:
  - Salesforce Platform
---
# Data 360 MCP Server

The `data360` server exposes Data 360's Connect API through MCP, so agents can query, transform, and activate customer data programmatically.

Use this server to:

- Query unified customer profiles, trigger segmentation, and manage identity resolution through MCP
- Manage unified profiles and calculated insights at runtime via API
- Ingest, transform, and activate data through API prompting
- Configure data mappings, identity resolution, and developer environments

The server exposes three **meta-tools** (tools that manage other tools): `search`, `payload_examples`, and `execute`. These tools discover the correct Connect API at runtime rather than loading all of them up front, which keeps token usage low regardless of how many Data 360 APIs exist.

Use the Data 360 MCP server to create, list, update, and delete:

- Data lake objects (DLO)
- Data model objects (DMO)
- Data streams
- Transforms
- Calculated insights
- Segments
- Activations and activation targets
- Data actions and data action targets
- Data spaces
- Data kits
- RAG retrievers and retriever configurations
- Semantic search indexes
- Semantic data models (SDM) and SDM entities (data objects, calculated dimensions/measurements, metrics, relationships)
- DLO-to-DMO mappings (including field mappings)
- Document AI configurations

**Note:** This MCP server replaces the previous Data 360 server, which is now available as the [Data 360 Legacy MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data-cloud-sql.md).

The Data 360 MCP is available with API v66.0 and later. MCP server calls count as calls to the underlying Connect API endpoints for limits and Flex Credit usage. See [Data Cloud License Billing and Limits](https://help.salesforce.com/s/articleView?id=data.c360_a_d360_profile_billing_considerations.htm&type=5).

## Prerequisites

- **Data 360 license** enabled in your org
- **API v66.0 or later**
- **Permissions:**
    - `Manage Data 360` for configuration operations
    - `View Data 360` for read-only operations
- **MCP client** installed and configured with OAuth authentication

For setup instructions, see [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/setup/setup-overview.md).

## Server URL

Use these server URLs to access the production, sandbox, and scratch versions of the `data-360` server.

- **Production:** `https://api.salesforce.com/platform/mcp/v1/data/data360`
- **Sandbox/Scratch:** `https://api.salesforce.com/platform/mcp/v1/data/sandbox/data360`

## Example Prompts

- "What data is available about {customer name} in Data 360?"
- "Query the unified customer profile for contacts at Acme Corp — show engagement scores and last interaction dates."
- "What are the top 20 accounts by product usage events in the last 30 days?"
- "Show me all customers who received a marketing email last week but haven't opened it."
- "Pull the behavioral data for customer ID cust_abc123 from Data 360."

## Available Tools

The `data360` server provides the following tools. Use them in this order for the best result.

- search: identifies the correct tool to use
- payload_examples: provides payload examples
- execute: executes tool with payload

### 1. `search` — discover tool families by intent

Describe what you want to do in natural language. The server scores tool _families_ by intent and returns matching tool names.

**Params:** `query` (natural-language intent)

```jsonc
// request
{ "query": "create and manage a segment" }

// response (trimmed to two families)
{
  "query": "create and manage a segment",
  "results": [
    { "family": "Segment", "summary": "Segment Connect API tools.",
      "tools": ["d360_segment_count", "d360_segment_create", "d360_segment_deactivate",
                "d360_segment_delete", "d360_segment_get", "d360_segment_get_by_id",
                "d360_segment_list", "d360_segment_member_list", "d360_segment_publish",
                "d360_segment_update"] },
    { "family": "Activation", "summary": "Activation Connect API tools.",
      "tools": ["d360_activation_create", "d360_activation_get", "d360_activation_list",
                "d360_activation_update"] }
  ]
}
```

### 2. `payload_examples` — get the schema and example for a named tool

Given a tool name, returns its input JSON Schema, an example payload, and a human-readable description.

**Params:** `toolName`

```jsonc
// request
{ "toolName": "d360_query_sql" }

// response (trimmed)
{
  "toolName": "d360_query_sql",
  "family": "Query",
  "description": "Submit Data Cloud SQL for execution and return query metadata plus the first chunk of rows. Use d360_query_sql_status to poll long-running queries and d360_query_sql_rows to fetch additional pages.",
  "example": { "input": { "sql": "SELECT FirstName__c, LastName__c FROM UnifiedIndividual__dlm LIMIT 10" } },
  "inputSchema": { "type": "object", "required": ["input"], "properties": {
    "input": { "type": "object", "properties": {
      "sql": { "type": "string" },
      "rowLimit": { "type": "integer" },
      "adaptiveTimeout": { "type": "integer" },
      "querySettings": { "type": "object" },
      "sqlParameters": { "type": "object" } } },
    "workloadName": { "type": "string" },
    "dataspace": { "type": "string" } } }
}
```

### 3. `execute` — run a named tool

Names a tool and passes its arguments as a JSON **string**. The server dispatches to the underlying Connect API and returns the result.

**Params:**

- `toolName` — the tool to invoke
- `paramsJson` — parameters as a JSON string matching the tool's schema

```jsonc
// request — list segments
{ "toolName": "d360_segment_list", "paramsJson": "{\"batchSize\": 3}" }

// response (one segment shown; includeCriteria DBT/XML elided)
{
  "result": {
    "batchSize": 3, "offset": 0, "orderByExpression": "[Name asc]", "totalSize": 1,
    "segments": [{
      "apiName": "High_Value_Accounts",
      "displayName": "High Value Accounts",
      "description": "Top-spending accounts by total order revenue…",
      "segmentOnApiName": "ssot__Account__dlm",
      "segmentType": "DBT",
      "segmentStatus": "ACTIVE",
      "publishStatus": "SUCCESS",
      "publishInterval": "NO_REFRESH",
      "lastSegmentMemberCount": 1,
      "lookbackPeriod": "P90D",
      "dataSpace": "default",
      "marketSegmentId": "1sgVF000001PVhZYAW",
      "includeCriteria": "<DbtPipeline>…SELECT DISTINCT … HAVING SUM(...TotalAmount__c) >= 1359.67…</DbtPipeline>"
    }]
  }
}
```

```jsonc
// request — run SQL (Query family)
{ "toolName": "d360_query_sql", "paramsJson": "{\"input\": {\"sql\": \"SELECT 1 AS test_col\"}}" }

// response
{
  "result": {
    "data": [[1]],
    "metadata": [{ "name": "test_col", "type": "Integer", "nullable": false }],
    "returnedRows": 1,
    "status": {
      "completionStatus": "ResultsProduced", "progress": 1.0,
      "rowCount": 1, "chunkCount": 1, "wallClockTime": 0.001728879,
      "queryId": "MTAuMjIuMTIxLjkxOjc0ODQ_1adb65f9-…"
    }
  }
}
```

Long-running queries return a `queryId`. Poll `d360_query_sql_status` and page results with `d360_query_sql_rows`.

---

## Related Resources

- [Legacy Data 360 Query Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data-cloud-sql.md) (for query-only access)
- [Data 360 Connect API Documentation](https://developer.salesforce.com/docs/data/connectapi/overview)
- [Query SQL Reference](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/data-cloud-sql-context.html)
