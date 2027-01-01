---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d6761c1352ef3c76d8fdf0741ed85e5659ea63e9dc2ca8d0d22d2f1bd95f6aa
title: Create Product Items to Represent Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_parts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_parts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7c00908173dd07e1bf91b70c4049b472db4d51b8bffd82d6d97e1f6467dce1d
description: After you customize your field service inventory settings, track where your inventory is stored by creating product items.
products:
  - Field Service
release: "264"
---
# Create Product Items to Represent Inventory

After you customize your field service inventory settings, track where your inventory is stored by creating product items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51967e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51967e72 ">To create product items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51967e72 ">Create on product items</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51967e72 ">To view product item transactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51967e72 ">Read on product items</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51967e72 ">To create, update, or delete product item transactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51967e72 ">Edit on product items</td>

          </tr>
        </tbody>
      </table>

Product items represent your inventory. Each product item is linked to a storage location, such as a van or warehouse, and to a specific product, indicating the item being stored. Create product items so you can track inventory usage and restock when necessary.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Before you get started, choose whether to assign serial numbers to product items for identification purposes.

- If you assign a serial number, each product item represents a single item in your inventory: for example, create one product item representing a motor with serial number 012345 stored at Warehouse A. Before serializing product items, review the Inventory Management limitations in [Field Service Limits and Limitations](https://help.salesforce.com/s/articleView?id=service.fs_limits.htm&release=264.0.0&type=5 "Learn about the limits and limitations of Field Service and Operations.").
- If you choose not to assign serial numbers, you can specify a quantity on each product item. Product item quantities auto-update to reflect transfers between locations. Create one product item for every location that has the product in stock. For example, create:
    - One product item representing 100 batteries stored at Warehouse A
    - One product item representing 15 batteries stored in Service Van 1

1. From the Product Items tab, click **New**.
2. Use the lookup field to select a product.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note To add products to your org, see [Guidelines for Creating Products](https://help.salesforce.com/s/articleView?id=sales.products_guidelines_for_creating.htm&type=5&language=en_US).
3. Use the lookup field to select the location where the product item is stored. Only locations that have the **Inventory Location** option selected can be associated with product items.
4. Enter the Quantity on Hand, which is the amount at this location. If you intend to add a serial number, this value will likely be 1.
5. If needed, add a unit of measure; for example, grams, packs, or units. These values are inherited from the Quantity Unit of Measure field on products.
6. If the Quantity on Hand is 1, enter a serial number.
7. Click **Save**.

The product item now appears in the Product Items related list on the associated location and product records. In addition, the Product Item Transactions related list on the product item now contains a “Replenished” transaction that tells you when the product item was created.

If you update a product item, a new product item transaction is created with a type of “Adjusted” and a quantity that is the difference between the old and new Quantity On Hand. Deleting a product item deletes all related product item transactions.

#### See Also

- [Product Item and Inventory Fields](https://help.salesforce.com/s/articleView?id=service.fs_parts_fields.htm&release=264.0.0&type=5 "Product items, product item transactions, products required, and products consumed have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")
- [Manage Your Field Service Inventory](https://help.salesforce.com/s/articleView?id=service.fs_manage_inventory.htm&release=264.0.0&type=5 "Stay on top of the movement of inventory in your field service operation. Learn how to request and transfer products, track consumption, and process customer returns.")