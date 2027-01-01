---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a49422e2e9d3c47bdd525ae7788a1502f199eeda23879ce26a0171c85d4e016
title: Query Your Analytics Data in Natural Language with CRM Analytics MCP Server (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_mcp_server.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_mcp_server.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 367f3904f1cdf710323ab65e6af493d3cba57a9cc08b4a725ed591e2fd0dd81b
description: CRM Analytics MCP server is a Salesforce-hosted Model Context Protocol (MCP) server. Connect AI assistants such as Claude, Cursor, GitHub Copilot, and ChatGPT to your analytics data. With one OAuth connection, business users, developers, and admins can query governed CRM Analytics data in natural language, without building a custom integration. You can also make your CRM Analytics data available to agents.
products:
  - Cross Cloud
release: "264"
---
# Query Your Analytics Data in Natural Language with CRM Analytics MCP Server (Beta)

CRM Analytics MCP server is a Salesforce-hosted Model Context Protocol (MCP) server. Connect AI assistants such as Claude, Cursor, GitHub Copilot, and ChatGPT to your analytics data. With one OAuth connection, business users, developers, and admins can query governed CRM Analytics data in natural language, without building a custom integration. You can also make your CRM Analytics data available to agents.

**Where:** This change applies to CRM Analytics in Lightning Experience. CRM Analytics MCP server is available in production, sandbox, and scratch orgs. CRM Analytics is available for an extra cost in Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note CRM Analytics MCP server is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** To turn on CRM Analytics MCP Server, go to Setup, search for MCP Servers in Quick Find, and select it under API Catalog. Create an external client app (ECA) that uses OAuth 2.0 with Proof Key for Code Exchange. Then connect your MCP client using the server URL. Each user completes OAuth individually, so every request runs with the connected user's permissions.

#### See Also

- [_Salesforce Help_: Enable CRM Analytics MCP Server](https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_enable.htm&type=5&language=en_US)