---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 881cc431d203caba8ce6ab9232ca72e8cccc750b01dbd1d41336a3ca705c8293
title: Off Platform AWS Caching
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-off-platform-aws-caching.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-off-platform-aws-caching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cc2f7cf863dd611f24db68e949a0125ceb81fbd88127ae8f6348dc5ad11aef9
products:
  - Industry Solutions
---
# Off Platform AWS Caching

Digital Commerce has an AWS tier to use as a caching layer for API response caching. It uses the Redis cache for caching the data and runs Lambda instances. It also supports data migration from Salesforce persistent cache to the AWS cache tier.

Versioning allows different versions of the products in different frames of time using two layers of cache.

- The first layer contains a currently active response value cached with a cache key with a time to live (TTL) value of the expiration time of the cached response entry.

- The second layer is a hashmap of the keys that are effective on a future date with the key as cacheKey_future.

- The future cache keys are appended with the timeframes on which they become active.

When there is a request made to the AWS tier, the system checks the Redis cache for an entry with that key. If found, the system returns the response. If the key is not found, or has exceeded the TTL, it checks for the key in the second layer (cachekey_future). This key contains the list of cacheKeys with future effectivity. From that, the system gets the currently effective key, caches it against the cacheKey, and returns in the response. If another request is made, the response is fetched from layer1 with the same cache key.

![Off Platform AWS Caching](https://developer.salesforce.com/docs/media/dc_awscaching.png)

## Cache Migration

The Cache Migration feature allows the cache on SFDC to migrate to the AWS Redis cache. There are two main use cases for cache migration:

- There is no cache on Redis and fresh cache data migrates from SFDC to AWS.

- There is already cached data on Redis and data needs correcting because of changes in EPC. New cache is generated on SFDC.

With versioning, there could be multiple instances of cache data with the same cache key but different effectivity dates. With two layers of caching, the effective cache in the current time frame overrides the earlier cache data with the same cache key. With the data having future effectivity and the same cache key, the timeframes are appended to the cache key and the record is cached with that cachekey. A hashmap is created (cacheKey_future) and adds the versioned cache key to the list. The versioned cache key overrides any existing cache key with the same future time frame dates.

![Off Platform AWS Caching - Cache Migration](https://developer.salesforce.com/docs/media/dc_cachemigration.png)
