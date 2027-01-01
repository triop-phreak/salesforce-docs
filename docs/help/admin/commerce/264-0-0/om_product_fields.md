---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 665034ce1c7a3ce2d8665e12b066c71567125395baf0515d384c2b32d19f797c
title: Product Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_product_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_product_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94b914a9401e69dd66f6299908d0781028d4affc8aabdea4cf87a923bd8a5a2c
description: The Product object represents a product that a merchant sells or has sold. A product is also used to represent delivery charges for one or more order delivery methods.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Product Fields

The Product object represents a product that a merchant sells or has sold. A product is also used to represent delivery charges for one or more order delivery methods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Product object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16553e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16553e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">Active</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">
              <p>Indicates whether the product record is active (true) or not (false).</p>
              <p style="margin-bottom:0;">Inactive
                product records are hidden in many areas in the user interface. You can change the Active
                value on a product as often as necessary.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">Display URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">The URL for a specific version of a record in the linked external data source.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">External Data Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">The external data source for linked records.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">External ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">The unique identifier of a record in the linked external data source.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">Product Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">The product code for the product. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">Product Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">The description of the product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">Product Family</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">The name of the product family associated with the product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">Product Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">The name of the product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">Product SKU</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">The SKU for the product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e66 ">Quantity Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16553e69 ">The unit of measure for the product. For example, kilograms, pounds, or cases.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")