---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e714c66ddf5d9ec559121b6e7dbe02d26deaa51ec0915b5f91e0a667af529e9
title: Enable Semantic Search for Text-Based and Multilingual CMS Content with Enhanced MCP Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_mcp_servers_cms_content_search_tool_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_cms_content_search_tool_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 119b7c0ada0290ff5a9c16309f6472f6ca5391838d344493893a43ae87f706af
description: Enhanced tools in the Content Read-Only MCP server now enable AI assistants to find any type of CMS content in any language via semantic search. Previously, semantic search was limited to English media content. The newly added MCP tool search_digital_content enables semantic search for multilingual and text-based CMS content types, such as news, email, or landing page. The existing search_electronic_media MCP tool was updated to support semantic search for multilingual media content.
products:
  - Cross Cloud
release: "264"
---
# Enable Semantic Search for Text-Based and Multilingual CMS Content with Enhanced MCP Tools

Enhanced tools in the Content Read-Only MCP server now enable AI assistants to find any type of CMS content in any language via semantic search. Previously, semantic search was limited to English media content. The newly added MCP tool search\_digital\_content enables semantic search for multilingual and text-based CMS content types, such as news, email, or landing page. The existing search\_electronic\_media MCP tool was updated to support semantic search for multilingual media content.

**Where:** These changes are available in Lightning Experience in Developer Edition, scratch orgs, and sandboxes.

**When:** These changes are available starting November 2, 2026.

**How:** To enable AI assistants to use these MCP tools, set up and activate the `content-readonly` MCP server.

Because the `search_digital_content` and `search_electronic_media` MCP tools use Data 360 hybrid search, deploy the CMS Base data kit and turn on search indexes. If the CMS Base data kit is already deployed, update the search indexes.

#### See Also

- [Update CMS Search Indexes to Support Wider AI-Powered Searches](https://help.salesforce.com/s/articleView?id=release-notes.rn_cms_data_kit_search_indexes.htm&release=264.0.0&type=5 "Offer AI-powered semantic search for text-based and multilingual CMS content. Update the search indexes associated with the CMS Base data kit. Previously, these search indexes included only English media content and content taxonomy terms. Now, the search indexes include all CMS content types except brand, content taxonomy terms, and multilingual content.")
- [Connect AI Assistants to Salesforce CMS with the Content Read-Only and Content Write MCP Servers (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_cms_content.htm&release=264.0.0&type=5 "The Content Read-Only MCP server, now generally available, and the Content Write MCP server are Salesforce Hosted MCP Servers that enable AI assistants to connect to Salesforce CMS. Since the beta release, the Content Read-Only server has added 18 tools to access many types of CMS content and resources. Previously, it had only 3 tools that searched only for image and brand content. The new Content Write server provides 15 tools to create and manage enhanced CMS workspaces, content, variants, folders, and channels.")
- [_Salesforce Hosted MCP Servers Developer Guide_: Content Read-Only MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/content-readonly.html)