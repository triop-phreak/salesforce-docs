---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09a01ecb317323e405fb6b61d780ca052b2451b2aa3f43417f44f34f1619456d
title: How Record Creation and Updates Work in Salesforce in Microsoft Copilot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/m365copilot_record_crud.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.m365copilot_record_crud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bee6e2e49355fd0737302d50ecc5b12b4f8bbac71e828e664d02360f674f58e
description: Create and update records for most standard objects and all custom objects in Microsoft 365 Copilot. Your permissions and validation rules apply to every change.
products:
  - Platform
release: "264"
---
# How Record Creation and Updates Work in Salesforce in Microsoft Copilot (Beta)

Create and update records for most standard objects and all custom objects in Microsoft 365 Copilot. Your permissions and validation rules apply to every change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Microsoft 365 Copilot license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Microsoft Copilot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

- Your Salesforce permissions, sharing settings, and field-level security determine which records and fields you can change.
- Microsoft 365 Copilot asks you to confirm each change unless you chose **Always allow** for that tool. To get confirmations again, switch the tool back to **Needs approval**. See [Set Tool Approvals for Salesforce in Microsoft Copilot](https://help.salesforce.com/s/articleView?id=platform.m365copilot_tool_restrictions.htm&release=264.0.0&type=5 "Configure what approval checks Microsoft 365 Copilot requires to change your Salesforce data. You manage these settings yourself in Microsoft 365 Copilot.").

Salesforce in Microsoft Copilot supports metadata-driven agent UI when validating record create and update on Salesforce objects. For more details, see [Metadata-Driven Agent UI in Headless Experiences](https://help.salesforce.com/s/articleView?id=platform.metadata_driven_agent_ui.htm&language=en_US).

## Skills That Create and Update Records

Each product area has its own skills. In each product area's skills reference, an asterisk (\*) marks the skills that can create and update records. For sales skills, see [Sales Skills Reference for Salesforce in Microsoft Copilot](https://help.salesforce.com/s/articleView?id=platform.m365copilot_sales_skills_ref.htm&release=264.0.0&type=5 "Browse the sales skills available in Salesforce in Microsoft Copilot, organized by use case.").