---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db4382735bab9d27d39cacdc1274ffddf3416f7baebbd24ba66f20d15b0326b8
title: Snapshot Index Error (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-get-index-errors.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-index-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fe148d04a68a4f35b5a48d50eb24751696dd93c41a181d5970e06bc7fbc6f75
products:
  - Revenue Cloud
---

# Snapshot Index Error (GET)

Get the count and details of the errors that occurred during the indexing process.

**Resource**


```nolang
/connect/pcm/index/error
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/index/error
```

**Available Version:** 63.0

**HTTP Methods:** GET

**Request Parameters for GET**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`indexId`|String|ID of the index.|Required|63.0|
|`snapshot​IndexId`|String|ID of the snapshot index.|Required|63.0|

**Response Body for GET:** [Snapshot Index Error](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-snapshot-index-error-output.md)

