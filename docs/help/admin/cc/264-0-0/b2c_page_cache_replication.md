---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fca7ffc94d7b8f96853f7c5983d2d2ad23cd1a8b10268c83770ff9fb7558ec0
title: Page Cache and Replication in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_page_cache_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_page_cache_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03c684288aa96fbe72d6078624e763bd7bba6c20fa0d036026716edacc1d2c1d
description: Both code and data replication affect the page cache. Certain replication tasks automatically invalidate and refresh the cache. In other cases, you clear the cache manually.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Page Cache and Replication in B2C Commerce

Both code and data replication affect the page cache. Certain replication tasks automatically invalidate and refresh the cache. In other cases, you clear the cache manually.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

To access the cache, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Manage Sites** | **sitename** | **Cache**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note In general, Salesforce B2C Commerce automatically clears the page cache only as needed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note For information on caching, see [Caching Content](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-content-cache.html).

## Cache Clearing Behavior

When data or code replication runs, a site cache invalidation automatically starts. When you initiate a cache invalidation manually, B2C Commerce begins invalidating cached data. To reduce the performance impact and minimize disruptions, cache eviction takes 15 minutes, called the "Clear Period."

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Repeatedly triggering cache invalidation within this "Clear Period" interferes with complete eviction of the cache. Frequent invalidation requests don't speed up eviction and can prevent the cache from invalidating completely. Despite multiple attempts to clear the cache, the site can retain outdated data because each clearing attempt resets the "Clear Period".

Types of cache invalidation that use this process:

- Cache invalidation (Entire Site or Partition) via **Business Manager** | **App Launcher** | **Administration** | **Sites** | **Manage Sites** | **Cache**
- Jobs that trigger a page cache invalidation

Best Practices

- Perform cache invalidation only when necessary.
- After you start a cache invalidation request, wait for the "Clear Period" to end so that eviction completes.
- For use cases that require frequent updates, such as frequent price changes, use granular replications instead of data replication. This approach avoids waiting for the "Clear Period" before the site updates.
- If you invalidate the cache frequently because of stale data, investigate the root cause of the stale data to avoid repeated invalidation requests.
- To troubleshoot a site serving stale cached data, review scheduled jobs in Business Manager that can frequently trigger cache invalidation or cache partition invalidation.

To learn more, see:

- [Page Caching Best Practices](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-content-cache.html#page-caching-best-practices)
- [Invalidate a Page Cache Partition](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-content-cache.html#invalidate-a-page-cache-partition)
- [Granular Data Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_granular_data_replications.htm&release=264.0.0&type=5 "Granular replication complements and enhances existing B2C Commerce data replications but doesn't replace them.")

## Code Replication

The last step of the B2C Commerce code replication process from staging to production automatically clears the cache, so don't clear it again manually. If you directly deploy code or page changes to production (not recommended), manually clear the cache.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you directly upload code, manually clear the cache regardless of the instance type (production, development, or staging) that receives the code.

## Data Replication

The last step of the data replication process automatically invalidates and refreshes the cache by default, except in certain cases as described here.

Configure a replication process to skip automatic cache clearing. However, use this feature with caution, because it can cause inconsistent storefront data that is difficult to diagnose. Be sure that you understand the scope of the changes that you're replicating, and keep them as small as possible.

For example, consider this scenario. Your product description pages are cached for 24 hours, and the page cache is scheduled to be cleared the next night. You notice that several product prices are incorrect in the production instance. First, you correct the prices in Business Manager on the staging instance. Then you replicate the changes to production by using a replication process configured to skip page cache clearing. This process keeps your price information in sync on both instances and makes sure that the correct product prices appear in baskets (which are never cached).

Skipping the automatic cache refresh also means that your storefront's product description pages show the old, incorrect prices until the scheduled page cache clearing occurs. However, this tradeoff also avoids the performance impact of a production cache refresh.

- When you replicate site-specific data, B2C Commerce clears the page cache for the affected site. This automatic cache refresh doesn't occur when you replicate only coupons, source codes, Open Commerce API settings, or active data feeds.
- When you replicate global data, B2C Commerce clears the page cache for all affected sites, unless you replicate only geolocations or customer lists.
- When you replicate catalogs, sites, promotions, or static content, the cache is automatically cleared. Replicating an individual price book doesn’t clear the page cache; only organization-level price book replication does.
- When you replicate catalogs, B2C Commerce selectively clears the page cache of affected sites according to the rules in this table.

 
| Catalogs Replicated | Sites Where the Page Cache Is Cleared |
| --- | --- |
| All catalogs for all sites of an organization | All storefront sites of this organization. |
| A single catalog that is assigned to one or more sites | The sites to which the catalog is assigned. |
| A product catalog that isn't directly assigned to a site but serves as a product repository for one or more site or navigation catalogs | The sites, as determined programmatically, of storefronts that offer products from the product catalog. The page caches of unrelated storefront sites aren't cleared. |

Configure a replication process to invalidate only the page cache partitions whose assigned replication tasks match the tasks that you chose for that process. The rest of the storefront's page caches remains untouched. A list of impacted page cache partitions appears on the replication process summary page.

To turn on that option:

- Define any page cache partitions on the staging instance.
- Keep all page cache partitions for all sites in sync on the staging instance and on the target instance (development or production) that receives the replicated data.

Use the **Cache Settings** replication task on each site and run a data replication to sync page cache partitions if they're out of sync.

You can also assign replication tasks to individual page cache partitions when you manage them.

For example, you can assign replication tasks for specific shared libraries, the site's content library, and content slots to a cache partition for content-specific pages (content slots or content assets).

## Troubleshooting Cache Clearing

If you have issues with the B2C Commerce page cache, try these tips.

- Before manually clearing the cache in Business Manager, always make sure that the problem isn't local. Close your browser and clear your local cache to verify.
- To manually clear the cache on the embedded CDN (all production and development environments), click **Invalidate** next to the Entire Page Cache for Site description. Clearing the static cache isn't necessary.
- If you don't see an expected change, look for a pattern that can indicate a more specific problem. For example, are images not refreshing? If so, the image provider, such as Scene 7, can have an issue. If a content asset is causing a problem, make sure that the asset is deployed.

#### See Also

- [Granular Data Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_granular_data_replications.htm&release=264.0.0&type=5 "Granular replication complements and enhances existing B2C Commerce data replications but doesn't replace them.")
- [Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_replication_processes.htm&release=264.0.0&type=5 "A replication process performs a replication or rolls back a previous replication. You can run a replication process manually or schedule it to run automatically in B2C Commerce.")