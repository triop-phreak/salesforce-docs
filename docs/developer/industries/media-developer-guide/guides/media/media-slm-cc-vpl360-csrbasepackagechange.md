---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e9e16290a2b1b7a61b3e4af1bd42e6d28a0ad9f921d2b10ae5ae8009f851cff
title: VPL360_CSRBasePackageChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-csrbasepackagechange.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-csrbasepackagechange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcd73de66594aedc003f511c9ce4f48a19c9173c6ca8b55cb91e96628ccaca1d
products:
  - Media
---

# VPL360_CSRBasePackageChange

This Integration Procedure adds assets to an order or disconnects a base asset when the user changes the base package.

## Sample Input


```nolang
{
    "ContextId": "a1S4W000006A1hiUAC",
    "assetId": "02i4W00000GC1GeQAL"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|assetId|Required|
|ContextId|Required|

## Sample Output


```nolang
{
    "AccountId": "0014W000029kBVyQAM",
    "cartId": "8014W000000lIYFQA2"
}

```

## Called By

-   Flows:


    -   Agent console: Change Base Package

-   Components:


    -   Omniscript: vpls360csrChangeBasePackage


## Calls

-   Data Mapper: DRFetchAssetInfo

-   Data Mapper: DRFetchOrderItem

-   Data Mapper: vpls360Csr-FetchAccountFromInteraction

-   Data Mapper: vpls360Csr-FetchAccountFromInteraction

-   Integration Procedure: VPL360_AssetToOrder

-   Integration Procedure: VPL360_DeleteCartItem


