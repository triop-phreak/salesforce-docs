---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cc5e282d7adb444d003c994d84716bae8fdd634fb545a34a8080d3fdb76135c
title: Order Product Tax Line Item Summary Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_product_tax_line_item_summary_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_product_tax_line_item_summary_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a105e36896850342300b05fb49ad549bc3bdb62c3bf413f069c25a250ebfa3f4
description: The Order Product Tax Line Item Summary object represents the current state of tax on an order product summary or an order product adjustment line item summary. Multiple order product tax summaries can apply to one order product summary or order product adjustment summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Product Tax Line Item Summary Fields

The Order Product Tax Line Item Summary object represents the current state of tax on an order product summary or an order product adjustment line item summary. Multiple order product tax summaries can apply to one order product summary or order product adjustment summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Product Tax Line Item Summary object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26140e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26140e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">The amount of tax represented by the order product tax line item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">The description of the order product tax line item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">The name of the order product tax line item summary. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Order Product Adjustment Line Item Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">
              <p>The order product adjustment line item summary to which the order product tax line
                item summary applies.</p>
              <p style="margin-bottom:0;">If the field is blank, the order product tax line item summary
                applies to an order product summary.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Order Product Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">
              <p>The ID of the order product summary to which the order product tax line item summary applies.</p>
              <ul>
                <li>For tax on an order product summary, this value is the ID of the order product
                  summary</li>
                <li>For tax on an adjustment, this value is the ID of the order product summary to which
                  the adjustment applies.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Order Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">The order summary associated with the order product summary or the order product
              adjustment line item summary for the order product tax line item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Original Order Product Tax Line Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">
              <p>The original order product tax line item associated with the order product tax line item
                summary.</p>
              <p style="margin-bottom:0;">For unmanaged order summaries, this field is blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">The tax rate used to calculate the amount for the order product tax line item
              summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Tax Effective Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">The date on which the amount for the order product tax line item summary was
              calculated.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26140e69 ">Indicates whether the amount for the order product tax line item summary is actual or
              estimated.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")