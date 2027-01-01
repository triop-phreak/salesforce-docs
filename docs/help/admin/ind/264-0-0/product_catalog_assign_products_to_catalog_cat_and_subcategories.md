---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 529e7e37d7625eb7a1fed341de1cf172fa2c296e9e063a64abf14e25e0a9bede
title: Assign Products to Catalog Categories in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_assign_products_to_catalog_cat_and_subcategories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_products_to_catalog_cat_and_subcategories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a0cb3e12d797b11881b8c4bac48d24b5d6cbc0bb1ae97493d18a2a317879141
description: Organize products by assigning them to catalog categories and subcategories. You must create your product records first before assigning products to catalogs or categories.
products:
  - Revenue Cloud
release: "264"
---
# Assign Products to Catalog Categories in Revenue Cloud

Organize products by assigning them to catalog categories and subcategories. You must create your product records first before assigning products to catalogs or categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131054e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131054e64 ">To assign products to categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131054e64 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you haven't created any products yet, see [Create Products and Product Bundles in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_products.htm&release=264.0.0&type=5 "Products are all the items and services that you sell to customers. There are two types of products: simple products and bundled products. Simple products are single-element products with no dependencies on any other products. Bundled products are a group of products that are sold together as one unit.").

To assign products to catalogs and product categories, follow these instructions:

1. From the Product Catalog Management app’s home page, click **Catalogs**.
2. From the catalogs list view, click the catalog with the catalog category or subcategory to which you want to assign one or more products.
3. From the Catalog page, click **Categories**.
4. From the Categories section, click the catalog category or the catalog subcategory.
5. From the Category page, click **Related**.
6. In the Products section, click **Assign Products**.
    
    ![The Related Tab on the Categories page with Assign Products highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_assign_products_to_categories.png)
7. Select one or more products.
8. Click **Next**.
9. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you receive error code -265738217 when assigning products, verify that the Category Page Layout is added to the user's profile. For details, see [Error Assigning Products to Catalog Categories](https://help.salesforce.com/s/articleView?id=005123914&type=1&language=en_US).

#### See Also

- [Create a Catalog](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_catalog.htm&release=264.0.0&type=5 "Define your product offerings in Product Catalog Management with product catalogs. Catalogs enable efficient organization and management of all the products your business sells. You must create at least one product catalog.")
- [Create Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_catalog_categories_and_subcategories.htm&release=264.0.0&type=5 "Organize and group products in your catalog by creating catalog categories and catalog subcategories. Assign products to more than one catalog category and subcategory.")
- [Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_products.htm&release=264.0.0&type=5 "Products are all the items and services that you sell to customers. There are two types of products: simple products and bundled products. Simple products are single-element products with no dependencies on any other products. Bundled products are a group of products that are sold together as one unit.")