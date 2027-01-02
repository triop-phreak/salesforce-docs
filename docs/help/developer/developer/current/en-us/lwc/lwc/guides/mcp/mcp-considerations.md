---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e11c0a644ec6afe85f5a2bdf52bf4a51ad7463f64c2f53ed14212e183abb072b
title: LWC MCP Tools Usage Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/mcp/mcp-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/mcp-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 697d136a2c93323fee6384da8df0c386163982718c3042c94de00820ee9ff994
products:
  - Salesforce Platform
---
# LWC MCP Tools Usage Considerations

When using the MCP tools for LWC development, consider these usage guidelines.

- MCP tools are no longer recommended for AI-assisted LWC development. Consider using [LWC skills](https://developer.salesforce.com/docs/platform/lwc/afv/afv-lwc-skills.md) instead.
- MCP tools use generative AI, which can produce inaccurate or harmful responses. Before using the generated output, review it for accuracy and safety.
- Some MCP tools can invoke other tools depending on your prompts, but the tools aren't guaranteed to run. Check that the tool is enabled in your [DX MCP server configuration](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp_server.htm).
- When writing your prompt, you can explicitly request a specific LWC MCP tool that's been enabled. Refer to the MCP tool by name and describe the task you need the tool to perform in natural language. For example, "Use the guide_lwc_best_practices tool to review this component".

**See Also**

- [Use DX MCP Tools for LWC (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-intro.md)
