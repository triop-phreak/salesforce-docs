---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 887b0e5af5d5922de958570a8771b429c3e299883f0616dae09af63688fd8aaa
title: Discover Org Metadata with the Metadata Grounding MCP Server (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_mcp_servers_metadata_grounding.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_metadata_grounding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55fc4809a8c5fd5fb7660f3a460cbde1faf7610dffbc8cbb36dfe1a40472fbb5
description: The Metadata Grounding MCP Server gives AI agents a semantic understanding of your org's metadata. This enables development agents to discover and reuse metadata such as standard and custom objects and fields, Lightning web components (LWC), users, permission sets, flows, Apex classes, and so on. Build faster with any coding agent by finding exactly what you need through natural language queries. Queries are performed against Salesforce Catalog, where your org metadata is stored and indexed.
products:
  - Cross Cloud
release: "264"
---
# Discover Org Metadata with the Metadata Grounding MCP Server (Beta)

The Metadata Grounding MCP Server gives AI agents a semantic understanding of your org's metadata. This enables development agents to discover and reuse metadata such as standard and custom objects and fields, Lightning web components (LWC), users, permission sets, flows, Apex classes, and so on. Build faster with any coding agent by finding exactly what you need through natural language queries. Queries are performed against Salesforce Catalog, where your org metadata is stored and indexed.

**Where:** This change applies to any edition that's supported by Data 360, has Data 360 provisioned, and has API Enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note The Metadata Grounding MCP Server is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available on a staggered basis starting in October 2026.

**Who:** The server returns metadata that the authorized user is permitted to access.

**Why:** To find and reuse metadata across your org traditionally requires manual searches through documentation, local project files, or setup pages. AI agents can't easily discover metadata that’s in your org but isn't in your local Salesforce DX project, which leads to duplicate work and missed reuse opportunities. The Metadata Grounding MCP Server can find your org metadata across more than 60 supported types by performing semantic searches on Salesforce Catalog. You can ask natural language questions like "Find fields related to lease end date" or "Which objects track reservations?" and get relevant results.

**How:** Configure the Metadata Grounding MCP Server in your development environment or MCP client, such as Claude Code, ChatGPT, Cursor, and so on. See [Activate MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.html). The server connects to your authorized Salesforce org and enables development agents to access metadata through these read-only tools.

- Metadata discovery—search your org's fields, objects, Lightning web components, users, permission sets, flow, Apex classes, and more across over 60 metadata types.
- Metadata explainability—understand what each item is for, based on the descriptions and properties in your org.
- Metadata reuse—give coding agents read-only access to what already exists so they extend it instead of rebuilding it.

#### See Also

- [Discover Org Metadata with the Metadata Grounding MCP Server (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mcp_servers_metadata_grounding_ga.htm&release=264.0.0&type=5 "The Metadata Grounding MCP Server gives AI agents a semantic understanding of your org's metadata. This enables development agents to discover and reuse metadata such as standard and custom objects and fields, Lightning web components (LWC), users, permission sets, flows, Apex classes, and so on. Build faster with any coding agent by finding exactly what you need through natural language queries. The generally available MCP server has different endpoints than the beta.")
- [_Salesforce Hosted MCP Servers_: Metadata Grounding MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/metadata-grounding.html)
- [Ground Users and Agents in Your Metadata with Salesforce Catalog (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_salesforce_catalog_ga.htm&release=264&type=5&language=en_US)