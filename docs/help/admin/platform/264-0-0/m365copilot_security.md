---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e48845c87f60a4f9c71121a612cc995308654e66afd2c35140cf730d69befb7d
title: Security, Permissions, and Data Handling for Salesforce in Microsoft Copilot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/m365copilot_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.m365copilot_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eebcae366326e532b707c7fc84b603889320ec5fd4cc0cb4d49d5bf3ed0ba95
description: Salesforce in Microsoft Copilot uses the same permission model as the rest of Salesforce. Microsoft 365 Copilot sees only the data that each user can access. Learn how users log in, how admins control access, and who governs your data after it reaches Microsoft.
products:
  - Platform
release: "264"
---
# Security, Permissions, and Data Handling for Salesforce in Microsoft Copilot (Beta)

Salesforce in Microsoft Copilot uses the same permission model as the rest of Salesforce. Microsoft 365 Copilot sees only the data that each user can access. Learn how users log in, how admins control access, and who governs your data after it reaches Microsoft.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Microsoft 365 Copilot license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Microsoft Copilot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

- **User permissions**: Each user logs in with their own Salesforce credentials. Their profile, permission sets, sharing rules, and field-level security apply to every request.
- **Access control**: Only users with the Salesforce in Microsoft Copilot User permission set can connect. To remove a user's access, remove them from the permission set. To remove everyone's access, turn off Salesforce in Microsoft Copilot (Beta) in Salesforce Go, or remove the connector in the Microsoft 365 admin center.
- **Data handling in Microsoft**: After your data reaches Microsoft through the MCP connection, your company's contract with Microsoft, not Salesforce, governs how Microsoft handles the data. Confirm data-handling terms directly with Microsoft.

#### See Also

- [How Skills Work in Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_how_skills_work.htm&release=264.0.0&type=5 "Learn how Microsoft 365 Copilot matches your requests to the right Salesforce skill.")