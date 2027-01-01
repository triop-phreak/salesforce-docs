---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44de649a37075e8886570205ca3b9bc5d149043b515fc30aca7e15f0844f29ba
title: "Example: Create a Custom Salesforce-Hosted MCP Server"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/api-catalog/api-catalog-connectapi/guides/create-custom-salesforce-mcp-servers.md
canonical_url: https://developer.salesforce.com/docs/platform/api-catalog-connectapi/guide/create-custom-salesforce-mcp-servers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54122819478f281880c8dc9fd1a1470e79e66edfa38a7412f0f448f9f0524250
products:
  - Salesforce Platform
---
# Example: Create a Custom Salesforce-Hosted MCP Server

This example creates a Salesforce-hosted MCP server for order support, adds a Connect REST API operation as a tool and a Prompt Builder prompt, configures behavioral annotations for the tool, and activates the server. Use these steps to automate the custom Salesforce MCP server workflow through the API Catalog Connect REST API.

For the corresponding UI workflow, see [Create Custom Salesforce MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_create_custom_salesforce_mcp_servers.htm&type=5).

## 1. Create the Salesforce-Hosted MCP Server

`POST /api-catalog/mcp-servers`

Create the server with `type` set to `PLATFORM`. Salesforce-hosted MCP servers are created inactive, and Salesforce generates their endpoint URL. Do not provide `serverUrl` or `authorization`, which apply only to external MCP servers.

Request body:

```json
{
  "name": "OrderSupportMcp",
  "label": "Order Support MCP Server",
  "description": "Provides approved order support tools and prompts to MCP clients.",
  "type": "PLATFORM"
}
```

Response:

```json
{
  "server": {
    "id": "0MxB000000000001AAA",
    "name": "OrderSupportMcp",
    "label": "Order Support MCP Server",
    "description": "Provides approved order support tools and prompts to MCP clients.",
    "type": "PLATFORM",
    "source": "CUSTOM",
    "active": false,
    "serverUrl": "https://your-domain.my.salesforce.com/services/mcp/OrderSupportMcp",
    "createdById": "005000000000001AAA",
    "createdDate": "2026-08-03T12:00:00Z",
    "lastModifiedById": "005000000000001AAA",
    "lastModifiedDate": "2026-08-03T12:00:00Z"
  },
  "assets": []
}
```

Save the value of `server.id`. Use it in subsequent requests. The `name` and `type` are immutable after creation. You can later change the label or description with `PUT /api-catalog/mcp-servers/{id}`.

## 2. Discover Available Asset Sources

`GET /api-catalog/mcp-servers/0MxB000000000001AAA/assets/available/sources`

Use this endpoint to discover which asset source categories are enabled in the org and whether each can provide tools, prompts, or both.

Response:

```json
{
  "sources": [
    {
      "source": "CONNECT",
      "kinds": ["MCP_TOOL"]
    },
    {
      "source": "APEX_ACTION",
      "kinds": ["MCP_TOOL"]
    },
    {
      "source": "FLOW_ACTION",
      "kinds": ["MCP_TOOL"]
    },
    {
      "source": "PLATFORM_AGENT",
      "kinds": ["MCP_TOOL"]
    },
    {
      "source": "PROMPT",
      "kinds": ["MCP_TOOL", "MCP_PROMPT"]
    },
    {
      "source": "PLATFORM_SERVER",
      "kinds": ["MCP_TOOL", "MCP_PROMPT"]
    }
  ]
}
```

For example, use `CONNECT` for Connect REST API operations, `APEX_REST`, `AURA_ENABLED`, `NAMED_QUERY`, `APEX_ACTION`, or `FLOW_ACTION` for API and action tools; `PLATFORM_AGENT` for agent tools; `PROMPT` for Prompt Builder assets; and `PLATFORM_SERVER` for eligible assets from another Salesforce-hosted MCP server.

## 3. Select a Source Instance and Its Connect REST API Operation

`GET /api-catalog/mcp-servers/0MxB000000000001AAA/assets/available/sources/CONNECT`

This request lists the source instances that provide Connect REST API operations that you can add as tools.

Response:

```json
{
  "apiProducts": [
    {
      "id": "OrderSupportApi",
      "name": "OrderSupportApi",
      "label": "Order Support API",
      "description": "Connect REST API operations for looking up customer orders.",
      "source": "CONNECT"
    }
  ]
}
```

`GET /api-catalog/mcp-servers/0MxB000000000001AAA/assets/available/sources/CONNECT/OrderSupportApi?kind=MCP_TOOL`

List the tools available from the selected source instance. The response includes the stable values required to add a tool to the server. In this example, select `getOrderStatus`.

Response:

```json
{
  "assets": [
    {
      "assetId": "getOrderStatus",
      "name": "getOrderStatus",
      "label": "Get Order Status",
      "description": "Gets the status, shipment details, and delivery date for an order.",
      "kind": "MCP_TOOL",
      "source": "CONNECT",
      "sourceId": "OrderSupportApi",
      "sourceName": "Order Support API",
      "addedToServer": false,
      "serverAssetId": null
    }
  ]
}
```

## 4. Select a Prompt Builder Prompt

`GET /api-catalog/mcp-servers/0MxB000000000001AAA/assets/available/sources/PROMPT`

List the available Prompt Builder source instances.

Response:

```json
{
  "apiProducts": [
    {
      "id": "OrderStatusSummary",
      "name": "OrderStatusSummary",
      "label": "Order Status Summary",
      "description": "Generates a concise customer-facing order status summary.",
      "source": "PROMPT"
    }
  ]
}
```

`GET /api-catalog/mcp-servers/0MxB000000000001AAA/assets/available/sources/PROMPT/OrderStatusSummary?kind=MCP_PROMPT`

Retrieve the prompt asset to add. Use `kind=MCP_TOOL` instead when you want a prompt template to be exposed as a tool rather than as an MCP prompt.

Response:

```json
{
  "assets": [
    {
      "assetId": "OrderStatusSummary",
      "name": "OrderStatusSummary",
      "label": "Order Status Summary",
      "description": "Generates a concise customer-facing order status summary.",
      "kind": "MCP_PROMPT",
      "source": "PROMPT",
      "sourceId": "OrderStatusSummary",
      "sourceName": "Order Status Summary",
      "addedToServer": false,
      "serverAssetId": null
    }
  ]
}
```

## 5. Add the Selected Tool and Prompt

`PUT /api-catalog/mcp-servers/0MxB000000000001AAA/assets`

Save the selected assets by replacing the server allowlist. A custom Salesforce-hosted MCP server must be inactive before you can change its assets.

This endpoint uses replace semantics across both tools and prompts. Include every asset that you want to keep. Omitting an existing tool or prompt removes it from the corresponding allowlist.

Request body:

```json
{
  "assets": [
    {
      "assetId": "getOrderStatus",
      "name": "getOrderStatus",
      "kind": "MCP_TOOL",
      "source": "CONNECT",
      "sourceId": "OrderSupportApi"
    },
    {
      "assetId": "OrderStatusSummary",
      "name": "OrderStatusSummary",
      "kind": "MCP_PROMPT",
      "source": "PROMPT"
    }
  ]
}
```

Response:

```json
{
  "assets": [
    {
      "id": "0TlB000000000001AAA",
      "name": "getOrderStatus",
      "label": "Get Order Status",
      "description": "Gets the status, shipment details, and delivery date for an order.",
      "kind": "MCP_TOOL"
    },
    {
      "id": "0TlB000000000002AAA",
      "name": "OrderStatusSummary",
      "label": "Order Status Summary",
      "description": "Generates a concise customer-facing order status summary.",
      "kind": "MCP_PROMPT"
    }
  ]
}
```

`assetId` identifies the original available asset, and `id` identifies the curated copy that belongs to your custom MCP server. Use `assetId` in a `PUT /assets` request to add the source asset to the server. Use `id` for later operations on the curated server asset, such as adding annotations.

## 6. Add Annotations to the Tool

`PUT /api-catalog/mcp-servers/0MxB000000000001AAA/assets/0TlB000000000001AAA`

Configure behavioral annotations after the tool is on the server and while the server is inactive. Annotations help MCP clients understand how to handle a tool.

This operation uses partial-update semantics. Omit annotation fields that you don't want to change.

Request body:

```json
{
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false,
    "returnDirect": false
  }
}
```

Response:

```json
{
  "id": "0TlB000000000001AAA",
  "name": "getOrderStatus",
  "label": "Get Order Status",
  "description": "Gets the status, shipment details, and delivery date for an order.",
  "kind": "MCP_TOOL",
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false,
    "returnDirect": false
  }
}
```

## 7. Verify the Curated Assets

`GET /api-catalog/mcp-servers/0MxB000000000001AAA/assets`

Review the current tools and prompts before activating the server.

Response:

```json
{
  "assets": [
    {
      "id": "0TlB000000000001AAA",
      "name": "getOrderStatus",
      "label": "Get Order Status",
      "description": "Gets the status, shipment details, and delivery date for an order.",
      "kind": "MCP_TOOL",
      "annotations": {
        "readOnlyHint": true,
        "destructiveHint": false,
        "idempotentHint": true,
        "openWorldHint": false,
        "returnDirect": false
      }
    },
    {
      "id": "0TlB000000000002AAA",
      "name": "OrderStatusSummary",
      "label": "Order Status Summary",
      "description": "Generates a concise customer-facing order status summary.",
      "kind": "MCP_PROMPT"
    }
  ]
}
```

## 8. Activate the Server

`POST /api-catalog/mcp-servers/0MxB000000000001AAA/activate`

Activate the server when its curated assets are ready for clients. The operation is idempotent.

Response:

```http
204 No Content
```

After activation, the server is available at the `serverUrl` returned in Step 1. To change its tools, prompts, or tool annotations later, first deactivate it.

`POST /api-catalog/mcp-servers/0MxB000000000001AAA/deactivate`

Response:

```http
204 No Content
```
