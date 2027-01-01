---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e7be3a10cc2445ee19ea287d8235fd68ea14e4dfee293f55ab1d6663934d111
title: Preview Future Prices with Toolkit in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_preview_future_prices_with_toolkit.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_preview_future_prices_with_toolkit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8eedcc3c7dabd42e90a41b0bf2d34dbdbe3e476976793caa178d8db891de1bc
description: Preview future prices for products with pricing assigned in Business Manager, imported price table, or price books.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Preview Future Prices with Toolkit in B2C Commerce

Preview future prices for products with pricing assigned in Business Manager, imported price table, or price books.

1. Define price tables in Business Manager or import price tables or price books.
2. Rebuild the product index.
    
    1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Search** | **Search Indexes**.
    
    1. Select **Product Index**.
    
    1. Click **Rebuild**.
3. To preview the site, In Business manager click **Toolkit**.
4. Click the site Preview Settings Tool icon
5. Enter the future date you want to preview.
6. Click **Preview**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note For Salesforce Reference Architecture (SFRA) implementations, future pricing is only shown in the product details page. The product listing page shows current pricing not future pricing.