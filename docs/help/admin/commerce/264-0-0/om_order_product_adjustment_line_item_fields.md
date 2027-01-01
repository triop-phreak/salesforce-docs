---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9d340bddab2833664eacf1c9bfb966be0fd1568a122f86daef3dd7baf67e88a
title: Order Product Adjustment Line Item Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_product_adjustment_line_item_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_product_adjustment_line_item_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66f4614eea8c2e99146cd0b3a1c70c004ce45e58f22cb1d2cf59d55f43aa0b80
description: The Order Product Adjustment Line Item object represents an adjustment to the price of an order product, usually a discount. In Order Management, you usually interact with order product adjustment summaries instead of order product adjustments.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Product Adjustment Line Item Fields

The Order Product Adjustment Line Item object represents an adjustment to the price of an order product, usually a discount. In Order Management, you usually interact with order product adjustment summaries instead of order product adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Product Adjustment Line Item object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23885e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23885e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Adjustment Cause</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The promotion associated with the adjustment line item. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The total amount of the adjustment line item. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The user who created the order product adjustment line item record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The date and time that the order product adjustment line item record was created.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The description of the adjustment line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Last Modified By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The user who last changed the order product adjustment line item record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Last Modified Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The date when the order product adjustment line item record was last changed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The name of the adjustment line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Order Adjustment Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The order adjustment group that contains the order product adjustment line
              item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The order product to which the adjustment line item applies. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Product Adjustment Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Related Order Product Adjustment Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The original order product adjustment line item.&nbsp;Used for reference when a change
              order is created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Total Amount with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">
              <p>The total amount, including tax, for the order product adjustment line item.</p>
              <p style="margin-bottom:0;">Total
                Amount with Tax = Amount + Total Tax </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e66 ">Total Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23885e69 ">The tax on the amount.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")