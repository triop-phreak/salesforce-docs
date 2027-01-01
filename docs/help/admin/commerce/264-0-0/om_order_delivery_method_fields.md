---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2649af0648df01cfefc1f9cdcdce2d91a27862bcdc7f2d074d1f66aebb694d4e
title: Order Delivery Method Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_delivery_method_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_delivery_method_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a70b90949bd8cdaba1b26a7377e4a1879e581771dd4561dc5bbe0da1001ea5c
description: The Order Delivery Method object is used together with the Product object to represent a delivery method. The product record is added to an order to represent a charge for that delivery method.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Delivery Method Fields

The Order Delivery Method object is used together with the Product object to represent a delivery method. The product record is added to an order to represent a charge for that delivery method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Delivery Method object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41228e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41228e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Carrier</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">The carrier that the customer chose for the delivery.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Class of Service</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">The carrier class of service that the customer chose for the delivery. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">The user who created the order delivery method record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">The date when the order delivery method record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">The description of the order delivery method.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Is Active</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">Indicates whether the order delivery method is active. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Last Modified By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">The user who last changed the order delivery method record. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Last Modified Dare</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">The date when the order delivery method record was last changed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">The name of the order delivery method.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">
              <p>The product that represents a delivery charge order product for a delivery using this
                order delivery method.</p>
              <p style="margin-bottom:0;">For example, you can create a product that represents an overnight
                express charge and assign it to an overnight express order delivery method.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e66 ">Reference Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41228e69 ">The reference number for an external order delivery method. </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")