---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e3de0564a70ae58024f227029c8c9c88c7098be5c9d6339e54d76ca771151e2
title: Connect AI Assistants to Salesforce CMS with the Content Read-Only and Content Write MCP Servers (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_mcp_servers_cms_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_cms_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 722e55f461584972476b8261d9ee364d428e8a44564dc248aa0de5cf859f0aee
description: The Content Read-Only MCP server, now generally available, and the Content Write MCP server are Salesforce Hosted MCP Servers that enable AI assistants to connect to Salesforce CMS. Since the beta release, the Content Read-Only server has added 18 tools to access many types of CMS content and resources. Previously, it had only 3 tools that searched only for image and brand content. The new Content Write server provides 15 tools to create and manage enhanced CMS workspaces, content, variants, folders, and channels.
products:
  - Cross Cloud
release: "264"
---
# Connect AI Assistants to Salesforce CMS with the Content Read-Only and Content Write MCP Servers (Generally Available)

The Content Read-Only MCP server, now generally available, and the Content Write MCP server are Salesforce Hosted MCP Servers that enable AI assistants to connect to Salesforce CMS. Since the beta release, the Content Read-Only server has added 18 tools to access many types of CMS content and resources. Previously, it had only 3 tools that searched only for image and brand content. The new Content Write server provides 15 tools to create and manage enhanced CMS workspaces, content, variants, folders, and channels.

**Where:** These features are available in Lightning Experience in Developer Edition, scratch orgs, and sandboxes.

**Why:** The Content Read-Only server now has 21 tools. In addition to searching for image and brand content, these tools can:

- Look up enhanced CMS workspaces, folders, and channels
- Search for and retrieve draft or published CMS content
- Search for and retrieve media content with semantic search

**How:** To use the Content Read-Only and Content Write MCP servers, first set up the [Salesforce Hosted MCP Server](https://help.salesforce.com/s/articleView?id=platform.hosted_mcp_servers.htm&language=en_US).

Then, from Setup, in the Quick Find box, enter MCP and select **MCP Servers**. Find and select the `content-readonly` and `content-write` MCP servers, and click **Activate**.

Currently, Agentforce Vibes is the only supported MCP client for these servers.

#### See Also

- [_Salesforce Hosted MCP Servers Developer Guide_: Content Read-Only MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/content-readonly.html)
- [_Salesforce Hosted MCP Servers Developer Guide_: Content Write MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/content-write.html)