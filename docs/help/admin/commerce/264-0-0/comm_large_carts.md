---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc9662c2b83b7e5e72d606fe24c0c3add01bc741d49a20bb6fb5f5139b215c8a
title: Increase Cart Size Limits for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_large_carts.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_large_carts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 983b67217823653bc1264dbdebf27b78cbb950ad3768e2970451bc6632507f0b
description: Most stores limit cart size to 500 line items per order. However, if your B2B store requires a higher limit, you can enable support to process up to 2,000 line items per order. To increase your line item limit, contact Customer Support.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Increase Cart Size Limits for a B2B Store

Most stores limit cart size to 500 line items per order. However, if your B2B store requires a higher limit, you can enable support to process up to 2,000 line items per order. To increase your line item limit, contact Customer Support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Enable Promotion Support

Make sure to enable promotion support for large carts. Otherwise, promotions aren’t evaluated for carts with a total quantity of more than 10,000. To request promotion support for large carts, contact your Salesforce Administrator.

## Understand Changes to Promotion Functionality

After you enable promotion support for large carts, promotions ignore quantity limits on discounts, which can impact certain promotion scenarios. Here are some examples.

- Total Fixed Price discounts–When you create a Total Fixed Price discount, you set a quantity limit to offer a select number of items for a specific reduced rate. For example, you offer three shirts for $50. Because the promotion evaluator ignores quantity limits for large carts, Total Fixed Price promotions sometimes result in either no discount or a larger discount than expected. If you enable promotion support for large carts, we recommend not using Total Fixed Price discounts.
- Percent Off, Fixed Amount Off Unit, and Fixed Price discounts–Quantity limits are ignored, so discounts apply to all items that meet the conditions. For example, you offer a 10% discount on an item priced at $10, but limit the quantity to one. If a customer adds a quantity of 10 for this item, the result is a $10 discount.
- Buy 1, Get 1–Because quantity is ignored on a line item, a line item counts as only one qualifying item. Therefore, two items with the same SKU don’t qualify for a “Buy 1, Get 1” promotion. Instead, consider creating promotions for “Buy X, Get Y.”