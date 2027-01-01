---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 255f951cbc27aec575d33b3ed7b4a2d9f55597cb47546a9e47d3d6faf9a6a74a
title: Create Catalog Categories and Subcategories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_catalog_categories_and_subcategories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_catalog_categories_and_subcategories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac9f8cf022ec9faa8d4b6ceb6c441b5fd26d6c9f2e83d5a8a70eb1457fc9984
description: Organize and group products in your catalog by creating catalog categories and catalog subcategories. Assign products to more than one catalog category and subcategory.
products:
  - Revenue Cloud
release: "264"
---
# Create Catalog Categories and Subcategories

Organize and group products in your catalog by creating catalog categories and catalog subcategories. Assign products to more than one catalog category and subcategory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54548e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54548e59 ">To create catalog categories and subcategories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54548e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

Use the Categories tab for a hierarchical view of categories. To create a product category, follow these instructions:

1. From the Product Catalog Management app’s home page, click **Catalogs**.
2. From the catalogs list view page, click the catalog that you want to create a catalog category for.
3. Click **Categories**.
4. Click **Create Category**.
5. In the New Category window, enter these field values:
    1. Enter a name and description for the catalog category.
        
        The Catalog field is auto-populated with the catalog name.
    2. Select a parent category for the catalog category.
        
        If the category you’re creating is the first category in the hierarchy, leave the parent category field blank.
    3. To show the catalog category as a navigational breadcrumb at runtime, select **Show In Menu**.
        
        This functionality isn't available in the Product Discovery user interface, however, the Product Discovery APIs can access this field.
    4. Enter the sort order of the category in the hierarchy.
        
        The sort order determines the order in which the categories are shown to users as part of the purchase flow.
    5. Enter a category code.
6. Save your changes.
    
    You can create more categories from the Categories tab. To update the category order, click **Sort** .
7. To add a subcategory, click ![The actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_down_arrow.png) next to the category and click **Add Subcategory**.
    1. Enter a name, description, code, and sort order for the subcategory.
        
        The Catalog and Parent Category fields populate automatically.
    2. To show the subcategory as a navigational breadcrumb at runtime, select **Show In Menu**.
8. Save your changes.
9. To reorganize the order in which subcategories appear under a category, click ![The action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_action_icon.png) next to a category and click **Update Subcategory Order**.
10. Drag and drop the subcategories into the order you want.
11. Save your changes.

#### See Also

- [Assign Products to Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_products_to_catalog_cat_and_subcategories.htm&release=264.0.0&type=5 "Organize products by assigning them to catalog categories and subcategories. You must create your product records first before assigning products to catalogs or categories.")