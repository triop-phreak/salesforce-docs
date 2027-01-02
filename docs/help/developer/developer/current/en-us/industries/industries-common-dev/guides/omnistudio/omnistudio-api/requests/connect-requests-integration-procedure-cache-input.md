---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 940d6e6d07a89ffac457c602e9a1eba15a7b92ab511b0cd207d58d35bcd17780
title: Integration Procedure Clear Cache Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-integration-procedure-cache-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-cache-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28415081a2868bd8298a18c040eb3fcdc5b97c1b45f3a66cc078466994df1d37
products:
  - Industry Solutions
---

# Integration Procedure Clear Cache Input

Input representation of the details to clear the execution cache of the integration procedures.

## JSON Example

This is a sample example to clear the cache of an integration procedure by using the key that's associated with the integration procedure and cache storage type.



```nolang
{
  "cacheStorageType": "Metadata",
  "ipInput": {
    "inputs": [
      {
        "ipkey": "Account_GetAccountDetails"
      }
    ]
  }
}
```

This is a sample example to clear the cache of an integration procedure by using the cache keys and cache storage type.



```nolang
{
  "cacheKeys": {
    "cacheKeys": [
      "IP06535636"
    ]
  },
  "cacheStorageType": "Metadata"
}
```

## Properties

| Name               | Type                                                                                          | Description                                                                                                                                                                                                                                                                                                                                                                                        | Required or Optional | Available Version |
| ------------------ | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `cacheKeys`        | [Integration Procedure Cache Keys](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-cache-keys-list.md) | List of cache keys to clear the cache for. Cache keys are used to identify the cached data.                                                                                                                                                                                                                                                                                                        | Optional             | 64.0              |
| `cacheStorageType` | String                                                                                        | Storage type that's used for caching the data. Valid values are:<ul><li>`All`—Includes all cache types, such as metadata, session, and org-level caches.</li><li>`Metadata`—Cache is used for configuration-related data such as schemas or field mappings.</li><li>`Org`—Cache is shared across the entire organization.</li><li>`Session`—Cache is stored in the current user session.</li></ul> | Required             | 64.0              |
| `iPInput`          | [Integration Procedure Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-cache-input-data.md)[] | List of integration procedures to clear the cache for.                                                                                                                                                                                                                                                                                                                                             | Optional             | 64.0              |
