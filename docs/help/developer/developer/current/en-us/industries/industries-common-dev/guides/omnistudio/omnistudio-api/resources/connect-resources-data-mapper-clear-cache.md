---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bb291ced3fb7d8dbb8ec3c5a0096e306b7801f7d313723322a743c96f29f156
title: Data Mapper Clear Cache (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-data-mapper-clear-cache.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-data-mapper-clear-cache.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 068286e8349c127fe438df77d153b843755be9a6341ba217b29295b58a76eeeb
products:
  - Industry Solutions
---

# Data Mapper Clear Cache (POST)

Clear the execution cache for the specified data mappers.

## Resource



```nolang
/connect/omni-global/data-mapper/actions/clear-cache
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example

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

### Properties

| Name               | Type                                                                         | Description                                                                                                                                                                                                                                                      | Required or Optional | Available Version |
| ------------------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `cacheStorageType` | String                                                                       | Storage type that's used for caching the data. Valid values are:<ul><li>`Session`—Cache is stored in the current user session.</li><li>`Org`—Cache is shared across the entire organization.</li><li>`All`—Refers to both session and org-level cache.</li></ul> | Required             | 64.0              |
| `dataMapperList`   | [Data Mapper Details](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-data-mapper-details.md)[] | List of data mappers to clear the cache for.                                                                                                                                                                                                                     | Required             | 64.0              |

## Response Body for POST

[Data Mapper Cache Details](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-datamapper-clear-cache-output.md)
