---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61b709b4f050579ff3624df652403173c856527ec5648272f9881837fc33a8db
title: Ground Users and Agents in Your Metadata with Salesforce Catalog (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_salesforce_catalog_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_salesforce_catalog_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 535afe5a78e0c391e07f863c76606b4cefd2ea72aaebe135ef3728365215c475
description: Discover, reuse, and build on your metadata with Salesforce Catalog. Powered by Data 360, the catalog extracts, ingests, and indexes your metadata and makes it easily available to your users and AI agents through natural language queries. Access the catalog by using the Metadata Grounding MCP server in any AI interface, such as ChatGPT, Claude, or Agentforce Vibes. Query and discover metadata such as objects, fields, or Lightning Web Components (LWC).
products:
  - Cross Cloud
release: "264"
---
# Ground Users and Agents in Your Metadata with Salesforce Catalog (Generally Available)

Discover, reuse, and build on your metadata with Salesforce Catalog. Powered by Data 360, the catalog extracts, ingests, and indexes your metadata and makes it easily available to your users and AI agents through natural language queries. Access the catalog by using the Metadata Grounding MCP server in any AI interface, such as ChatGPT, Claude, or Agentforce Vibes. Query and discover metadata such as objects, fields, or Lightning Web Components (LWC).

**Where:** This change applies to Enterprise, Performance, Unlimited, and Developer editions that have Data360 enabled.

**When:** This feature is available on a rolling basis starting in October 2026. Not available in Government Cloud.

**Why:** Finding and reusing metadata traditionally requires manual searches through documentation, local project files, or setup pages. AI agents can't easily discover metadata that isn't in your local Salesforce DX project, which leads to duplicate work and missed reuse opportunities. Salesforce Catalog and the Metadata Grounding Model Context Protocol (MCP) server find your metadata by performing semantic searches on the catalog. Semantic search eliminates the need to know the exact metadata name. Ask natural language questions such as "Find fields related to lease end date" or "Which objects track reservations?" and get relevant results.

**How:** From Data Cloud Setup, go to Feature Manager and turn on Salesforce Catalog. After the catalog is provisioned, in Setup, search for the Metadata Grounding Beta MCP server and turn it on. Next, configure the Metadata Grounding MCP Server in your development environment, such as Agentforce Vibes.