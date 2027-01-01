---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0ecaeac1038d3ad44f69cd40391bfdc6b63ceb4c970aa072fe17b78c49e6e95
title: Track Inventory Consumption in Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_products_consumed.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_products_consumed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d98fbe97a15b6d8460ed5cf70e5757bc51a5c13f23fd4c6755bc04688d51a6d3
description: Create products consumed to track the use or consumption of items from your inventory.
products:
  - Field Service
release: "264"
---
# Track Inventory Consumption in Field Service

Create _products consumed_ to track the use or consumption of items from your inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159259e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159259e75 ">To view products consumed:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159259e75 ">Read on work orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159259e75 ">To create or delete products consumed:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159259e75 ">Edit on work orders AND Read on product items</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159259e75 ">To update products consumed:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159259e75 ">Edit on work orders</td>

          </tr>
        </tbody>
      </table>

When an item leaves your inventory because it was used during a field service appointment, create a product consumed record so your inventory numbers are adjusted accordingly. You can add products consumed to work orders or work order line items. Track product consumption at the line item level if you want to know which products were used for each line item’s tasks.

1. In the Products Consumed related list on a work order or work order line item, click **New**.
2. If applicable, enter a work order line item. The work order is auto-populated.
3. In the Product Item field, select the product item where the part originated. For example, if 10 bolts that were stored in Warehouse B were used to complete the work order, select the product item that represents all bolts stored in Warehouse B.
4. Enter the quantity consumed.
5. To link the consumed product to a price book entry, select a price book entry and enter the unit price.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note To create a product consumed that lists a price book entry, you need “Use” sharing access to price books.
6. Add context in the Description field.
7. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note After a product item is consumed, track it as an asset (an installed or purchased product) and add product details like a serial number.

- **[Guidelines for Consuming Inventory](https://help.salesforce.com/s/articleView?id=service.fs_products_consumed.htm&release=264.0.0&type=5)**  
    When inventory is consumed as part of a work order, logging the consumption kicks off several behind-the-scenes changes. Learn how product consumption fits into your field service operation.
- **[Consume Serialized Inventory](https://help.salesforce.com/s/articleView?id=service.fs_consume_serialized_inventory.htm&release=264.0.0&type=5)**  
    When an item is used during a field service appointment, create a product consumed record to adjust your inventory numbers accordingly. You can add products consumed to work orders or work order line items. You can also track product consumption at the line item level to know which products were used for each line item’s tasks.

#### See Also

- [Product Item and Inventory Fields](https://help.salesforce.com/s/articleView?id=service.fs_parts_fields.htm&release=264.0.0&type=5 "Product items, product item transactions, products required, and products consumed have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")