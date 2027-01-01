---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e21862ecce662d3f870cb6d4ae7f963fb465e28862074d550f54211dfb391c2
title: Examine Server Calls Using the Request Log in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_the_request_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_request_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb172c624380f9715ee0ae68c604d933dab335a10865cb9480636612c8b975f0
description: The Request Log shows the latest server call, plus any calls made while the log is open, including AJAX and script calls. It shows server errors and your custom log messages as they happen. To debug a script, add custom log messages and turn on custom logging in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Examine Server Calls Using the Request Log in B2C Commerce

The Request Log shows the latest server call, plus any calls made while the log is open, including AJAX and script calls. It shows server errors and your custom log messages as they happen. To debug a script, add custom log messages and turn on custom logging in Business Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To use the request log, you must access the storefront and Business Manager using the same host name. If using separate hostnames, access your logs with [Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_log_center.htm&type=5&language=en_US).

1. Select the site to view and click **Toolkit.**
    
    A new tab opens showing the storefront, with the Storefront Toolkit icons in the upper right corner.
2. Click the Request Log icon. ![Request Log icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_request_log_icon.jpg) 
    
    The Request Log opens.
3. Find the storefront element that runs the script or issues the request that you want to debug.
    
    All requests appear in the Request Log.

#### See Also

- [Get Cache Status Using the Cache Information Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_cache_information_tool.htm&release=264.0.0&type=5 "In B2C Commerce, caching is off while you use the toolkit, but the icons show what a shopper would see. Use them to judge how expensive each part of the page is to build. The tool covers the page and remote includes. It doesn't cover static files or third-party content. Local includes can't be cached, so they don't appear.")