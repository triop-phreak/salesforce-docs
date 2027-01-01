---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a9dcb4451a6821d254191a93e461003d8d50e3fbdb5cd183d508c8b64d90f47
title: Integrate AI Agents with Archive Data Through the Archive Connect API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_archive_connect_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_connect_api.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30b2323b53fdca730ec2ea592038fc9b1a92a824130007b1db3010ca0340fee0
description: The Archive Connect API connects AI agents to archived data for search, unarchive, analysis, and management operations. AI agents handle compliance tasks such as Right To Be Forgotten (RTBF) erasure requests and Personally Identifiable Information (PII) anonymization, storage analysis, and job log retrieval—all without manual intervention. The API provides 13 tools accessed through the Headless 360 Model Context Protocol (MCP) server.
products:
  - Cross Cloud
release: "262"
---
# Integrate AI Agents with Archive Data Through the Archive Connect API

The Archive Connect API connects AI agents to archived data for search, unarchive, analysis, and management operations. AI agents handle compliance tasks such as Right To Be Forgotten (RTBF) erasure requests and Personally Identifiable Information (PII) anonymization, storage analysis, and job log retrieval—all without manual intervention. The API provides 13 tools accessed through the Headless 360 Model Context Protocol (MCP) server.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions.

**Who:** This feature requires an Archive license.

**Why:** Automate time-consuming Archive tasks with AI-powered workflows. Instead of manually searching archived data or processing compliance requests, AI agents handle these operations for you. Common use cases include:

- Automate RTBF compliance: AI searches archived records and submits erasure requests.
- AI analyzes storage usage and recommends archiving strategies without admin intervention.
- Integrate Archive operations into AI-driven workflows for data management and compliance reporting.

**How:** Access Archive Connect tools through the Headless 360 MCP server. See the Archive Connect MCP Server reference for complete tool definitions, parameters, and usage examples.

#### See Also

- [_Salesforce Developers_: Archive Connect MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/archive-connect.html)