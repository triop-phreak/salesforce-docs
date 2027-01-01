---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74423f19de98d5b710acba2d49789a8fff02785af888f92c35b7421c404fb5e4
title: Assign Products to a Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assign_products_to_a_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assign_products_to_a_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 691b1f1e759faf562cf320708f724877323db0073b9984a5725876564e9b132c
description: Assign products to categories in B2C Commerce from the product editor and from a category page.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign Products to a Category

Assign products to categories in B2C Commerce from the product editor and from a category page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Unassign a product from a category in the same way.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Products**.
2. Select a **product**.
    
    Assigning a base product or variation group to a category assigns all variation products to that category. You can also assign just one variation product to a category without assigning the base product.
3. Lock the product.
4. Click the **Categories** tab.
5. On the Product page Categories tab, the categories that are listed are already assigned.
6. To assign or deselect categories, click **Edit Categories** and then select or deselect categories from the category tree.
7. If there are no categories (or appropriate categories) listed, click **Edit Categories** to assign a category. (Make multiple category assignments from one page this way.) Using this interface you can:
    
    - Search for a category
    - Expand and contract the category tree
    - Select one or more categories
    - Click **Apply** when you are finished.
8. On the product details page, Categories tab, specify which category is used for the product attribute set, and which is used on the storefront.
    
     
    | Option | Description |
    | --- | --- |
    | Classification | This category defines the attribute set of the product. |
    | Primary | This category is the default category used to define the attributes that appear when the product is accessed from outside a category. For example, based on a direct search or a product number or ID. |
9. Click a radio button in the Primary column and click **Apply**.
10. You can also assign products to a category in the Catalogs module (select **site** | **Products and Catalogs** | **Catalogs** | **catalog**).
    
    If you are using the drag user interface, you can't assign `classification` versus `primary` categories. Instead, you make the selection in the Products module.
    
    1. In the Products section, click **Assign**. A list of all the products in the current catalog appears:
    2. On the Select products page, select products you want to assign to the category.
    3. Use the checkboxes to select specific products.
    4. Click **Select**.
    5. To select all products on a page and click **Select**, then click the **Select All** link**.**
        
        You click **Select** before navigating to a new page of products. To select larger groups of products, click 100 or 1000 to change the number of products shown per page.

Watch this video to see how to add products to a category.

If you can’t watch the video in full screen, open this link in a new tab: [Assign Products to Categories in B2C Commerce](https://salesforce.vidyard.com/watch/1ZEcPZ5TPA7JRaUJzWDgdU).