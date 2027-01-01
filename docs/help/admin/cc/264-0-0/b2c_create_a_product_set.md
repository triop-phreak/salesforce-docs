---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c18e1852bb992bd020694056ec37799e7fdb1f1b399d178a7d39a0142d01d8c
title: Create a Product Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_product_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_product_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f12947a54c007cace713b407113566f351511328579abcc0fec361f4a130d306
description: Configure a group of products to appear on a B2C Commerce storefront as a product set.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Product Set

Configure a group of products to appear on a B2C Commerce storefront as a product set.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Product Sets** | **Product set**.
2. On the Product Sets Search page, search for one or more products sets by:
    
    - Entering a product name or ID and clicking **Find**.
    - Clicking **Find** with no name or ID entry to see a list of all product sets.
    - Clicking the **Advanced** or **By ID** buttons.
3. To create a new product set, click **New**.
    
    If you see unavailable fields, you have read-only permission. See your administrator if you need write access.
4. On the New Product Set page, on the General tab, specify the following:
    
    - ID
    - Catalog
    - Tax Class
    - Online/offiline, from and to dates
    - Searchable
    - Name and description (use the HTML editor)
    - Product details (use the HTML editor)
5. Click **Apply**. The other tabs are now active.
6. Click the **Categories** tab. Use this tab to:
    
    - Define categories for a product set.
    - Set a `Classification` category to define the attributes of the product set. Select only one.
    - Set a `Primary` category to define the attributes that appear when the product is accessed from outside a category. For example, based on a direct search or a product number or ID. Select only one.
7. On the Product Sets page, click the Categories tab, click the **Products** tab, and select the products to be included in the product set.
    
    When using product sets in searches, it's important to understand how the `searchable` flag relates to the _online_ flag.
    
    - A product set appears in search results only if its searchable flag is `true` and it's `online.` A product set is online if it's also online and at least one product within the set is also online. The online/offline setting takes precedence over the searchable setting.
    - If there’s a match to itself or any online product within the set, an online and searchable product set appears in search results. The search results return the product set regardless of the included products searchable flag settings.
    - If its searchable flag is set to `false,` a product set isn't searchable`.`
8. On the Product Sets page, click the Products tab, click the **Recommendations** tab, and specify the products that appear as recommendations with this product set.
9. On the Recommendations tab, to create recommendations:
    1. To select a catalog click **New**.
    2. Click **Next >>** to specify the recommendation type.
    3. Click **Next >>** and select one or more products, using search if necessary.
    4. Click **Finish**.
    5. Click **Edit** for each recommendation (on the Recommendation tab) to define each recommendation.
    6. Sort the recommended products so they appear in the order you want.
10. Click the **Active Data** tab and view the active data for the current product.