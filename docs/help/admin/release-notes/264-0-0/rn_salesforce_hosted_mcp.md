---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 193f6139ea06198a31d8b35126e52ea85fc8edac9a4692fa7b6c9d6b7b9af935
title: Connect Any Agent to Salesforce with the Salesforce MCP Server (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_salesforce_hosted_mcp.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_hosted_mcp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 891f03c0fb59968e45ebdbc684018dc4257627225bca524a1143b4a0578b4211
description: Give Claude, ChatGPT, and other MCP-aware agents access to the full breadth of Salesforce through a single connection. Instead of thousands of individual tools, the Salesforce MCP Server provides a small, stable set of tools backed by over 1,700 Salesforce-authored skills, and you can add custom skills that reflect your business. The Salesforce MCP Server replaces the Headless 360 MCP Server (Beta).
products:
  - Cross Cloud
release: "264"
---
# Connect Any Agent to Salesforce with the Salesforce MCP Server (Generally Available)

Give Claude, ChatGPT, and other MCP-aware agents access to the full breadth of Salesforce through a single connection. Instead of thousands of individual tools, the Salesforce MCP Server provides a small, stable set of tools backed by over 1,700 Salesforce-authored skills, and you can add custom skills that reflect your business. The Salesforce MCP Server replaces the Headless 360 MCP Server (Beta).

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** The Salesforce MCP Server is available on a staggered basis starting December 8, 2026.

**Who:** To register an agent in the Headless Toolkit App, you need the Headless Toolkit Manage permission set. Agents act with the permissions of the user who connects them.

**Why:** With the Salesforce MCP Server, your agents can:

- Reach over 28,000 Salesforce APIs, including more than 10,000 that are available only to MCP clients.
- Find the right skill for a request with the Discover tool, which returns only the skills that the user has permission to use.
- Analyze your metadata for better results.
- Create and update records under the same validation rules as the Lightning Experience UI, with object permissions, field-level security, and sharing rules applied.

**How:** Register your agent in the Headless Toolkit App, which creates the external client app for you. Then, from Setup, in the Quick Find box, enter MCP Servers, select **MCP Servers**, and activate the **Salesforce** server. Connect your MCP client to the Salesofrce MCP Server URL. Your org needs Flex Credits

If you use the Headless 360 MCP Server (Beta), update your MCP client to use the Salesforce MCP Server URL. The Headless 360 MCP Server retires on March 8, 2027.

#### See Also

- [_Salesforce Developers_: Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html)
- [_Salesforce Developers_: Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.html)
- [_Salesforce Help_: Prepare Your Org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&language=en_US)