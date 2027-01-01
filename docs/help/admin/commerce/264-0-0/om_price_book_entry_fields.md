---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47e08931b929381811a33a4f31381a669be377f779cc7ce7c4f3d3edba71607e
title: Price Book Entry Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_price_book_entry_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_price_book_entry_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b37d36e36f5d42b89643dadb3d8f71d7b15a3cfdebbdffc4d1ffdb7bf1d4dce
description: The Price Book Entry object represents the price of a product in a price book. Although Salesforce Order Management doesn’t directly use this object, it creates stand-in price book entry records because order products require them. As you create products to represent delivery methods, add stand-in price book entry records to them.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Price Book Entry Fields

The Price Book Entry object represents the price of a product in a price book. Although Salesforce Order Management doesn’t directly use this object, it creates stand-in price book entry records because order products require them. As you create products to represent delivery methods, add stand-in price book entry records to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Price Book Entry object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27236e63">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27236e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e63 ">Active</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e66 ">
              <p>Indicates whether the price book entry is active (true) or not (false).
              </p>
              <p style="margin-bottom:0;">Although you can’t delete price book entry records, you can set this field to
                false. Inactive price book entry records are hidden in many areas in the user
                interface. You can change this value on a price book entry record as often as
                necessary.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e63 ">List Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e66 ">The unit price for the price book entry. You can specify a value only if
              UseStandardPrice is set to false.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e63 ">Price Book</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e66 ">The price book associated with the price book entry. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e63 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e66 ">The product associated with the price book entry.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e63 ">Product Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e66 ">The product code for the price book entry.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e63 ">Use Standard Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27236e66 ">
              <p>Indicates whether the price book entry uses the standard price defined in the
                standard price book record (true) or not (false).</p>
              <p style="margin-bottom:0;">If set to true, the List Price
                field is read only, and the value is the same as the list price value in the
                corresponding price book entry in the standard price book.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")