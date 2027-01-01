---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e6fa228ac5927ffbc10dbd2f2924333e142b38cd19f0ff157d4fc88624b3a08
title: API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b6ad05058bcc800c9b4eddc5cd1c9f19b48dfcda6f7f246a0ef9afe75e58219
description: Centralize and manage your services, such as APIs and Model Context Protocol (MCP) servers, in one place with API Catalog. Bring in APIs from sources like MuleSoft, Heroku, and Apex to use in Agentforce agents and flows. Create and activate Salesforce-hosted MCP servers to use with Agentforce and supported external MCP clients. Register external MCP servers, including MuleSoft servers, to use with Agentforce.
products:
  - Cross Cloud
release: "264"
---
# API Catalog

Centralize and manage your services, such as APIs and Model Context Protocol (MCP) servers, in one place with API Catalog. Bring in APIs from sources like MuleSoft, Heroku, and Apex to use in Agentforce agents and flows. Create and activate Salesforce-hosted MCP servers to use with Agentforce and supported external MCP clients. Register external MCP servers, including MuleSoft servers, to use with Agentforce.

- **[Authenticate to External MCP Servers with Per-User Credentials in API Catalog and Headlessly](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_per_user_auth_ext_mcp_servers.htm&release=264.0.0&type=5)**  
    Let your users access an external MCP server through OAuth 2.0 browser flows with their own credentials instead of a shared system-to-system connection. Register the server with an external credential that provides per-user authentication.
- **[Create Custom Salesforce-Hosted MCP Servers Headlessly](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_connect_rest_api_custom_mcp_servers.htm&release=264.0.0&type=5)**  
    Create custom Salesforce-hosted MCP servers through the API Catalog Connect REST API. Use the API in headless workflows to create servers that expose tools and prompts to Agentforce and supported MCP clients.
- **[Track the Latest API Catalog Sync Results](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_track_latest_sync_results.htm&release=264.0.0&type=5)**  
    Monitor the latest sync results for MuleSoft APIs and MCP servers in your API catalog. See when the sync last ran and review totals for new, updated, failed, and skipped items. Filter results by item type and review messages for failed or skipped items to identify the reason for the result.