---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 426916ac62a17c73b897351458218bca997ab65ad9f805cad234c2d8e0c84c13
title: Return Orders for Visits and Delivery Tours (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_return_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_return_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93834fd0229abeca822d04f8ae2a3174ba119dc573f8d68d3c4d353d9dcb5790
description: Field reps and delivery drivers use return orders to process product returns, empty-container pickups, and reverse logistics during retail visits or delivery tours.
products:
  - Consumer Goods
release: "264"
---
# Return Orders for Visits and Delivery Tours (Enhanced Model)

Field reps and delivery drivers use return orders to process product returns, empty-container pickups, and reverse logistics during retail visits or delivery tours.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Consumer Goods Cloud enabled</td></tr></tbody></table>

During a retail visit or delivery tour, a field rep or driver can record returned products, including sellable goods, damaged or expired items, and empty containers. A return order generates a credit memo and triggers an inventory adjustment. A Return Order template determines how each returned line item affects pricing and inventory, applying rules consistently and reducing manual errors.

## Configure a Return Order Template

The template determines how each returned item affects pricing and inventory. The template applies the rules consistently and reduces manual errors.

- **Order Item Template (Price Effect)**: Set Price Effect to Subtractive for each return item template. This setting deducts the returned item’s value from the total order value and reflects the credit owed to the customer.
- **Order Item Template (Movement Direction)**: Set Movement Direction to In. This setting moves returned stock onto the driver’s truck or into the warehouse instead of toward the customer.
- **Order Item Template (Consider Delivery State)**: Typically, turn off Consider Delivery State for return item templates. When Consider Delivery State is off, field reps can process returns for products that are unavailable or don’t have a valid delivery state.
- **Item Meta Rules (Advanced Pricing)**: In advanced pricing, Item Meta Rules define how returned items are aggregated for calculation purposes. To exclude returns from the overall weight calculation, configure them as Neutral. Returned goods then don’t trigger freight surcharges on the order.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

Calculating Order and Return Totals

An order contains 10 Colas totaling 18.90 and 20 Sprites totaling 35.80. The customer returns 5 Waters valued at 4.95. The order also includes 100 promotional posters, but advertising material is configured as Neutral and doesn’t affect either total..

The According to Price Effect meta rule adds the standard items and subtracts the returned items, resulting in an order total of 49.75: 18.90 + 35.80 - 4.95 = 49.75. The Only Returns meta rule includes only the returned water, resulting in a return total of 4.95.

Calculation Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Step</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Price Type</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Reference</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Level</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Meta Rule</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">Base Price</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Item</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">2</td><td class="slds-cell-wrap" style="vertical-align:top;">Item Total</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">3</td><td class="slds-cell-wrap" style="vertical-align:top;">Order Total</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">Header</td><td class="slds-cell-wrap" style="vertical-align:top;">According to Price Effect</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">3</td><td class="slds-cell-wrap" style="vertical-align:top;">Return Total</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Header</td><td class="slds-cell-wrap" style="vertical-align:top;">Only Returns</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Return Surcharge</td><td class="slds-cell-wrap" style="vertical-align:top;">3</td><td class="slds-cell-wrap" style="vertical-align:top;">Header</td><td class="slds-cell-wrap" style="vertical-align:top;">Only Returns</td></tr></tbody></table>

Order Item Specification and Meta Rule Mapping

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Meta Rule</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Order Item Specification</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Effect</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">According to Price Effect</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td><td class="slds-cell-wrap" style="vertical-align:top;">Add (+)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">According to Price Effect</td><td class="slds-cell-wrap" style="vertical-align:top;">Return</td><td class="slds-cell-wrap" style="vertical-align:top;">Subtract (-)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">According to the Price Effect</td><td class="slds-cell-wrap" style="vertical-align:top;">Advertising Material</td><td class="slds-cell-wrap" style="vertical-align:top;">Neutral</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Only Returns</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td><td class="slds-cell-wrap" style="vertical-align:top;">Neutral</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Only Returns</td><td class="slds-cell-wrap" style="vertical-align:top;">Return</td><td class="slds-cell-wrap" style="vertical-align:top;">Add (+)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Only Returns</td><td class="slds-cell-wrap" style="vertical-align:top;">Advertising Material</td><td class="slds-cell-wrap" style="vertical-align:top;">Neutral</td></tr></tbody></table>

Business Result

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Line Item</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Order Item Specification</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Base Price</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Item Total</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Cola</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">1.89</td><td class="slds-cell-wrap" style="vertical-align:top;">18.90</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sprite</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">1.79</td><td class="slds-cell-wrap" style="vertical-align:top;">35.80</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Water</td><td class="slds-cell-wrap" style="vertical-align:top;">Return</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">0.99</td><td class="slds-cell-wrap" style="vertical-align:top;">4.95</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Poster</td><td class="slds-cell-wrap" style="vertical-align:top;">Advertising Material</td><td class="slds-cell-wrap" style="vertical-align:top;">100</td><td class="slds-cell-wrap" style="vertical-align:top;">0.49</td><td class="slds-cell-wrap" style="vertical-align:top;">49.00</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Order Total</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">49.75</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Return Total</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">4.95</td></tr></tbody></table>

You can require that a supervisor approve a return before it is accepted and processed.

**Release Validation**: Standard invoices require a total order value greater than zero before they can be released.The greater-than-zero requirement doesn’t apply to return documents. Because payment collection is off for return order types, return documents can be released with a zero or negative total value.