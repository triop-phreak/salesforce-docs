---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d6d7368a4e53f4d6ff8f15e1ebf42676c0527ae18bbe6eb106a376c7940cc76
title: Data Mapper Clear Cache Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-datamapper-cache-input-param.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-datamapper-cache-input-param.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7ba8d984b147206a2da199a90e697ef75685411fb6072ad3d33a9c964230abf
products:
  - Industry Solutions
---

# Data Mapper Clear Cache Input

Input representation of the details to clear the cache of the data mappers.

## JSON Example

This is a sample example to clear the execution cache by using only the name of the data mapper.



```nolang
{
  "cacheStorageType": "Metadata",
  "dataMapperList": {
    "dataMappers": [
      {
        "dataMapperName": "DRWithLoad"
      }
    ]
  }
}
```

This is a sample example to clear the execution cache by using the name of the data mapper along with additional inputs.



```nolang
{
  "cacheStorageType": "Session",
  "dataMapperList": {
    "dataMappers": [
      {
        "dataMapperName": "DRWithLoad",
        "input": {
          "Name": "Get Account Details"
        }
      }
    ]
  }
}
```

## Properties

| Name               | Type                                                             | Description                                                                                                                                                                                                                                                      | Required or Optional | Available Version |
| ------------------ | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `cacheStorageType` | String                                                           | Storage type that's used for caching the data. Valid values are:<ul><li>`Session`—Cache is stored in the current user session.</li><li>`Org`—Cache is shared across the entire organization.</li><li>`All`—Refers to both session and org-level cache.</li></ul> | Required             | 64.0              |
| `dataMapperList`   | [Data Mapper Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-data-mapper-details.md)[] | List of data mappers to clear the cache for.                                                                                                                                                                                                                     | Required             | 64.0              |
