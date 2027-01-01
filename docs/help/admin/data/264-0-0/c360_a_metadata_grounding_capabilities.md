---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 639daac7002f1663b5b2626131d92eff403f34907104e754360815ad2e60f20e
title: Metadata Grounding Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_metadata_grounding_capabilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_metadata_grounding_capabilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6edf651e9409c9858df62acb1bd554ba09c96b75c316017285053e4f73de714e
description: With metadata grounding, you discover, understand, and reuse metadata through natural language interactions. Metadata grounding capabilities accelerate development and customization by making your Salesforce ecosystem accessible and actionable.
products:
  - Data 360
release: "264"
---
# Metadata Grounding Capabilities

With metadata grounding, you discover, understand, and reuse metadata through natural language interactions. Metadata grounding capabilities accelerate development and customization by making your Salesforce ecosystem accessible and actionable.

Key capabilities include:

- **Discover Metadata:** Use natural language to search across your metadata. Powered by Data 360 hybrid search, find relevant objects, fields, and metadata components by using semantic and keyword searches via the Metadata Grounding Model Context Protocol (MCP) server. For example, search for "fields related to lease end date or contract expiration" or "Which objects track reservations or bookings?" without knowing exact API names or browsing through the setup.
- **Understand Metadata**: Get clear explanations of what metadata represents and how it functions in Salesforce. Understand the purpose of custom objects, the meaning of field names, security configurations, and how components solve specific business problems. Use this contextual understanding to make informed decisions about reusing existing metadata versus creating configurations. For example, ask “What does the Lease End Date field track?”
- **Reuse Metadata:** Use existing metadata patterns to create customizations quickly. Reference working configurations as templates for new fields, objects, or metadata components. Use existing patterns to configure other metadata types, such as building flows that reference specific fields, create page layouts with existing components, or write metadata validation rules based on your existing data model.

For more information on Metadata Grounding MCP Server, see [Metadata Grounding MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/metadata-grounding.html).