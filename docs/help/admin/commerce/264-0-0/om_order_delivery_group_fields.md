---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70e66045a607b98d2d980bc5beeec4588314d1c88997c22be7ca641d294ed26d
title: Order Delivery Group Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_delivery_group_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_delivery_group_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb64265b0c35d570671c425faa8b965ca6631f4d359dd737e8047dda5371549f
description: The Order Delivery Group object defines a group of order products belonging to one order to be fulfilled using the same delivery method and delivered to the same recipient. In Order Management, you usually interact with order delivery group summaries instead of order delivery groups.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Delivery Group Fields

The Order Delivery Group object defines a group of order products belonging to one order to be fulfilled using the same delivery method and delivered to the same recipient. In Order Management, you usually interact with order delivery group summaries instead of order delivery groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Delivery Group object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15872e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15872e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The user who created the order delivery group record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The date when the order delivery group record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Deliver To address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The delivery address for the products in the order delivery group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Deliver To Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The name of the recipient for the delivery.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Delivery Instructions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">Special instructions for the delivery of the order products in the order delivery
              group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Delivery Subtotal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">
              <p>he sum of all delivery subtotal amounts on the order products in the order delivery
                group.</p>
              <p style="margin-bottom:0;">On an order product, the delivery subtotal equals the quantity ordered multiplied
                by the unit price, before adjustments and tax.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Delivery Subtotal with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">
              <p>The sum of all delivery subtotal with tax amounts on the order products in the
                delivery group.</p>
              <p style="margin-bottom:0;">On an order product, the delivery subtotal with tax amount equals the
                quantity multiplied by the unit price, plus tax, before adjustments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Delivery Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">
              <p>The sum of all delivery tax amounts on the order products in the order delivery
                group.</p>
              <p style="margin-bottom:0;">On an order product, the delivery tax equals the total tax for the order
                product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The description of the order delivery group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Desired Delivery Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The desired delivery date for the order products in the order delivery group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Email Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The customer’s email address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Gift Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The customer-defined gift message for the order products in the delivery
              group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Is Gift</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">Indicates whether the order products in the order delivery group are gifts.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Last Modified By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The user who last changed the order delivery group record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Last Modified Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The date when the order delivery group record was last changed. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The parent order for the order delivery group. An order can have multiple order
              delivery groups.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Order Delivery Group Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The number of the order delivery group. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Order Delivery Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The order delivery method for the order delivery group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Phone Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The customer’s phone number.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Pretax Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">
              <p>The sum of all Pretax Total fields on the order products in the order delivery
                group.</p>
              <p style="margin-bottom:0;">On an order product, the pretax total equals the quantity ordered multiplied by
                the unit price, before adjustments and tax.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Promised Delivery Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The promised delivery date for the order products in the order delivery group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Related Order Delivery Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The original order delivery group. Used for reference when a change order is
              created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Total Adjustments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The total, not including tax, of all adjustments made to the order products in the
              order delivery group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Total Adjustments with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The total, including tax, of all adjustments made to the order products in the order
              delivery group.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Total Adjustments Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The tax on the total adjustments. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Total Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The sum of all the total tax amounts on the order products in the order delivery
              group. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e66 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15872e69 ">The sum of the order delivery group’s total delivery amount and total tax
              amount.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")