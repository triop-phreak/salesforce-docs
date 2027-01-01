---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f447a25da31e6437e6ab22bb0393fad8fffc93eec1b6c3bd57d988e8edcb0cdb
title: CacheableFDOImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_cacheablefdoimplementation_658315.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cacheablefdoimplementation_658315.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbb1317e8aaacfb195208e1635b6d9614cadf4121a4835e4ee1f55e22c2718cb
description: Create and cache baskets during an asset-to-basket operation for use with Digital Commerce (Cacheable) APIs. CacheableFDOImplementation implements CacheableFDOInterface, which implements VlocityOpenInterface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CacheableFDOImplementation

Create and cache baskets during an asset-to-basket operation for use with Digital Commerce (Cacheable) APIs. CacheableFDOImplementation implements CacheableFDOInterface, which implements VlocityOpenInterface.

## Methods

CacheableFDOImplementation has the following methods:

- canCreateFDO: Called only when there is a cache miss and canCreateBasket = true is passed in the input URL to determine whether the basket can be created.
- createFDO: Takes [Input Parameters](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cacheablefdoimplementation_658315.htm&release=264.0.0&type=5) during an asset-to-basket operation, determines whether the scenario is a cache hit or miss, and checks for the optional validate and pricing flags. The response contains the basket configuration, status, and asset reference key.
- priceFDO: Perform in-memory pricing of the basket during a ComputedCacheHit scenario.

## Scenarios

Scenarios include:

- ExactCacheHit: The computed key matches a cached entry and pricing is effective.
- CacheMiss: The basket has to be computed and cached.
- ComputedCacheHit: The cache is effective but the pricing is ineffective, so in-memory pricing is performed on the basket sObjects and the resulting entry is cached.

## Input Parameters

Input parameters include:

- price: If true (the default), run pricing on the basket.
- requestDateTime: The requested datetime when the asset is to be converted to basket.
- rootAssetIds: The RootItemId\_\_c field on the assets.
- validate: If true (the default), run the validation on the basket.

## Interface

CacheableFDOInterface

## Related Implementations

None