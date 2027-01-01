---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0f442acbd3bd3a450fc828ba45ac4ff0088a1546cc2ca65c7ced82d629934eb
title: Call a Pipeline Start Node with a Source Code from a URL for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_url_call_pipeline_start_node_for_source_codes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_url_call_pipeline_start_node_for_source_codes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dbe9aaaaec0005ac5f8031f91812fc11cbff602ea9e2dedf717ef2ffdc638c0
description: To start a process at a B2C Commerce storefront, call a pipeline start node from a URL. If a source code is valid, this URL navigates the customer to one of two destinations. A valid source code must be enabled. This feature applies to B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Call a Pipeline Start Node with a Source Code from a URL for B2C Commerce

To start a process at a B2C Commerce storefront, call a pipeline start node from a URL. If a source code is valid, this URL navigates the customer to one of two destinations. A valid source code must be enabled. This feature applies to B2C Commerce.

1. From SourceCodeRedirect-Start:
    - If the customer arrives at the storefront before the source code expires, the product page opens. The source code selects a price book.
    - If the customer arrives at the storefront after the source code expired, the category page opens.
2. To redirect from the URL, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Online Marketing** | **Source Code Groups**.
3. Click **Find** to view the list of source code groups.
4. Open the selected source code group, and click the **Codes** tab.
5. On the Codes tab, enter SpringSale into the Source-Code Specification field, and click **Add**.
6. On the Redirects tab, select **Active: Product**.
7. Using the browse button, locate and select the product page you want to show.
8. Select **Inactive: Category**.
9. Click the category page you want to show then click **Apply**.
10. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Online Marketing** | **Source Code Groups**.
    1. To find the source code, click **Find**, or enter a source code name.
    2. Click a source code group name.
    3. On the Price Books tab, enter or browse to the price book you want to use. Click **Add**.
11. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Site Preferences** | **Source-Codes**, enter src into the URL Parameter Name control. Click **Apply**.
12. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **SEO** | **Aliases**, enter www.yourstore.com and click **Save**.
13. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Online Marketing** | **Source-Code Groups** | **General**.
    1. Find the source code you want to edit.
    2. To open the code, click the source code's name.
    3. Define its start and end dates.
    4. Click **Apply**.