---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6791a2c76cb6b468765b6dfcc504fe6def15ccf0c3a251c0047cdbf90c4a332
title: Return Order Item Tax Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_return_order_item_tax_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_return_order_item_tax_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8d41e4fdb152bb4c3f64a34f22dca9abd5c710cc5aa4d0fb7437ffb6cc9c120
description: The Return Order Item Tax object represents the tax on a return order line item or a return order item adjustment.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Return Order Item Tax Fields

The Return Order Item Tax object represents the tax on a return order line item or a return order item adjustment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Return Order Item Tax object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16165e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16165e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e66 ">Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e69 ">The tax amount on the return order item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e69 ">The description of the return order item tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e66 ">Order Product Tax Line Item Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e69 ">The order product tax line item summary associated with the order item summary that
              corresponds to the return order line item to which the tax applies.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e66 ">Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e69 ">The tax rate used to calculate the amount.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e66 ">Return Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e69 ">The return order associated with the return order item tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e66 ">Return Order Item Adjustment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e69 ">For tax on an adjustment, this field shows the return order item adjustment to which
              the tax applies. If this field is blank, the tax applies to a return order line
              item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e66 ">Return Order Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e69 ">For tax on a return order line item, this field shows the return order line item. For
              tax on an adjustment, this field shows the return order line item to which the adjustment
              applies.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e66 ">Tax Effective Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e69 ">The date when the amount was calculated.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16165e69 ">
              <p>Indicates whether the amount on the tax line is an estimate or the final calculated
                amount. </p>
              <p>Possible values are:</p>
              <ul>
                <li>Actual</li>
                <li>Estimated</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")