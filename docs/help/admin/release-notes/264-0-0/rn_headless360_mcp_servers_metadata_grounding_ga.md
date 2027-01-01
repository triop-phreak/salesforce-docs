---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5777bc2298f9630be1d7030a8a7b1cdef5b0a2e96cc719e9aa8dc7a17d2c991
title: Discover Org Metadata with the Metadata Grounding MCP Server (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_mcp_servers_metadata_grounding_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_metadata_grounding_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 728ae11f7577d83d66bec62a061e1178a0cd062440840b09c4a55df4aa6057cf
description: The Metadata Grounding MCP Server gives AI agents a semantic understanding of your org's metadata. This enables development agents to discover and reuse metadata such as standard and custom objects and fields, Lightning web components (LWC), users, permission sets, flows, Apex classes, and so on. Build faster with any coding agent by finding exactly what you need through natural language queries. The generally available MCP server has different endpoints than the beta.
products:
  - Cross Cloud
release: "264"
---
# Discover Org Metadata with the Metadata Grounding MCP Server (Generally Available)

The Metadata Grounding MCP Server gives AI agents a semantic understanding of your org's metadata. This enables development agents to discover and reuse metadata such as standard and custom objects and fields, Lightning web components (LWC), users, permission sets, flows, Apex classes, and so on. Build faster with any coding agent by finding exactly what you need through natural language queries. The generally available MCP server has different endpoints than the beta.

**Where:** This change applies to any edition that's supported by Data 360, has Data 360 provisioned, and has API Enabled.

**When:** This feature is available on a staggered basis starting in December 2026.

**Who:** The server returns metadata that the authorized user is permitted to access.

**Why:** To find and reuse metadata across your org traditionally requires manual searches through documentation, local project files, or setup pages. AI agents can't easily discover metadata that’s in your org but isn't in your local Salesforce DX project, which leads to duplicate work and missed reuse opportunities. The Metadata Grounding MCP Server can find your org metadata across more than 80 supported types by performing semantic searches. You can ask natural language questions like "Find fields related to lease end date" or "Which objects track reservations?" and get relevant results.

**How:** Configure the Metadata Grounding MCP Server in your development environment or MCP client, such as Agentforce Vibes, Claude Code, ChatGPT, Cursor, and so on. See [Activate MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.html) and [Enable in Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-mdgrounding.html#enable-in-agentforce-vibes). Be sure to use the generally available endpoints.

#### See Also

- [_Salesforce Hosted MCP Servers_: Metadata Grounding MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/metadata-grounding.html)
- [Ground Users and Agents in Your Metadata with Salesforce Catalog (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_salesforce_catalog_ga.htm&release=264&type=5&language=en_US)