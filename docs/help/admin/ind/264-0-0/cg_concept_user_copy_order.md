---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d67ae2f2cd6a0b778e1e467310cdbfee40f99b673e401b6348b0a848b8c3117
title: Copy an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_copy_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_copy_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c82aa18c5725e42b5d4eda1638d9f38e5fe0f6b4b1b05683af01233fe040820
description: To quickly create an order, use the Copy option in the context menu of an order and copy the contents of the order. You can copy all items along with item templates and quantities from the source order. This option isn't available for deliveries and truck load documents and is only available for pre-orders.
products:
  - Consumer Goods
release: "264"
---
# Copy an Order

To quickly create an order, use the Copy option in the context menu of an order and copy the contents of the order. You can copy all items along with item templates and quantities from the source order. This option isn't available for deliveries and truck load documents and is only available for pre-orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

When you copy an order:

- The default creation date is the current date.
- Delivery date is set as the current date based on the order template setting.
- The order isn’t calculated.
- Manually updated values such as discounts are copied.
- Ordered items that belong to a valid selectable promotion are copied.
- Promotions that can be included in the promotion filter is determined based on the current date. So the promotion filter for the source order and copied order can have different promotion listings.
- The system shows the products from a refreshed or new promotion as presetting in the copied order when opened.

The system doesn't copy these items:

- Attachments such as signature records and pricing information.
- Attribute set records.
- Preset values such as delivery recipient, payer, and wholesaler.
- Items that belong to invalid order item templates.
- Additional items that were available in the source order generated via advanced pricing calculation; for example, free items.
- The Initiator, Responsible, and Owner users.
- Items that belong to a selectable promotion that's invalid.
- Items that are removed from a valid selectable promotion.

You can only copy orders based on the templates that:

- Have the creation platform as either Mobility or Both.
- Are valid.
- Have at least one user role assigned to the same user.