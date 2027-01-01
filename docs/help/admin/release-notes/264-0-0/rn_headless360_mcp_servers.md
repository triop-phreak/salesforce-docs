---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e5053b2e42c149cce836498d006ff3a48da4e85bf607d593c78ee4a13b1e4ea
title: Salesforce MCP Servers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_mcp_servers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c615a0a9e2089ba9cc4e60b4d73b5b64a1e1340cbceaea8a03788d9cb19f0eaf
description: Salesforce MCP Servers connect your AI tools and agents to Salesforce data, metadata, and actions through the open Model Context Protocol (MCP). Use these servers to build, automate, and extend Salesforce workflows directly from MCP-compatible clients.
products:
  - Cross Cloud
release: "264"
---
# Salesforce MCP Servers

Salesforce MCP Servers connect your AI tools and agents to Salesforce data, metadata, and actions through the open Model Context Protocol (MCP). Use these servers to build, automate, and extend Salesforce workflows directly from MCP-compatible clients.

- **[Connect AI Assistants to Salesforce CMS with the Content Read-Only and Content Write MCP Servers (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_cms_content.htm&release=264.0.0&type=5)**  
    The Content Read-Only MCP server, now generally available, and the Content Write MCP server are Salesforce Hosted MCP Servers that enable AI assistants to connect to Salesforce CMS. Since the beta release, the Content Read-Only server has added 18 tools to access many types of CMS content and resources. Previously, it had only 3 tools that searched only for image and brand content. The new Content Write server provides 15 tools to create and manage enhanced CMS workspaces, content, variants, folders, and channels.
- **[Connect Any Agent to Salesforce with the Salesforce MCP Server (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_hosted_mcp.htm&release=264.0.0&type=5)**  
    Give Claude, ChatGPT, and other MCP-aware agents access to the full breadth of Salesforce through a single connection. Instead of thousands of individual tools, the Salesforce MCP Server provides a small, stable set of tools backed by over 1,700 Salesforce-authored skills, and you can add custom skills that reflect your business. The Salesforce MCP Server replaces the Headless 360 MCP Server (Beta).
- **[Enable Semantic Search for Text-Based and Multilingual CMS Content with Enhanced MCP Tools](https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_cms_content_search_tool_enhancements.htm&release=264.0.0&type=5)**  
    Enhanced tools in the Content Read-Only MCP server now enable AI assistants to find any type of CMS content in any language via semantic search. Previously, semantic search was limited to English media content. The newly added MCP tool search\_digital\_content enables semantic search for multilingual and text-based CMS content types, such as news, email, or landing page. The existing search\_electronic\_media MCP tool was updated to support semantic search for multilingual media content.
- **[Discover Org Metadata with the Metadata Grounding MCP Server (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_metadata_grounding_ga.htm&release=264.0.0&type=5)**  
    The Metadata Grounding MCP Server gives AI agents a semantic understanding of your org's metadata. This enables development agents to discover and reuse metadata such as standard and custom objects and fields, Lightning web components (LWC), users, permission sets, flows, Apex classes, and so on. Build faster with any coding agent by finding exactly what you need through natural language queries. The generally available MCP server has different endpoints than the beta.
- **[Discover Org Metadata with the Metadata Grounding MCP Server (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_metadata_grounding.htm&release=264.0.0&type=5)**  
    The Metadata Grounding MCP Server gives AI agents a semantic understanding of your org's metadata. This enables development agents to discover and reuse metadata such as standard and custom objects and fields, Lightning web components (LWC), users, permission sets, flows, Apex classes, and so on. Build faster with any coding agent by finding exactly what you need through natural language queries. Queries are performed against Salesforce Catalog, where your org metadata is stored and indexed.
- **[Register Third-Party Agents to Connect to Salesforce MCP Servers](https://help.salesforce.com/s/articleView?id=release-notes.rn_register_3p_agents.htm&release=264.0.0&type=5)**  
    Instead of creating an external client app (ECA) to connect an agent to an MCP server, now register third-party agents like Claude in the Headless Toolkit App. Salesforce creates the ECA behind the scenes and issues the consumer key that you enter in your client. Previously, you created the ECA yourself to connect an agent to an MCP server. Agent registration replaces the ECA as the way agents connect to Salesforce MCP servers.