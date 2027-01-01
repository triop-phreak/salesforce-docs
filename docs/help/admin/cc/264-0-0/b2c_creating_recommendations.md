---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f8de7955fedae797b80198f91ccedc7367f88d9fe45ece0e6d5fd5cff6de1e7
title: Create Explicit Product Recommendations in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9353d8b553027360bebbbf1431fe03d6c43c309b6e6138e27a6fc1a61010a424
description: In B2C Commerce, create a pairing from a product or category to one or more target products in Business Manager. Shoppers see the recommended products in the storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Explicit Product Recommendations in B2C Commerce

In B2C Commerce, create a pairing from a product or category to one or more target products in Business Manager. Shoppers see the recommended products in the storefront.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

B2C Commerce stores explicit recommendations in a catalog. Each recommendation is a typed link between the source and the target that you select. The recommendation is its own record. It's related to those catalog objects, but isn't the same as the product, category, or product set.

You add types or change type labels from **Administration** | **Site Development** | **System Object Types**. For large numbers of recommendations in a single job, [import them with the catalog](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_for_recommendations.htm&type=5&language=en_US).

If the type list is empty, see [Missing Types for Explicit Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_special_cases_of_recommendations.htm&type=5&language=en_US).

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Recommendations**.
2. On the **Select Catalog** page, select the catalog.
3. On the **Product Recommendations** tab or the **Category Recommendations** tab, click **New**.
4. On the **Select Recommendation Source** page, enter a product ID in **Source Product ID** or a category ID in **Source Category ID**, or click **...** to browse, and then click **Next >>**.
5. On the **Select Recommendation Type** page, select a **Recommendation Type**, and then click **Next >>**.
    
    **1 (Product Detail Page - Cross Sell)**
    
    **2 (Category Landing Page - Featured Item)**
    
    **3 (Other)**
    
    The type is stored with the pairing. Storefront Next shows recommended products for that product on the product detail page. Other storefronts can use the type to place the pairing elsewhere.
6. On the **Select Recommendation Targets** page, select the products to recommend, and then click **Finish**.

#### See Also

- [Explicit Product Recommendations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_explicit_recommendations.htm&release=264.0.0&type=5 "In B2C Commerce, explicitly select which products appear together and how the storefront identifies the pairing, which stays until you change it. Link a source, such as a product or a category, to one or more targets, and assign a type such as cross-sell or up-sell.")
- [Change Explicit Product Recommendations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_sort_delete_explicit_recommendations.htm&release=264.0.0&type=5 "In B2C Commerce, edit a pairing, change the order of its targets, or delete it in Business Manager. Shoppers see the pairing until you change it.")