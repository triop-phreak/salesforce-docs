---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 749bf3be1723c1a9516c20ae2ab7d98adc069019afaf3c1b5a205efe6116477c
title: Add a Second URL with Source Codes for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_adding_a_second_incoming_url_for_source_codes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_adding_a_second_incoming_url_for_source_codes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe3779bdd229040add389acd102a7ccef9b0b1edb4ab5444a39ec442d6734e17
description: Map two sets of incoming URLs to the same target for B2C storefronts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add a Second URL with Source Codes for B2C Commerce

Map two sets of incoming URLs to the same target for B2C storefronts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note B2C Commerce allows only one source code group to be active at a time.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Online Marketing** | **Source Code Groups**..
    1. Click **Find** to view the list of source code groups.
    2. Open the selected source code group.
    3. On the Codes tab, enter SpringSale into the Source Code Specification field and click **Add**.
    4. On the Redirects tab, select the **Active: Category** option.
    5. Enter JA as the category code and click **Apply**.
2. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Site Preferences** | **Source Codes**.
    1. On the Source Codes Preferences page, enter src into the URL Parameter Name control.
    2. Click **Apply**.
3. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Site URLs** | **Aliases**.
    1. On the Aliases page, enter www.yourstore.com.
    2. Click **Save**.
4. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Site URLs** | **Dynamic Mapping**.
5. On the Dynamic Mapping page, enter these two mapping code lines:
    - `/` `specials` `/?src=* p,,,SourceCodeRedirect-Start,,src,{0}`
    - `/` `seasonal` `/?src=* p,,,SourceCodeRedirect-Start,,src,{0}`
6. Click **Save**.
    
    A customer can navigate via either:
    
    ```
    www.yourstore.com/specials/?src=SpringSale
    www.yourstore.com/seasonal/?src=SpringSale
    ```
    
    The result is the same regardless of the incoming URL. The category page corresponding to code `JA` appears.