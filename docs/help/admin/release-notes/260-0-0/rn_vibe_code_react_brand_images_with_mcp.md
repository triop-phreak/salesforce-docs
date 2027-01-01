---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d4cacd8534e49c1472d8ce68d82eda4329b8ff619a4285103b27b4989a6d7bf
title: Brand and Add Images to Your React App with the Content Read-Only MCP Server (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_vibe_code_react_brand_images_with_mcp.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_vibe_code_react_brand_images_with_mcp.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f8cdcbed0f11ea62d50e0390b365369f8409dd84d828d7ca1c3a0cdc56a9dc6
description: Use natural language prompts to apply a saved brand to your entire React app or to find and add images to individual app pages or sections. When you enable the Content Read-Only Model Context Protocol (MCP) server in your org and configure it in Agentforce Vibes Extension, Agentforce Vibes can use server tools to access published brands and images from Salesforce CMS.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Brand and Add Images to Your React App with the Content Read-Only MCP Server (Beta)

Use natural language prompts to apply a saved brand to your entire React app or to find and add images to individual app pages or sections. When you enable the Content Read-Only Model Context Protocol (MCP) server in your org and configure it in Agentforce Vibes Extension, Agentforce Vibes can use server tools to access published brands and images from Salesforce CMS.

**Where:** This feature is available in Lightning Experience in Developer Edition, scratch orgs, and sandboxes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note The Content Read-Only MCP server is a beta service that is subject to the Beta Services Terms at [Agreements -](https://www.salesforce.com/company/legal/) [Salesforce.com](http://salesforce.com) or a written Unified Pilot Agreement, if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer’s sole discretion.

The Non-GA Services are used in conjunction with GA Services which consume paid credits or entitlements ("entitlements"). Any corresponding consumption of entitlements arising from Customer's use of the Non-GA Services shall not give rise to any refund or credit rights.

**When:** This feature is available starting April 15, 2026.

**How:** From Setup, in the Quick Find box, enter CMS and select **Salesforce CMS**. Turn on **Access the Content Read-Only MCP Server and Tools (Beta)**.

Then, in the Quick Find box, enter MCP and select **MCP Servers**. Find the content-readonly MCP server, click to open its detail page, and then click **Activate**.

To use the content-readonly MCP server in the Agentforce Vibes Extension, add it as a remote server, and then connect it to the org that contains your CMS content.

#### See Also

- [Use the CMS Base (Beta) Data Kit to Ingest Content into Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cms_base_data_kit_beta.htm&release=260&type=5 "To support experiences that are driven by content metadata, such as semantic search for content, deploy the new CMS Base (Beta) data kit. When you use this data kit, Data 360 can ingest content metadata from Salesforce CMS. The data model objects (DMOs) released in Spring ’26 are available in Data 360 after you install the data kit.")