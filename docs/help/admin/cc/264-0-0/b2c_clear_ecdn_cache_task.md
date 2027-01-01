---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f0d1a60500ae944da4e004649ba93526bdffc989ee7c273ac997b9d762b0303
title: Refresh a Static Asset in the eCDN Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_clear_ecdn_cache_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_clear_ecdn_cache_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f135c34e8a459e07e09fe434da5035726720935948c635410c1da5e978b043f4
description: To show an updated static storefront asset before its B2C Commerce eCDN cache interval expires, upload the new version. B2C Commerce assigns the asset a new fingerprint and URL, so eCDN retrieves it. You don't need to clear the eCDN cache or file a support ticket.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Refresh a Static Asset in the eCDN Cache

To show an updated static storefront asset before its B2C Commerce eCDN cache interval expires, upload the new version. B2C Commerce assigns the asset a new fingerprint and URL, so eCDN retrieves it. You don't need to clear the eCDN cache or file a support ticket.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

For more information about how caching and fingerprinting work, see [eCDN Caching and Cache Fingerprinting](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_caching_and_fingerprinting.htm&release=264.0.0&type=5 "B2C Commerce eCDN caches static storefront content on edge servers, which are servers located close to your shoppers, and refreshes it automatically using a fingerprint value in each content asset's URL. Understand how caching and fingerprinting work before you clear the cache or add cache rules for dynamic content.").

1. Upload the updated asset to your storefront POD.
    
    Because the asset has a new URL, the next storefront request misses the eCDN and web tier caches. eCDN retrieves the asset from the POD and caches it under the new URL.
2. Refresh your site in the browser and confirm that the updated asset appears as expected.
3. **Optional:** If the updated asset doesn't appear, invalidate the Application Tier cache.
    - To invalidate the Business Manager Site cache, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), select **Administration** | **Sites** | **Manage Sites** | **Business Manager Site** | **Cache**, and then click **Invalidate**.
    - To invalidate the cache for a specific site, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), select **Administration** | **Sites** | **Manage Sites** | **Site Name** | **Cache**, and then click **Invalidate**.
4. **Optional:** Refresh the site in your browser, and then confirm that the updated asset appears.