---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39ce87d90f9d30cba978391a0865be63027e8a399911ab5964cd1c74abe506a2
title: Use the SLDS Guideline Tool (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/mcp/mcp-slds.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/mcp-slds.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fcc0fbf02dd17f1a50e660e666ca85fc41a05cd7c1a3f8ae53b89b1f0054e17
products:
  - Salesforce Platform
---
# Use the SLDS Guideline Tool (Beta)

The `guide_figma_to_lwc_conversion` tool provides Salesforce Lightning Design System (SLDS) guidelines and best practices to accelerate your LWC development, covering accessibility, responsive design, and correct component usage. This MCP tool is superseded by [the `experience-lwc-design-generate` skill](https://developer.salesforce.com/docs/platform/lwc/afv/afv-lwc-skills.md).

**note:** MCP Tools for LWC is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

To use this tool, pass the `--toolsets` flag as part of the `args` property of your MCP configuration file and specify `lwc-experts`. See [Use DX MCP Tools for LWC](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-intro.md) for configuration details.

## SLDS Design Guidelines (`guide_figma_to_lwc_conversion`)

The `guide_figma_to_lwc_conversion` tool offers SLDS guidelines and best practices for creating LWC components, such as SLDS implementation, accessibility standards, component usage, and responsive design patterns.

To use this tool, ask about developing accessible and responsive components using SLDS.

- Show me an SLDS pattern for a responsive record detail page with tabs and related lists.
- Explain how I can override the SLDS styles on a card.
- Recommend how to make this component responsiveness using the SLDS grid system.

**note:** Many SLDS patterns are available as a base component with built-in HTML attributes, methods, and events to speed up development. See the [Component Reference](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-component-library.md#component-reference) for more information.

**See Also**

- [Salesforce DX MCP Server](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp.htm)
- [LWC MCP Tools Reference](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-reference.md)
