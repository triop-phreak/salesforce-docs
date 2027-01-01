---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e54438f0e38f73304aabe20fecf2f4f6f5c12ae1c2aa6c76c679ebf5580d56d
title: Map Prompt Templates to MCP Server Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_catalog_add_tools_prompt_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_add_tools_prompt_templates.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad40fbe5381cd88786c33a674b956a6d923c25fd0e16f98e6b804749eea727dc
description: Use API Catalog to map prompt templates to tools in your custom Salesforce MCP servers. These tools make your prompt templates available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.
products:
  - Cross Cloud
release: "262"
---
# Map Prompt Templates to MCP Server Tools

Use API Catalog to map prompt templates to tools in your custom Salesforce MCP servers. These tools make your prompt templates available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, Performance, and Unlimited Editions.

**When:** This feature is generally available in June 2026.

**How:** In Setup, in API Catalog MCP Servers, select the **Salesforce** tab. Select a custom MCP server, and make sure that you deactivate it if it’s active. Click **Add Server Assets**, and then select **Add Tools**. Select **Prompts**, and then select a prompt template. After you save, edit the tools to tailor them to your needs.

#### See Also

- [_Salesforce Help_: Create Custom Salesforce MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_create_custom_salesforce_mcp_servers.htm&language=en_US)