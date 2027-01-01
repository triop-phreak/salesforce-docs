---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 474058beea3a216201c11fb82f6dc2a33b198d4a7026c4dc8aa7417d4672ff69
title: Map Connect REST API Actions to MCP Server Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_catalog_add_mcp_server_tools_from_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_add_mcp_server_tools_from_connect_apis.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be919c7948a933f1f1ac88b5f348914178386b756c93b4bf3ab3c8a848927dc7
description: Use API Catalog to map Connect REST API invocable actions to tools in your custom Salesforce MCP servers. These tools make your Connect REST API operations available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.
products:
  - Cross Cloud
release: "262"
---
# Map Connect REST API Actions to MCP Server Tools

Use API Catalog to map Connect REST API invocable actions to tools in your custom Salesforce MCP servers. These tools make your Connect REST API operations available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, Performance, and Unlimited Editions.

**When:** This feature is generally available in June 2026.

**How:** Go to the API Catalog MCP Servers page in Setup. In **Salesforce Servers**, select a custom MCP server, and make sure that you deactivate it if it’s active. From **Add Server Assets**, select **Add Tools**. Select a Connect REST API and add and save the tools that you allow the server to use.

#### See Also

- [_Salesforce Help_: Create Custom Salesforce MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_create_custom_salesforce_mcp_servers.htm&language=en_US)