---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c85760657c8ac3993a562d6a81e30a0a4ea10e0c54175815a5a46f99a28fa670
title: Hold Result Output Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-hold-result-output-item.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-hold-result-output-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 688736469e95e25fa97d1b4ca0eabcc459ebaff2647c496b8f1842d4b8ad1cc2
products:
  - Education
---

# Hold Result Output Items

Output representation of the information related to individual hold result items.

## JSON Example


```nolang
[
  {
    "name": "Enrollment",
    "id": "0x7fsss66",
    "isRuleDriven": true,
    "isExecuted": true
  },
  {
    "name": "FeePayment",
    "id": "0x7fsss67",
    "isRuleDriven": false,
    "isExecuted": false
  }
]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`associated​Rules`|[Associated Rule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-associated-rul.md)[]|List of rules linked to the hold decision.|Big, 64.0|64.0|
|`description`|String|Description or title of the hold item.|Big, 64.0|64.0|
|`isExecuted`|Boolean|Indicates whether the hold result has been executed (`true`) or not (`false`).|Big, 64.0|64.0|
|`isRule​Based`|Boolean|Indicates whether the hold result is driven by rules (`true`) or not (`false`).|Big, 64.0|64.0|
|`itemId`|String|Unique ID of the hold item.|Big, 64.0|64.0|
|`name`|String|Name or title of the hold item.|Big, 64.0|64.0|

