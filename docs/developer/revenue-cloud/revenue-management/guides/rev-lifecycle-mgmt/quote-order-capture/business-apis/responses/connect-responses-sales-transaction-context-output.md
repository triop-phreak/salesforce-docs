---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d54f3a7e43d17ccbf0b5b314d4499e5d2923b07c15df6ad88f4bc45b09269c1d
title: Sales Transaction Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-sales-transaction-context-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sales-transaction-context-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd6e92cb87990584996a1ebccf5666980cb895557b8756c6a16c1d792322240b
products:
  - Revenue Cloud
---

# Sales Transaction Context

Output representation of the context details that are associated with a sales transaction.

## JSON Example


```nolang
{
  "contextDetails": {
    "contextId": "e055bb18-d4e8-41c3-881e-0132b9561708",
    "isBuiltInTransaction": true
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contextId`|String|ID of the context that’s created for a session of the sales transaction.|Small, 63.0|63.0|
|`isBuiltIn​Transaction`|Boolean|Indicates whether a new context ID is created for the sales transaction ( `true` ) or not ( `false` ). If the `contextId` property isn’t specified, the Place Sales Transaction API generates it.|Small, 63.0|63.0|

