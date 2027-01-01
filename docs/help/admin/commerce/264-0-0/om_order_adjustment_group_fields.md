---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df67938fc54ab23228a69becdb08f71c4f5c153b6c1f18b7b503c0e4c5d62a46
title: Order Adjustment Group Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_adjustment_group_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_adjustment_group_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a9c55b061379fd824c63a1218d6065bac427969a91ca4f25ea0e06df291a34e
description: The Order Adjustment Group object defines a related set of price adjustments to order products on one order. In Order Management, you usually interact with order adjustment group summaries instead of order adjustment groups.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Adjustment Group Fields

The Order Adjustment Group object defines a related set of price adjustments to order products on one order. In Order Management, you usually interact with order adjustment group summaries instead of order adjustment groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Adjustment Group object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15379e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15379e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e66 ">Adjustment Cause</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e69 ">Identifies the promotions applied.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e69 ">The description of the order adjustment group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e69 ">The name of the order adjustment group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e66 ">Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e69 ">The order associated with the adjustments in this order adjustment group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e66 ">Pretax Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e69 ">The total, not including tax, of all adjustments in the order adjustment
              group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e66 ">Related Adjustment Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e69 ">The order adjustment group associated with the original order.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e66 ">Total Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e69 ">The total tax for all order adjustments in the order adjustment group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e66 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e69 ">
              <p>The total, including tax, of all adjustments in the order adjustment group.</p>
              <p style="margin-bottom:0;">Total
                with Tax = Pretax Total + Total Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15379e69 ">
              <p>Shows the type of adjustment made.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Header—The adjustment was applied to the order’s balance and then distributed among the
                  order products in the adjustment group</li>
                <li>Split Line—The adjustment was applied to order product balances for the order products
                  in the adjustment group.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")