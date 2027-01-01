---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11b2da7aeb0cc1a641be827c777a83057221bd9054db244565ed9ecc0c966137
title: Configure Category Position
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_category_position.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_category_position.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 043322acb6a1536999a90cec89358fe452dd6651ad3b44a76c03b6392d840a82
description: Use the category position attribute as a sorting rule in B2C Commerce to place specific products in a particular order for a specific category. This is typically used to place items at the beginning of the product results for a category page to promote them.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Category Position

Use the category position attribute as a sorting rule in B2C Commerce to place specific products in a particular order for a specific category. This is typically used to place items at the beginning of the product results for a category page to promote them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Category Position shouldn’t be the only sorting attribute in a Keyword Sorting Rule because it’s missing category context and are skipped in searches. If no other sorting attribute is defined, sorting falls back to Text Relevance.

In addition to selecting the Category Position standard attribute for your sorting rule, you must also configure the category position for the products.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Products and Catalogs** | **Catalogs** | **catalog** | **category** .
2. On the Catalog Assignment page in the Categories section, continue selecting categories until you find the category that contains the products you want to place.
3. Select the products to place and click **Sort**.
4. Enter the desired position in the position field, or use the up and down arrows to control the position of the product, and click **Apply**.
    
    Categories are similarly sortable.