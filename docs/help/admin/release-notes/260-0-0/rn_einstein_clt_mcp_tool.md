---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45247e83911b49cad39325e86be49d035066d0771586387e073b8cbca6cecdfd
title: Accelerate Custom Lightning Type Creation for Agentforce with the Lightning Types MCP Tool (Developer Preview)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_clt_mcp_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_clt_mcp_tool.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 167d525d2b23392f6e16af2cf5b5e7a579e1b88dadbb29a6ef1ac504b0470028
description: The Lightning Types Model Context Protocol (MCP) tool in the Salesforce DX MCP Server provides a dynamic way to create and enhance your custom Lightning types. Salesforce DX MCP Server uses large language models (LLMs) to generate the necessary LightningTypeBundle metadata files, including schema.json, editor.json, and renderer.json. You use these custom Lightning types to generate the custom Lightning Web Component (LWC) responses that you’re looking for. This feature supports Agentforce Employee agents in Lightning Experience and Agentforce Service agents via Enhanced Chat v2. You can also define structured outputs in Prompt Builder with these Lightning types.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Accelerate Custom Lightning Type Creation for Agentforce with the Lightning Types MCP Tool (Developer Preview)

The Lightning Types Model Context Protocol (MCP) tool in the Salesforce DX MCP Server provides a dynamic way to create and enhance your custom Lightning types. Salesforce DX MCP Server uses large language models (LLMs) to generate the necessary LightningTypeBundle metadata files, including schema.json, editor.json, and renderer.json. You use these custom Lightning types to generate the custom Lightning Web Component (LWC) responses that you’re looking for. This feature supports Agentforce Employee agents in Lightning Experience and Agentforce Service agents via Enhanced Chat v2. You can also define structured outputs in Prompt Builder with these Lightning types.

**Where:** The Lightning Types MCP tool is available in the latest version of the Salesforce DX MCP Server (beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note The Lightning Types MCP tool feature is available as a developer preview. Feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don’t implement functionality developed with these commands or tools.

**When:** This feature is available starting the week of February 9, 2026.

**How:** Access the Lightning Types MCP tool, which works with your integrated development environment (IDE), through Agentforce or other MCP clients of your choice. The Salesforce DX MCP Server is preconfigured in Agentforce Vibes Extension. To interact with the tool, turn on the server in Agentforce, which is a part of Agentforce Vibes Extension. After the server is running, interact with it by using natural language prompts to create, enhance, and get guidance on your custom Lightning types.

#### See Also

- [Salesforce DX MCP Server and Tools (Beta)](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp.htm)