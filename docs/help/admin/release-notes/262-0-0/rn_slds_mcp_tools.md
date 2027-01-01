---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0ad13c902ee7c8603ad6b186969881829af7242024e5a090e631a08a06cb658
title: Get Faster Design Guidance with SLDS MCP Tools (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_slds_mcp_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_slds_mcp_tools.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f35d696e75d3e7b896f9253ae4aee810f2c5be114c9e42008bac4f277dff208a
description: Speed up your UI development with instant Salesforce Lightning Design System (SLDS) styling hook and component blueprint guidance.
products:
  - Cross Cloud
release: "262"
---
# Get Faster Design Guidance with SLDS MCP Tools (Beta)

Speed up your UI development with instant Salesforce Lightning Design System (SLDS) styling hook and component blueprint guidance.

**Where:** SLDS Model Context Protocol (MCP) tools are available in the latest version of the Salesforce DX MCP Server (beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Salesforce DX MCP Server is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

**Why:** Use SLDS-focused MCP tools to discover styling hook definitions and use cases, explore styling hook categories, retrieve blueprint specifications by component name, and more. These tools provide the information needed to build accessible, brand-aligned Lightning components.

- `guide_slds_blueprints:` Access comprehensive SLDS component blueprint guidelines, reference documentation, and a complete index of all available blueprints organized by category.
- `explore_slds_blueprints:` Retrieve SLDS component blueprint specifications by name, category, Lightning base component, CSS class, or styling hook.
- `guide_slds_styling:` Get comprehensive SLDS styling hook guidelines, reference documentation, and a complete overview of available styling hooks by category.
- `explore_slds_styling:` Get usage patterns, accessibility notes, and validation checklists for semantic color hooks. For all other styling hooks, the tool provides the category, description, optional usage, and additional properties.

**How:** To access the new SLDS MCP tools, configure the Salesforce DX MCP Server to specify the `lwc-experts` toolset with the `--toolsets` flag. Because the tools aren’t Generally Available (non-GA), also include the `--allow-non-ga-tools` flag in your configuration.

#### See Also

- [_Lightning Web Components Developer Guide_: Use the LWC Development MCP Tools (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-lwc.html)
- [_Salesforce DX Developer Guide_: Install and Configure the Salesforce DX MCP Server (Beta)](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp_server.htm)