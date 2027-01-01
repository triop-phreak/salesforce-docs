---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44a99aa286c07b61442019539ef170668063670616a785e84826d01494a513c0
title: Return Order Item Adjustment Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_return_order_item_adjustment_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_return_order_item_adjustment_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dac32ab93fcadc4db58de26e408d4fb6991b798bc1347e98953c7e2533b2d0fd
description: The Return Order Item Adjustment object represents a price adjustment on a return order line item.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Return Order Item Adjustment Fields

The Return Order Item Adjustment object represents a price adjustment on a return order line item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Return Order Item Adjustment object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27460e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27460e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e66 ">Adjustment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e69 ">The amount, not including tax, of the price adjustment on the return order
              item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e66 ">Adjustment with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e69 ">
              <p>The total amount of the adjustment, including tax.</p>
              <p style="margin-bottom:0;">Adjustment with Tax = Adjustment
                + Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e69 ">The description of the return order item adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e66 ">Order Product Adjustment Line Item Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e69 ">The order product adjustment line item summary associated with the return order item
              adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e66 ">Return Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e69 ">The description of the return order item adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e66 ">Return Order Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e69 ">The return order line item to which this adjustment applies.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e66 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27460e69 ">The tax on the adjustment.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")