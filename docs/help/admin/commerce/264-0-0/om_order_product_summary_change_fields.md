---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb28d1c822208607349572203d58608b0d8cd57cf00b6092ccc3ccd6ffc08a40
title: Order Product Summary Change Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_product_summary_change_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_product_summary_change_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fab5ea62a094a20b5e0ac238358d87c2b5495e8a83b663aa77a8fca170a2a74
description: The Order Product Summary Change object represents a change to an order product summary, such as a return or cancellation. It’s associated with an order product summary and an order product.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Product Summary Change Fields

The Order Product Summary Change object represents a change to an order product summary, such as a return or cancellation. It’s associated with an order product summary and an order product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Product Summary Change object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34989e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34989e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e66 ">Change Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e69 ">The associated change order product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e66 ">Change Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e69 ">
              <p>The type of change represented by the order product summary change. </p>
              <p>Possible values
                are:</p>
              <ul>
                <li>Add</li>
                <li>Adjust</li>
                <li>Cancel</li>
                <li>Return</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e66 ">Is Prefulfillment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e69 ">Indicates whether the change occurs before the order product summary is
              fulfilled.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e66 ">Order product Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e69 ">The order product summary associated with the order product summary change.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e66 ">Order Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e69 ">The order summary associated with the order product summary change.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e66 ">Reason</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34989e69 ">The reason for the change.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")