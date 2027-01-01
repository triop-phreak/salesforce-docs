---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea66d7aa48a8a4c01fbafdade2af869929c694d6a80c612032174aabf9a161cd
title: How Skills Work in Salesforce in Microsoft Copilot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/m365copilot_how_skills_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.m365copilot_how_skills_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d3d5ed847d0bd874ef79f3e57fbecf05263ef9bfe8a6ca878d969e1ea0c3fa1
description: Learn how Microsoft 365 Copilot matches your requests to the right Salesforce skill.
products:
  - Platform
release: "264"
---
# How Skills Work in Salesforce in Microsoft Copilot (Beta)

Learn how Microsoft 365 Copilot matches your requests to the right Salesforce skill.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Microsoft 365 Copilot license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Microsoft Copilot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Skills are pre-built prompts that specify what data to pull and what action to take. Microsoft 365 Copilot matches each request to the correct skill, even if you don't know the skill's name. For example, Prep me for my Acme call tomorrow triggers the See Account Context skill. To use a specific skill, enter a forward slash (/) followed by the skill ID, such as /account-context.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Your Salesforce permissions determine which records you can create and update. Before Copilot changes a record, it asks for your approval unless you selected **Always allow** for that tool. In the skills reference for your product area, an asterisk (\*) marks the skills that can change records, such as [Sales Skills Reference for Salesforce in Microsoft Copilot](https://help.salesforce.com/s/articleView?id=platform.m365copilot_sales_skills_ref.htm&release=264.0.0&type=5 "Browse the sales skills available in Salesforce in Microsoft Copilot, organized by use case."). For supported objects and validation, see [How Record Creation and Updates Work in Salesforce in Microsoft Copilot](https://help.salesforce.com/s/articleView?id=platform.m365copilot_record_crud.htm&release=264.0.0&type=5 "Create and update records for most standard objects and all custom objects in Microsoft 365 Copilot. Your permissions and validation rules apply to every change.").

#### See Also

- [Security, Permissions, and Data Handling for Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_security.htm&release=264.0.0&type=5 "Salesforce in Microsoft Copilot uses the same permission model as the rest of Salesforce. Microsoft 365 Copilot sees only the data that each user can access. Learn how users log in, how admins control access, and who governs your data after it reaches Microsoft.")
- [Set Tool Approvals for Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_tool_restrictions.htm&release=264.0.0&type=5 "Configure what approval checks Microsoft 365 Copilot requires to change your Salesforce data. You manage these settings yourself in Microsoft 365 Copilot.")