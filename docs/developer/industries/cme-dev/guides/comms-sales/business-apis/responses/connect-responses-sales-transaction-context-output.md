---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 501a8788d8017a1e966e5cc92074102150966304d4e73f3fb7972df7d451155c
title: Sales Transaction Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-sales-transaction-context-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-sales-transaction-context-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 456604b19cbd23f5f8070e8b62d010331c9e6266fd7dabc52f5fcd910191e410
products:
  - Industry Solutions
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
|`isBuiltIn​Transaction`|Boolean|Indicates whether a new context ID is created for the sales transaction (`true`) or not (`false`).<br/>If the `contextId` property isn’t specified, the Place Sales Transaction API generates it.|Small, 63.0|63.0|

