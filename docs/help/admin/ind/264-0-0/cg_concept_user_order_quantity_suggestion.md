---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 871d56ffb53d689dcb2e0e949c0d3c18068840337ee3cd43f687d9bef3aded24
title: Order Quantity Suggestion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_order_quantity_suggestion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_order_quantity_suggestion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 128bd27ebc9cb6051682e1eccc686570e7bd6454ac5dad341ddecb9939f7cda3
description: Sales reps can check suggestions for order quantities when they place an order. The quantity suggestion depends on the number of historical orders that's configured in the order template.
products:
  - Consumer Goods
release: "264"
---
# Order Quantity Suggestion

Sales reps can check suggestions for order quantities when they place an order. The quantity suggestion depends on the number of historical orders that's configured in the order template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

When an order is either opened or created, the system shows the suggested product quantity. Quantity is suggested if the product has the Order Quantity option selected in the order template. Also, the product must have a parent product and isn’t a part of any selectable promotions.

If the used order template has the quantity suggestion behavior as Last Quantities and a promotion is selected in the promotion filter, then the system shows the Apply Quantities field. When you tap this option, the suggested quantity is copied to the order.

For products that aren’t part of any promotions, the number of orders to consider (n) for calculation is the value specified in the Number of Historic Quantities field of the order template. Also, the system considers the orders for the same customer, the same order template, and released orders. The system suggest the average of order line item quantities for items with the same item template. For example, if a product is ordered multiple times in the same order with the same item template, then all the line items are considered. The system shows the suggested quantity per line item per unit of measure.

Here's an example how suggested quantity is calculated for products:

- Number of historic quantities (n) = 5
- Number of orders determined on the device with the same order template and customer = 3
- Previous orders<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37357e75">Order Qty</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37357e77">Sales Unit</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37357e79">Consumer Unit</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37357e81">Layer</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Order Qty" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e75 ">Order 1</td>
                <td data-label="Sales Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e77 ">
                  <ul>
                    <li>Not related to any promotions: 3</li>
                    <li>Related to promotion 1: 3</li>
                    <li>Related to promotion 2: 3</li>
                  </ul>
                </td>
                <td data-label="Consumer Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e79 ">0</td>
                <td data-label="Layer" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e81 ">0</td>
              </tr>
              <tr class="">
                <td data-label="Order Qty" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e75 ">Order 2</td>
                <td data-label="Sales Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e77 ">0</td>
                <td data-label="Consumer Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e79 ">3</td>
                <td data-label="Layer" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e81 ">0</td>
              </tr>
              <tr class="">
                <td data-label="Order Qty" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e75 ">Order 3</td>
                <td data-label="Sales Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e77 ">0</td>
                <td data-label="Consumer Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e79 ">0</td>
                <td data-label="Layer" class="slds-cell-wrap" style="vertical-align:top;" headers="d37357e81 ">3</td>
              </tr>
            </tbody>
          </table>

The system shows this suggested quantity in the Unit of Measures section of a mobile device.

 
| UoM section | Suggested Qty (Average of last 3 orders) |
| --- | --- |
| Sales Unit | ((3 + 3 + 3) of Order 1 + 0 of Order 2 + 0 of Order 3) / 3 = (9 + 0 + 0) / 3 = 9 / 3 = 3 |
| Consumer Unit | (0 + 3 + 0) / 3 = 3 / 3 = 1 |
| Layer | (0 + 0 + 3) / 3 = 3 / 3 = 1 |

For special orders, there are restrictions to modify quantities. If the None or Only Decrease options are selected in the Modify Quantity field in the order item template and quantity suggestion aren't applied, then you can't edit the suggestion. To apply the quantity suggestion, tap Apply Quantities and then make edits. For a delivery document, the quantity modification settings are applicable only if the selected option in the Consider Quantity Suggestion field of the order template is Preordered Quantity.