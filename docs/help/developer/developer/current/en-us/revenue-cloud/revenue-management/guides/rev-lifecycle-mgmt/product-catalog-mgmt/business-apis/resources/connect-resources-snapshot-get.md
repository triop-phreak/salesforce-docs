---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0f5b3e9493bff3f8969dda9a6e6aa004333274715e2497926aef90b5909ab18
title: Snapshot Collection (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-snapshot-get.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-snapshot-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a560b8cd8d511761d7f67edb3b2e343494c648578fe75bde6582d8a25bb3d1fb
products:
  - Revenue Cloud
---

# Snapshot Collection (GET)

Retrieve the created snapshots and snapshot indexes.

**Resource**


```nolang
/connect/pcm/index/snapshots
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/index/snapshots
```

**Available Version:** 62.0

**HTTP Methods:** GET

**Query Parameter for GET**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`numberOf​IndexLogs`|Integer|Number of index logs to include in the response. Specify a number from 0 through 100. The default value is 25.|Optional|63.0|

**Response Body for GET:** [Snapshot Collection](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-snapshot-collection-output.md)

