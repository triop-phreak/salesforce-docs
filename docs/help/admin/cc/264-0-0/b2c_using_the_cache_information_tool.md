---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffdafaabd2ad68628475b48b45597a92f40b486a8dc529b7ed0bee491c878b30
title: Get Cache Status Using the Cache Information Tool in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_the_cache_information_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_cache_information_tool.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95c71c020a91235d0fc2b27295f37fcfaeb770cdb0e0c63abc20dd7cc9869aed
description: In B2C Commerce, caching is off while you use the toolkit, but the icons show what a shopper would see. Use them to judge how expensive each part of the page is to build. The tool covers the page and remote includes. It doesn't cover static files or third-party content. Local includes can't be cached, so they don't appear.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Get Cache Status Using the Cache Information Tool in B2C Commerce

In B2C Commerce, caching is off while you use the toolkit, but the icons show what a shopper would see. Use them to judge how expensive each part of the page is to build. The tool covers the page and remote includes. It doesn't cover static files or third-party content. Local includes can't be cached, so they don't appear.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Select the site to view in the Site drop-down menu and then click **Toolkit** in the Business Manager navigation bar.
    
    A new tab opens showing the storefront, with the Storefront Toolkit icons in the upper right corner.
2. Click the Cache Information Tool icon. ![Cache Information Tool icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_cache_icon.jpg)
3. Navigate to the page that you want to inspect.
    
    In the Storefront Toolkit, no components are cached, but a green cache icon appears on components that the actual storefront caches. The Cached Until time indicates how long the component is cached. A red cache icon is displayed on components that aren’t cached in the storefront. If you have disabled caching in Business Manager by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then selecting **Administration** | **Sites** | **Manage Sites**, the information shown reflects status as if caching were enabled.
4. For details about the cache status, click a red or green icon.
    
    The Processing Time shows the cost of a page component in terms of application server processing time.

#### See Also

- [Examine Server Calls Using the Request Log in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_request_log.htm&release=264.0.0&type=5 "The Request Log shows the latest server call, plus any calls made while the log is open, including AJAX and script calls. It shows server errors and your custom log messages as they happen. To debug a script, add custom log messages and turn on custom logging in Business Manager.")