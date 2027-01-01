---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd0986e745e85048e213caefbef762f3259b18a12ded914ff06112ea563fec94
title: Add Product Variations in Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_product_variation_use_in_transaction_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_product_variation_use_in_transaction_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcbfb0321dd263dd62dc5dbca328d9caf022bd334c55761f85a8cc43f80347c8
description: Sales reps can search for and add specific product variations to a quote or order by using Browse Catalog or Quick Add. After adding a variation, such as color or size, the side panel includes its attributes. Sales reps can switch to a different variation by using the change action.
products:
  - Revenue Cloud
release: "264"
---
# Add Product Variations in Quotes and Orders

Sales reps can search for and add specific product variations to a quote or order by using Browse Catalog or Quick Add. After adding a variation, such as color or size, the side panel includes its attributes. Sales reps can switch to a different variation by using the change action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d62178e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62178e71 ">Sales reps use of product variations in quotes and orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62178e71 ">Product Catalog Management Viewer</td>

          </tr>
        </tbody>
      </table>

Reference these Product Catalog Management resources to turn on the product variation feature and set up product variation records.

- [Turn On Product Variants](https://help.salesforce.com/s/articleView?id=ind.product_catalog_turn_on_product_variants.htm&release=264.0.0&type=5 "Enable product variation to create and manage variant products in Product Catalog Management and make them available for product discovery.")
- [Create a Variation Attribute Set in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_attribute_set_in_product_catalog_management.htm&release=264.0.0&type=5 "Group product attributes, such as size or color, into an attribute set to apply them to products efficiently. Because a product can have multiple attributes, applying a set to one or more products rather than assigning individual attributes provides consistency across products.")
- [Create a Variation Parent](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_parent.htm&release=264.0.0&type=5 "Group related product variants and simplify your catalog management. The parent variant stores shared attributes across a product’s different variants to eliminate redundant data entry for admins. Sales reps go to this parent variant in product discovery before selecting the exact specifications a customer needs.")
- [Create a Variation Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_product.htm&release=264.0.0&type=5 "Define specific, sellable configurations of a parent product. Each variation product represents a unique set of attribute values and has its own product code.")

Optionally, you can set up the Quick Add and Browse catalog search that requires that each product variation has a defined product selling model, price book entry, and category.

After your Salesforce admin completes catalog setup, sales reps can add, view, and modify product variations in their quotes and orders.

- **[Considerations for Adding Product Variations](https://help.salesforce.com/s/articleView?id=ind.qocal_product_variation_important_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind for product variations when managing and selling assets.

## Add a Product Variation by Using Browse Catalog

1. Create or open a quote or order.
2. Click **Browse Catalog** and select a price book.
3. Select a variation parent product.
4. Click **View Options** to open the Product Detail Page.
5. Select an attribute set. For example, Color: Green, Size: 10.
6. Enter the quantity and click **Save and Exit** to create a line item on the quote or order with the selected variation.

## To Quick Add a Product Variation

1. To add a product variation in the Sales Transaction Line Editor, use the Quick Add search bar to search for a product by name.
    
    Variation products show in the results. Variation parents are filtered out and don’t appear.
2. Select the variation to add.
    
    Confirm that the line item attributes are added by clicking the product, and review the attributes listed in the side panel’s Attributes tab. This information is read-only.

## Change a Variation Product

1. To change a variation product on an existing quote or order, click the row-level action dropdown on the Sales Transaction Line Editor and select **Change**.
2. Select the new attribute set and save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The change action deletes the original line item and creates a new line item. New variation line items don’t have any discounts, promotions, or adjustments from the original line item carried over. Have sales reps reapply any discounts or promotions after a change action.