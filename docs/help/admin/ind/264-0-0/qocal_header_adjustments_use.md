---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2d03c121950eb76cbb9cfadff085b601d1cf9e29852352fb94bc50513187003
title: Apply Header Adjustments to Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_header_adjustments_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_header_adjustments_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6f239537109e6ae56ebe3bf8d4d16f73a5dc2ee66998aabf4eb74040c53496d
description: Provide amount and percent discounts or override the total amount for an entire quote or order. Transaction Management automatically distributes these discounts equally or proportionally among line items based on your selected distribution method. The price waterfall shows the specific discount applied to each line item to ensure pricing transparency.
products:
  - Revenue Cloud
release: "264"
---
# Apply Header Adjustments to Quotes and Orders

Provide amount and percent discounts or override the total amount for an entire quote or order. Transaction Management automatically distributes these discounts equally or proportionally among line items based on your selected distribution method. The price waterfall shows the specific discount applied to each line item to ensure pricing transparency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66144e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66144e71 ">To use header discounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66144e71 ">Salesforce Pricing Run Time User permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Complete the setup for header adjustments, to apply header adjustments to your transactions. See [Set Up Header Adjustments](https://help.salesforce.com/s/articleView?id=ind.qocal_header_adjustments_overview.htm&type=5&language=en_US).

Modify the total price of a transaction by selecting an adjustment type and distribution logic within the Manage Header Adjustment interface.

1. Open a quote or an order.
2. Click **Manage Header Adjustment**.
3. Select an adjustment type.
    - **Amount**: Distributes a specific currency amount among all lines based on the selected distribution logic.
    - **Percentage**: Applies a specified discount percentage to every line item.
    - **Amount Override**: Calculates the difference between your specified value and the current total price, then distributes that difference among all lines.
4. Enter an adjustment value.
5. Select adjustment distribution logic.
    - **Equal**: Distributes the discount value equally among all line items.
    - **Proportionate**: Distributes the discount proportionally based on the List Price Total (List Price \* Quantity) of each line.
6. Click **Reprice All** if the Delta Pricing for Quotes and Orders setting is turned on.
    
    The system applies adjustments correctly and shows accurate prices for all lines.

#### See Also

- [Discount Distribution Service](https://help.salesforce.com/s/articleView?id=ind.pricing_discount_spread_service.htm&language=en_US)
- [Set Up Delta Pricing for Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_use_delta_pricing_for_quotes_and_orders.htm&language=en_US)