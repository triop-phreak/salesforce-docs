---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1fbafa3c1bf57af239a0dc9a69652d7432fbec1255b78d2b49914a0dbe7d0d2
title: Configure Document AI Faster with the Data 360 MCP Server
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_document_ai_headless_mcp.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_document_ai_headless_mcp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae277ac1b5a2ad3ca3b92f5a6c780f1f0c0b2c3de684e438608c2a525dca728b
description: Build, test, and activate Document AI configurations through natural-language conversation with an AI agent, without navigating the UI. Connect an AI agent, such as Claude or Cursor, to the Data 360 MCP server to generate document schemas, verify extraction accuracy, and publish them for production use.
products:
  - Cross Cloud
release: "264"
---
# Configure Document AI Faster with the Data 360 MCP Server

Build, test, and activate Document AI configurations through natural-language conversation with an AI agent, without navigating the UI. Connect an AI agent, such as Claude or Cursor, to the Data 360 MCP server to generate document schemas, verify extraction accuracy, and publish them for production use.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:**This feature is available on a rolling basis starting in August 2026.

**Why:** Headless setup adds a faster, conversational path to Document AI configuration. Key benefits include:

- Deploy document extraction in under an hour.
- Set up configurations without specialized technical skills.
- Improve accuracy as the agent iterates on extraction prompts based on your feedback.
- Build comprehensive document automations by linking extraction APIs and schemas with Apex and Salesforce Flow via simple AI agent prompts, eliminating the need for custom code.

**How:** The agent checks your models and Document AI configuration, generates a schema from your sample file, and creates a configuration through the **Without a Source Object** path. Review the configuration, and then work with the agent to test the schema against your sample file.

#### See Also

- [_Salesforce Help_: Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&language=en_US)
- [_Salesforce Help_: Create a Document Schema Configuration Without a Source Object](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_new_config_no_source.htm&language=en_US)