---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8d6ace10fc921567c721497fd5063b13884f1939247ecf4b136599cde5eeec9
title: Mobile MCP Tools Now Available on Salesforce DX MCP Server (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mobile_mcp_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_mcp_tools.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef312c424d9d0e102fa64ee423407ba6f1f4985c8300f939f84b043ce39c10a3
description: The Mobile Model Context Protocol (MCP) tools help developers create Lightning web components that adhere to Mobile Offline design patterns and integrate with device-native features.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Mobile MCP Tools Now Available on Salesforce DX MCP Server (Beta)

The Mobile Model Context Protocol (MCP) tools help developers create Lightning web components that adhere to Mobile Offline design patterns and integrate with device-native features.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Salesforce DX MCP Server is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

**Where:** The Mobile MCP tools are available in version 0.21.2 of the Salesforce MCP DX Server (Beta).

**Why:** The Mobile Offline MCP Tools provide comprehensive offline compatibility analysis and guidance for Lightning web components that work with offline-supported apps like Salesforce Mobile App Plus and the Field Service Mobile App.

The Mobile Native Capabilities MCP tools provide grounding context for creating Lightning web components that integrate with device-native capabilities such as barcode scanning, location services, contact access, and other mobile-specific features

**How:** Use the `--toolsets` flag to specify the toolsets when you configure the Salesforce DX MCP Server.

- `mobile` toolset: Tools for creating Lightning web components that integrate with device-native capabilities such as contact access, document scanning, and other mobile device related features.
- `mobile-core` toolset: A subset of tools from the mobile toolset focused on development, testing, and optimization of offline capable Lightning web components and the most essential device-native capabilities.

For more information on configuring toolsets with the Salesforce DX MCP Server, see [Install and Configure the Salesforce DX MCP Server (Beta)](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp_server.htm)

#### See Also

- [_Salesforce Developers_: Salesforce DX MCP Server and Tools (Beta)](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp.htm)
- [_Salesforce Developers_: Use MCP Tools for Mobile LWC and Offline Development (Beta)](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/dx_mobile_mcp_tools.htm)