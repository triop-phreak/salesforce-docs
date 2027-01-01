---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b21dd4968b837c8e7369937aa56a5f027c945326f24fb5dbd321542e85485aea
title: Active URL Mapping with Source Codes for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_active_mapping_to_display_a_product_for_source_codes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_active_mapping_to_display_a_product_for_source_codes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 995215e4a84c8002be0cbe65818fb7a084e8134907d8910e613003bb9deceea6
description: Support a friendly URL that a customer can enter.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Active URL Mapping with Source Codes for B2C Commerce

Support a friendly URL that a customer can enter.

This URL takes the customer to a specific product page, for example, a target page that shows the results of the search for product ID `S1916071`.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Online Marketing** | **Source Code Groups**.
    1. On the Source Codes Groups page, click **Find** to view the list of Source Code Groups.
    2. Open the selected source code group.
    3. On the Source Code Group page General tab, click the Codes tab.
    4. Enter SpringSale into the Source-Code Specification field and click **Add**.
    5. On the Redirects tab, using the browse button, locate and select the product page you want to show and click **Apply**
2. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Site Preferences** | **Source-Codes**..
    1. On the Source Code Preferences page, enter src into the URL Parameter Name control.
    2. Click **Apply**.
3. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Site URLs** | **Aliases**.
    1. On the Aliases page, enter www.yourstore.com.
    2. Click **Save**.
4. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Site URLs** | **Dynamic Mapping**.
    
    1. On the Dynamic Mapping page, enter the following text.
        
        ```
        /specials/?src=* p,,,SourceCodeRedirect-Start,,src,{0}
        ```
    2. Click **Save**.
    
    The customer sees the specified target page.