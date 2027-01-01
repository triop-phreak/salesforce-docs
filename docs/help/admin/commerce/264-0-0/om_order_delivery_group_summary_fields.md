---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b784a9c245f195f6af852e2331e4e164c6570ae82b131fbc6e455d48e069fa0
title: Order Delivery Group Summary Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_delivery_group_summary_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_delivery_group_summary_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c2b22f21c141029e3fcba263d7a33ca51b4264f95f802e64d960c187200dbad
description: The Order Delivery Group Summary object defines a group of order product summaries belonging to one order summary to be fulfilled using the same delivery method and delivered to the same recipient. An order delivery group summary is used to create one or more fulfillment orders.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Delivery Group Summary Fields

The Order Delivery Group Summary object defines a group of order product summaries belonging to one order summary to be fulfilled using the same delivery method and delivered to the same recipient. An order delivery group summary is used to create one or more fulfillment orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Delivery Group Summary object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16947e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16947e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">
              <p>The total of the price adjustments, not including tax, applied to delivery charges
                associated with the order delivery group summary.</p>
              <p style="margin-bottom:0;">This amount includes only order item
                summaries of type code Charge.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The tax on the total of the price adjustments applied to delivery charges associated
              with the order delivery group summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">
              <p>The total of the price adjustments, including tax, applied to the delivery charges
                associated with the order delivery group summary.</p>
              <p style="margin-bottom:0;">Adjustment with Tax = Adjustments +
                Adjustments Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Delivery Instructions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">Special instructions for the delivery.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The description of the order delivery group summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Desired Delivery Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The desired date for the delivery.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Email Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The email address of the recipient.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Gift Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The gift message to include with the delivery.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Is Gift</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">Indicates whether the order delivery group summary represents a gift.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The name of the recipient.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Order Delivery Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The order delivery method specified for the order delivery group summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Order Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The order summary associated with the order delivery group summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Original Order Delivery Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The original order delivery group associated with the order delivery group
              summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Phone Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The phone number of the recipient.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Pretax Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The total, including adjustments but not tax, of the delivery charges associated with
              the order delivery group summary. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Promised Delivery Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The promised date for delivery.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Shipping Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The address of the recipient.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The amount, not including adjustments or tax, of the delivery charges associated with
              the order delivery group summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Subtotal Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The tax on the subtotal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">
              <p>The amount, including tax, of the delivery charges associated with the order delivery
                group summary.</p>
              <p style="margin-bottom:0;">Subtotal with Tax = Subtotal + Subtotal Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">The tax on the total amount.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e66 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e69 ">
              <p>The total, including adjustments and tax, of the delivery charges associated with the
                order delivery group summary. </p>
              <p>Total with Tax = Pretax Total + Tax</p>
              <p style="margin-bottom:0;">This amount
                includes only order item summaries of type code Charge.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")