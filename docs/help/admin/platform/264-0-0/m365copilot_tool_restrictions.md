---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54ae44da84c5de3cabddfbb388f3b22fe83e608842d40b856407cbae00732b57
title: Set Tool Approvals for Salesforce in Microsoft Copilot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/m365copilot_tool_restrictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.m365copilot_tool_restrictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed8650cf282e918d5b8f1eb9260d293bf5bf1ec1ee411a516c831ba44f141a9c
description: Configure what approval checks Microsoft 365 Copilot requires to change your Salesforce data. You manage these settings yourself in Microsoft 365 Copilot.
products:
  - Platform
release: "264"
---
# Set Tool Approvals for Salesforce in Microsoft Copilot (Beta)

Configure what approval checks Microsoft 365 Copilot requires to change your Salesforce data. You manage these settings yourself in Microsoft 365 Copilot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Microsoft 365 Copilot license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Microsoft Copilot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

| Tool | Default Setting | Notes |
| --- | --- | --- |
| Dispatch | Needs approval | Creates and updates records. |
| Display widget | Needs approval | Shows results in interactive widgets, such as record cards and tables. It doesn't change records, but Copilot groups it with the write tools. |

To change your approvals, in Microsoft 365 Copilot, go to **Settings** > **Sources**, and find the Salesforce tools. Copilot groups them into write tools (Dispatch and Display widget), which need your approval by default, and read tools, such as Discover and Describe, which are always allowed.

For each write tool, select whether Copilot asks first or runs the tool without asking. If you select **Always allow** for a tool, you can switch it back to **Needs approval**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Copilot labels the write tools **Write/Delete**, but skills can't delete records.

#### See Also

- [How Skills Work in Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_how_skills_work.htm&release=264.0.0&type=5 "Learn how Microsoft 365 Copilot matches your requests to the right Salesforce skill.")