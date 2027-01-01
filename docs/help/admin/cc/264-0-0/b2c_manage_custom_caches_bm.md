---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 060e523fd4d05d6853be27f86506ba09cb51638a023eb098d0180891706e6240
title: Manage Custom Caches Using Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_manage_custom_caches_bm.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_manage_custom_caches_bm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6728aaef494e92de8b4b14eae7bcc8f141ad13da2040375a7ec764e50b3754c8
description: Use the Custom Caches page to turn caching on or off, monitor custom cache statistics, and clear caches for your B2C Commerce storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Custom Caches Using Business Manager

Use the Custom Caches page to turn caching on or off, monitor custom cache statistics, and clear caches for your B2C Commerce storefront.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **Custom Caches**.
2. To turn custom caches on or off, select or deselect **Enable Caching**.
    
    Turn off caching only for testing. Always keep caching on in production systems. When you turn caching on or off, B2C Commerce clears all custom caches on all application servers in the instance.
3. Click **Apply**, and then confirm the Enable Caching or Disable Caching prompt.
4. To monitor cache behavior, review the cache statistics table.
    
    The table shows values only for the current active code version of the current application server. The statistics show data for the previous 15 minutes. It can take up to 5 seconds for an event to appear in the statistics.
5. To clear a cache on all application servers in the instance, click **Clear** for that cache.

#### See Also

- [Page Cache and Replication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_page_cache_replication.htm&release=264.0.0&type=5 "Both code and data replication affect the page cache. Certain replication tasks automatically invalidate and refresh the cache. In other cases, you clear the cache manually.")