---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c8d939890bf53ae01cfaa6786c71de145c6d3d5e89d1269f0a74512d7dc9dd4
title: Order Product Adjustment Line Summary Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_product_adjustment_line_summary_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_product_adjustment_line_summary_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09a82973794e748255319b5e6bc2fc985c48218b10b999b2daaee1da22d13997
description: The Order Product Adjustment Line Item Summary object represents an adjustment to the price of an order product summary, usually a discount.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Product Adjustment Line Summary Fields

The Order Product Adjustment Line Item Summary object represents an adjustment to the price of an order product summary, usually a discount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Product Adjustment Line Summary object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41364e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41364e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Adjustment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">The amount, not including tax, of the adjustment associated with the order product
              adjustment line item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Adjustment Cause</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">Indicates the promotions applied.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Adjustment with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">
              <p>The total amount, including tax, of the adjustment associated with the order product
                adjustment line item summary.</p>
              <p style="margin-bottom:0;">Adjustment with Tax = Adjustment + Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">The description of the order product adjustment line item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">The name of the order product adjustment line item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Order Adjustment Group Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">The order adjustment group summary associated with the order product adjustment line
              item summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Order Product Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">The order product summary associated with the order product adjustment line item
              summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Order Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">The order summary associated with the order product adjustment line item
              summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Original Order Product Adjustment Line Item </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">
              <p>The original order product adjustment summary associated with the order product
                adjustment line item summary.</p>
              <p style="margin-bottom:0;">This field is blank for unmanaged orders.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e66 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41364e69 ">The sum of all the tax lines associated with adjustment.</td>

          </tr>
        </tbody>
      </table>