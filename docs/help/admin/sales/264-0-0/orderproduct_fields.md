---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db6d740fe0a36676a0fc1f88e864890551bc977d4a2bd9bbf57e091290ae0b2e
title: Order Product Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/orderproduct_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.orderproduct_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7406d6242f7b409592eec083c84a3ead1a5862bc9237bf3b84c237dcdea7ee6
description: Your page layout and field-level security settings determine which fields are visible and editable.
products:
  - Sales Cloud
release: "264"
---
# Order Product Fields

Your page layout and field-level security settings determine which fields are visible and editable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Orders are available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reduction orders available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Order products and reduction order products have the following fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50.505050505050505%">
          <col style="width:49.494949494949495%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21049e97">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21049e100">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Available Quantity</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">
              <p>Number of units available to be reduced. When a reduction order is activated, an order
                product’s available quantity is updated to reflect the quantity of relevant reduction
                order products.</p>
              <p style="margin-bottom:0;">Value must be greater than or equal to 0. (Read-only.)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Created By </samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">User who created the order product record. (Read-only.)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">End Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">End date for the order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Last Modified By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">User who most recently changed the order record.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Line Description</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Description for this order product record.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">List Price</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Default price set by the price book on the parent order. (Read-only.)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Order</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Parent order for this order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Order Product Number</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Automatically generated number that identifies the order product record.
              (Read-only.)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Original Order Product</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Number that identifies the order product being reduced. Required if the order product
              is reducing another order product. (Read-only.)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Product</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Name of the product used in this order product record. (Read-only.)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Product Code</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Internal code or product number used to identify the product. (Read-only.)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Quantity</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Quantity of units of the product.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Quote Line Item</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Quote line item that’s associated with the order product. The quote line
              item’s quote must match the quote that’s associated with the order
              product’s parent order.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Start Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Start date for the order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Total Price</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Quantity of the order product multiplied by the unit price.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e97 ">
              <samp class="parmname">Unit Price</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21049e100 ">Unit price for the order product.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Products](https://help.salesforce.com/s/articleView?id=sales.orderproduct_overview.htm&release=264.0.0&type=5 "An order product is a product or service that’s provided to a customer according to an associated order.")
- [Order Fields](https://help.salesforce.com/s/articleView?id=sales.order_fields.htm&release=264.0.0&type=5 "Your page layout and field-level security settings determine which fields are visible and editable.")