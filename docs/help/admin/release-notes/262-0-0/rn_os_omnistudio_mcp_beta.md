---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d04dcfbb32d467c9b99a9995fb1923a5e5afc189beebec9aefe235bc80d560e
title: Accelerate Flexcard Development with Omnistudio MCP (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_os_omnistudio_mcp_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_os_omnistudio_mcp_beta.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0492f9a1e25e9f80ea4acfd4223cc5e4368f24a50aa5c7de7bc38f835344615
description: Use the Omnistudio Model Context Protocol (MCP) server to bridge the gap between AI and low-code development. This implementation of MCP functions as a governed pathway for connecting AI agents directly to your Omnistudio development lifecycle. Use AI to quickly convert requirements, such as plain text, screenshots, or UX mockups, into functional Flexcard templates. Then iterate, simulate, and test your components before deployment.
products:
  - Cross Cloud
release: "262"
---
# Accelerate Flexcard Development with Omnistudio MCP (Beta)

Use the Omnistudio Model Context Protocol (MCP) server to bridge the gap between AI and low-code development. This implementation of MCP functions as a governed pathway for connecting AI agents directly to your Omnistudio development lifecycle. Use AI to quickly convert requirements, such as plain text, screenshots, or UX mockups, into functional Flexcard templates. Then iterate, simulate, and test your components before deployment.

**Where:** This change applies to Lightning Experience, Experience Cloud sites, and all versions of Enterprise, Performance, and Unlimited editions where Omnistudio is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Omnistudio MCP is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](http://Salesforce.com) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Who:** This feature is available to Omnistudio customers who use the standard runtime and standard designer.

**How:** Install the Salesforce CLI and then add this configuration to your client settings:

```
{
  "omnistudio-mcp": {
    "command": "npx -y @salesforce/omnistudio-mcp"
  }
}
```

#### See Also

- [_Salesforce Help for Omnistudio_: Use the Omnistudio MCP (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.os_mcp.htm&language=en_US)