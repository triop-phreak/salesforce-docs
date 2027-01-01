---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efb29b2536335905b331ac3f8df1d0e61d9752ced5dcbb77363d5c8f021088f5
title: Assign Multiple Products to Multiple Catalogs and Multiple Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assign_multiple_products_to_multi_catg_catlg.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assign_multiple_products_to_multi_catg_catlg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 373aaa3a71f85d6ebecf9ceaa2000991a8c584acc1d2ae5c57f5ae34aed258a2
description: Assign products to categories in multiple B2C Commerce catalogs, in a single step.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign Multiple Products to Multiple Catalogs and Multiple Categories

Assign products to categories in multiple B2C Commerce catalogs, in a single step.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchandiser Tools** | **site** | **Products and Catalogs** | **Products**.
2. Search for and select the products you want to assign.
    
    Assigning a base product or variation group to a category assigns all variation products to that category. You can also assign a single variation product to a category without assigning the base product.
3. Click **Assign**.
4. In the dropdown list, select the catalog you want to add the products to.
5. In the category tree, select the categories you want to assign the products to.
    
    Review the listed catalog and category product assignments before confirming your changes.
6. When you’re finished assigning products, click **Next**.
7. Review and confirm your catalog, and category selections.
    
    Click **Previous** to make changes.
    
    Click **Cancel** to stop the process.
8. For each catalog, assign a primary category to the newly assigned products. Assigning a primary category replaces any previously set primary category for the products. To leave the primary category as is, select **None**.
9. Assign a classification category to the assigned products.
    
    Only one classification category can be assigned. To leave the classification category as is, select **None**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note B2C Commerce assigns the first classification or category in the dropdown to products without a previously assigned classification category or primary category.
10. Click **Finish: Go to Batch Process** or **Finish: Go to Products**. Both selections start the batch process, and finalize the new assignments.