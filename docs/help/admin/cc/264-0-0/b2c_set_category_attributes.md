---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32a5ccd70b5fb995b53cb9a9a205904760edac73ffd651909eed6234fd810862
title: Manage Category Attributes for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_category_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_category_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d2374847510a49d7dcb34cb022563ffb673c4056f991011fe83f7617d77adaa
description: Set category attributes so they’re appropriate for the products associated with the category. For example, products whose primary category assignment is Women's Dresses need a clothing size chart, so you create a size chart attribute for the Women's Dresses category. You can add, update, or delete attributes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Category Attributes for B2C Commerce

Set category attributes so they’re appropriate for the products associated with the category. For example, products whose primary category assignment is Women's Dresses need a clothing size chart, so you create a size chart attribute for the Women's Dresses category. You can add, update, or delete attributes.

1. Click App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs**.
2. Select the catalog that you want to edit.
3. Select the checkbox for each category that you want to update.
4. Click **Edit Selected**.
    
    To update every category in the list, click **Edit All** instead.
5. In the Select Action page, select **Update/Delete Category Attributes**, and click **Next**.
6. Click **Select Attributes**.
7. Select the attributes to update, and click **Select**.
8. Enter or select a value for each attribute.
    
    To delete an attribute's value, leave the field blank or select None.
9. Click **Finish**.
    
    To change or add to the listed category attributes, modify the Attribute Definitions for the category system object. See [Define Category Attributes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_category_attributes.htm&release=264.0.0&type=5 "Create custom category attributes to show extra information on your storefront, such as a size chart.").

#### See Also

- [Categories for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_categories.htm&release=264.0.0&type=5 "Create and organize categories and subcategories to group products in your catalog and on your storefront. Design your categories so that customers can find products quickly and you can manage products in Business Manager. For example, an outdoors outfitter site uses Boots, Climbing Gear, and Outerwear categories to organize products on their storefront.")