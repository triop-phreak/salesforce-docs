---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04f20644ed91f9e0094b97c99aaa36fdbd9c34ca29b9a5cf037dbc21723c5505
title: API Catalog for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 006d5b36fb6fc5abd11b53ca1fac6cb5b8acfc597e268cb640a92d87a3a091f2
description: Centralize and manage your APIs and Model Context Protocol (MCP) servers in one place with API Catalog. Bring in APIs from sources like MuleSoft, Heroku, and Apex to create connections and activate actions for Salesforce automations. Also view, create, and activate Salesforce MCP servers and sync MuleSoft MCP servers for use in Agentforce.
products:
  - Cross Cloud
release: "262"
---
# API Catalog for Salesforce

Centralize and manage your APIs and Model Context Protocol (MCP) servers in one place with API Catalog. Bring in APIs from sources like MuleSoft, Heroku, and Apex to create connections and activate actions for Salesforce automations. Also view, create, and activate Salesforce MCP servers and sync MuleSoft MCP servers for use in Agentforce.

- **[Map Your Agents to MCP Server Tools](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_add_tools_to_custom_mcp_servers_from_agents.htm&release=262.0.0&type=5)**  
    Use API Catalog to map your agents to tools in your custom Salesforce MCP servers. These tools make your Agentforce agents available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.
- **[Map Prompt Templates to MCP Server Tools](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_add_tools_prompt_templates.htm&release=262.0.0&type=5)**  
    Use API Catalog to map prompt templates to tools in your custom Salesforce MCP servers. These tools make your prompt templates available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.
- **[Map Connect REST API Actions to MCP Server Tools](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_add_mcp_server_tools_from_connect_apis.htm&release=262.0.0&type=5)**  
    Use API Catalog to map Connect REST API invocable actions to tools in your custom Salesforce MCP servers. These tools make your Connect REST API operations available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.
- **[Add Annotations to MCP Server Tools](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_add_annotations_to_tools.htm&release=262.0.0&type=5)**  
    Add annotations to tools in your custom Salesforce MCP servers to give hints about their behavior. Examples of annotations you can select are Read-only, Destructive, Idempotent, and Open-world.
- **[Manually Register External MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_reg_mcp_servers_ext_manual.htm&release=262.0.0&type=5)**  
    Expand your catalog by manually registering external Model Context Protocol (MCP) servers. After registration, the servers are automatically available to use in Agentforce.
- **[Discover Manually Registered MCP Servers in API Catalog (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_mcp_servers_ext_manual.htm&release=262.0.0&type=5)**  
    In your catalog, view your Model Context Protocol (MCP) servers that you manually register in Agentforce Registry or install from AgentExchange packages.
- **[Assess Security Risk Scores for MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_mcp_risk_score.htm&release=262.0.0&type=5)**  
    Check the risk score of external Model Context Protocol (MCP) servers during registration. Salesforce conducts an automatic security scan that returns a Low, Medium, or High risk score to help you evaluate the security of MCP servers.
- **[View Agents That Use an External MCP Server](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_view_agents_ext_mcp_server_usage.htm&release=262.0.0&type=5)**  
    Before you change or delete an external MCP server, check which Agentforce agents use its tools. If agents use the server, you can't delete it until you remove the server from those agents.
- **[Bring MuleSoft MCP Servers into API Catalog (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_mcp_servers_ext_mulesoft.htm&release=262.0.0&type=5)**  
    Sync Model Context Protocol (MCP) servers from Anypoint Exchange and make them available to use in Salesforce.
- **[View Connect REST APIs in API Catalog](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_view_connect_apis.htm&release=262.0.0&type=5)**  
    A growing set of Connect REST APIs automatically appear in your API catalog. Automate your tasks and processes by discovering and using actions that are based on Connect REST API operations.
- **[View Named Query APIs in API Catalog and Activate Actions (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_view_named_query_api.htm&release=262.0.0&type=5)**  
    The capability of bringing your Named Query APIs into API Catalog and activating their actions to use in Agentforce is now generally available.
- **[Simplify API and MCP Server Management with the API Catalog Connect REST API](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_connect_rest_api.htm&release=262.0.0&type=5)**  
    Use API Catalog REST Connect API to organize and simplify access to APIs and MCP servers in your catalog. Discover and browse APIs, inspect API versions and operations, and register and manage MCP servers. Use this API as part of your headless solutions, for example to register an external MCP server to use with Agentforce.