---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2fc7cd91c03771d6c069aebb7beec1de32a02ec3557fb7f4b9b6664160d87a0
title: Order Line Item Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_order_line_item_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_order_line_item_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c46377aa12388c540cdd2b4301e5104230c8a14e90669c598eee90c8a3e0338
description: When an order is submitted, each line item gets an action, such as Add and Amend. Learn about what these actions mean in Dynamic Revenue Orchestrator.
products:
  - Revenue Cloud
release: "264"
---
# Order Line Item Actions

When an order is submitted, each line item gets an action, such as Add and Amend. Learn about what these actions mean in Dynamic Revenue Orchestrator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Order Line Item Actions

- Add: The item is added to the order. This is the most common action for a new order.
- Amend: A supplemental order is submitted, changing this item in some way from the original order.
- Renew: An order is submitted to renew the lifecycle of a product.
- NoChange: There's no change at all to the item.
- Cancel: The item is canceled and isn't to be fulfilled.