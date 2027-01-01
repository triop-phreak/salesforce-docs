---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 442e6690883422015a17ece8b2d0dc7e4ca091bd7157b4bda21ceb31381969d3
title: Action Button Group Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_action_button_group_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_action_button_group_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73ee714b9bcd43c5a7ce1b553787f78654b48a5067e7dbdd9070d828bf97ec60
description: Learn how action button groups behave in the Transaction Line Editor (TLE) and Sales Transaction Line Editor (STLE) to design an efficient experience for your sales team.
products:
  - Revenue Cloud
release: "264"
---
# Action Button Group Considerations

Learn how action button groups behave in the Transaction Line Editor (TLE) and Sales Transaction Line Editor (STLE) to design an efficient experience for your sales team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

Keep these requirements and system limits in mind when configuring your button layouts.

- Salesforce uses the default action button configuration until you configure a custom one. After you define a custom layout, the system uses that configuration instead.
- If you don't specify which actions appear or how they're arranged, the editor shows the default actions divided into four groups. The first three groups contain a single action each: QuoteAdjustment, AddAssets, and ImportQuoteLineItems. The last group contains the remaining actions, with only four visible.
- You can’t include Salesforce admin-created custom actions at the header or row level. Only standard, built-in STLE actions are available in the action picker.
- You can drag actions to reorder them within a group, but you can't drag entire button groups into a different order.
- Each action can belong to only 1 button group at a time.
- You can create up to 10 button groups, with each group having up to 10 actions. Only the first 10 actions appear on the STLE header at run time. The more button groups you add, the fewer buttons are visible.