---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aca5e4abf034651185d0afb16fb86a1bcb5f27aac433419992b42539d9293c3a
title: Retrieving Asset Metadata Using an MCP Server Endpoint
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/retrieve-asset-metadata-using-mcp.md
canonical_url: https://docs.mulesoft.com/exchange/retrieve-asset-metadata-using-mcp
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f00977011d78d01d3e0786b8706747611b6380bfa1f84fcbe019c766e3d0ae06
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Retrieving Asset Metadata Using an MCP Server Endpoint

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can now use an MCP server endpoint to retrieve Agent Fabric asset and instance metadata from
Exchange for your assets in Exchange, including Agents and MCP servers. The endpoint uses the
Exchange API to search for and return this metadata.

## Using the MCP Server Endpoint

Use this endpoint to configure an MCP server connection in your AI client:
`[https://anypoint.mulesoft.com/exchange/mcp](https://anypoint.mulesoft.com/exchange/mcp)`

You must authenticate to access private Exchange assets. Configure your AI client to use your
Anypoint Platform credentials when connecting to the endpoint.

After you connect your AI client to the MCP server endpoint, you can perform these tasks:

- **Search for assets** – Search by asset name, description, or keywords to find agents, MCP
  servers, large language models (LLMs), and other assets in Exchange.

- **Retrieve asset metadata** – Get metadata for an asset, including available versions,
  dependencies, instances, and documentation so you can evaluate and use the asset in your projects.

- **Query user profile and permissions** – Check your user profile and permissions so you know what
  you can access, publish, or manage in Exchange. To maximize security control, assign the required
  Exchange permissions to your agents. See [Setting User Access Permissions](https://docs.mulesoft.com/exchange/to-set-permissions).

You can perform other actions, including reading reviews and ratings for an asset on the platform.

## See Also

- [Exchange Platform APIs](https://docs.mulesoft.com/exchange/about-platform-apis)

- [MCP Server](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/exchange-experience-api/minor/2.4/pages/1g5-ey8/MCP%20Server/)
