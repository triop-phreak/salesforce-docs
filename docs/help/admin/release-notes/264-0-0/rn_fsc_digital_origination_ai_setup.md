---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73031ad5f4c7dab06deb637d333eed6f4d030822f63a01b613616574c643fbf1
title: Configure Home Loan Origination with an AI Coding Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_digital_origination_ai_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_digital_origination_ai_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ebad981d5a0f60f808f6dcf3627f4bbbf9ec5e070280498da2ac58ab4e791a0
description: Configure digital origination for home loans by describing the product and origination journey that you want. Your AI coding assistant coordinates setup across product catalogs, pricing, application intake, disclosures, document requirements, stage management, participant access, and the underwriter console to reduce manual configuration across each area.
products:
  - Cross Cloud
release: "264"
---
# Configure Home Loan Origination with an AI Coding Assistant

Configure digital origination for home loans by describing the product and origination journey that you want. Your AI coding assistant coordinates setup across product catalogs, pricing, application intake, disclosures, document requirements, stage management, participant access, and the underwriter console to reduce manual configuration across each area.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Lending, and requires access to the Headless 360 MCP Server (Beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**How:** Use an AI coding assistant, such as Agentforce Vibes or Claude Code, that's connected to your org through the Headless 360 MCP Server (Beta) and Salesforce CLI, and describe your goal. For example, "Set up home loan origination in the org." The assistant identifies the relevant Digital Origination for home loan configuration skill and runs the setup on your behalf.

#### See Also

- [Developer Guide: _Headless 360 MCP Server_](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)