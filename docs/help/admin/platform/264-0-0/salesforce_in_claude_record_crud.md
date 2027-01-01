---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 647b4c7179d363c6a21e6c6f493a43aa07fdb79efdb0c5c59a40ba2552203b11
title: How Record Creation and Updates Work in Salesforce in Claude
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/salesforce_in_claude_record_crud.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.salesforce_in_claude_record_crud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0be2ae40cbe97b03e95f1e0ecf3b1735243ea484a8e9d7ad66c8c33577ef6a39
description: Learn how record creation, editing, permissions, and validation rules function when managing records in Salesforce in Claude.
products:
  - Platform
release: "264"
---
# How Record Creation and Updates Work in Salesforce in Claude

Learn how record creation, editing, permissions, and validation rules function when managing records in Salesforce in Claude.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

Salesforce in Claude supports metadata-driven agent UI when validating record create and update on Salesforce objects. For more details, see [Metadata-Driven Agent UI in Headless Experiences](https://help.salesforce.com/s/articleView?id=platform.metadata_driven_agent_ui.htm&language=en_US).

For users to create and update records in Salesforce in Claude, a Claude admin must set the Dispatch tool on the Salesforce connector in Claude to **Needs Approval** (recommended) or **Always Allowed**. Setting Dispatch to **Deny** keeps Salesforce in Claude read only. For more information, see [Set Tool Restrictions for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_tool_restrictions.htm&release=264.0.0&type=5 "Decide whether your users can create and update Salesforce records from Claude, or only view them. Set these limits with tool restrictions on the Salesforce connector that comes with the Salesforce plugin.").

## Skills That Create and Update Records

Each product area has its own skills. In each product area's skills reference, skills that can create and update records are marked with an asterisk. See [Product Areas in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.claude_product_areas.htm&release=264.0.0&type=5 "Salesforce in Claude includes skills for sales, revenue, marketing, and commerce work. Explore what you can do in each product area.").