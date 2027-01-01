---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc0550e2f59113c0c24e94de0300780482d8e9d8c6fd0c424ba391beb7d8fccb
title: Preview Products in the Storefront
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_previewing_products_in_the_storefront.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_products_in_the_storefront.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d825d310b9bba0159df0faf5dd4570c1393d872e4740fff04da2c82869ee534
description: Preview products and content before it appears in the B2C Commerce storefront to make sure it appears as you want.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Preview Products in the Storefront

Preview products and content before it appears in the B2C Commerce storefront to make sure it appears as you want.

During a storefront session, view products and content governed by date/time rules via temporary overrides of the site date/time (if they exist).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The storefront toolkit can’t be used to preview search result PLPs, as the content fetched is prebuilt and cached.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Products** | **product**.
    1. Click the product ID link or product name link.
    2. To lock the product before editing, on the Product Page General tab, click **Lock**.
    3. Click the Preview ![Preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_preview_icon_1.gif) icon.
        
        The product (or other element) appears in the storefront.
2. In the storefront, click the **Storefront Toolkit** down arrow, and select **Site Preview.**
    
    The Storefront Toolkit must be enabled.
    
    1. Use the Site Preview Controls Window to change the date/time.
    2. To change or remove the active source code, edit the value in this field. This field stipulates the active source code for the storefront session.
        
        - You can't preview the site with a disabled source code in effect.
        - You can preview the site with an inactive source code in effect. Set the site preview date/time to one that fits the active period of the source code.
    3. Select the Customer Group to which the promotion is assigned, so that you can see how the storefront behaves for that customer group.