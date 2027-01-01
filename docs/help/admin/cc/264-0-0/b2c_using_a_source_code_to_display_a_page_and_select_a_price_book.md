---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acc7a7f85fc3f5ecd60ec961f231fdf7b6969cffb5ddbb58e8b4aacc05c176b2
title: Use a Source Code to Show a Page and Select a Price Book for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_a_source_code_to_display_a_page_and_select_a_price_book.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_a_source_code_to_display_a_page_and_select_a_price_book.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea0fd3f10f18f4cea404c67ba1168175240b3e37df810ff62f6a7473c4ef5824
description: Specify a source code that selects a price book and shows the Specials page
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use a Source Code to Show a Page and Select a Price Book for B2C Commerce

Specify a source code that selects a price book and shows the Specials page

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Online Marketing** | **Source Code Groups**.
2. On the Manage Source Codes Groups page, click **Find** to view the list of source code groups.
3. Open the selected source code group.
4. On the Codes tab, enter SpringSale into the Source-Code Specification control and click **Add**.
5. On the Redirects tab, select the **Active: Page** option.
6. Enter or browse to the page you want to see and select it.
7. On the Price Book tab, enter or browse to the price book you want to use and click **Add**.
8. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **SitePreferences** | **Source-Codes**.
9. On the Source Code Preferences page, enter src into the URL Parameter Name control and click **Apply**.
10. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Site URLs** | **Aliases**.
11. On the Aliases page, enter www.yourstore.com and click **Save**.
12. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Site URLs** | **Dynamic Mapping**.
    
    See [Dynamic Mapping of Incoming URLs.](https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_mapping_of_incoming_url_for_source_codes.htm&release=264.0.0&type=5 "Dynamically map an incoming URL to navigate to a specific page or pages.")
13. On the Dynamic Mapping page, enter /specials/?src=\* p,,,SourceCodeRedirect-Start,,src,{0} and click **Save**.
    
    The customer sees the specified target page with the specified pricing.