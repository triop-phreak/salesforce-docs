---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67331de353edbac07b5997909b6bb70f94a24bf81aa2db768e0cf6b8e1d8c39d
title: Integration Procedure Clear Cache (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-integration-procedure-clear-cache.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-integration-procedure-clear-cache.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b5b7ade7780409a17f1311943089afe8068b37863373e6bae76c08e8cb72b77
products:
  - Industry Solutions
---

# Integration Procedure Clear Cache (POST)

Clear the execution cache for the specified integration procedures.

## Resource



```nolang
/connect/omni-global/integration-procedure/actions/clear-cache
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example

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

### Properties

| Name               | Type                                                                                                      | Description                                                                                                                                                                                                                                                                                                                                                                                        | Required or Optional | Available Version |
| ------------------ | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `cacheKeys`        | [Integration Procedure Cache Keys](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-integration-procedure-cache-keys-list.md) | List of cache keys to clear the cache for. Cache keys are used to identify the cached data.                                                                                                                                                                                                                                                                                                        | Optional             | 64.0              |
| `cacheStorageType` | String                                                                                                    | Storage type that's used for caching the data. Valid values are:<ul><li>`All`—Includes all cache types, such as metadata, session, and org-level caches.</li><li>`Metadata`—Cache is used for configuration-related data such as schemas or field mappings.</li><li>`Org`—Cache is shared across the entire organization.</li><li>`Session`—Cache is stored in the current user session.</li></ul> | Required             | 64.0              |
| `iPInput`          | [Integration Procedure Details](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-integration-procedure-cache-input-data.md)[] | List of integration procedures to clear the cache for.                                                                                                                                                                                                                                                                                                                                             | Optional             | 64.0              |

## Response Body for POST

[Integration Procedure Cache Details](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-integration-procedure-cache-output.md)
