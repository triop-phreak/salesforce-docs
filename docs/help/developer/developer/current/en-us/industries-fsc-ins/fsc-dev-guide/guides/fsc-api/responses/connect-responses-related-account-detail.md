---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ec939f58763c77ea1bd13d0fcdc6704f40c88e5603243bb8951bbf03f147cb4
title: Related Account Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-related-account-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-related-account-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8697159472df0a3ee721b4f0dfbe349f1fe2a3f45a97c3396f8e0fe75e09d3df
products:
  - Financial Services
---

# Related Account Details

Output representation of the details of a business or organizational account directly related to this person.

## JSON Example


```nolang
{
  "id": "0zoxx000000BIZ01A",
  "relatedAccountId": "001RO000003BizAAA2",
  "relatedAccountName": "Smith Family Trust",
  "relatedRoleName": "Grantor",
  "isActive": true,
  "url": "/lightning/r/AccountContactRelation/0zoxx000000BIZ01A/view"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the relationship record.|Big, 68.0|68.0|
|`isActive`|Boolean|Indicates whether the relationship is active (`true`) or not (`false`).|Big, 68.0|68.0|
|`relatedAccountId`|String|ID of the related account.|Big, 68.0|68.0|
|`relatedAccountName`|String|Name of the related account.|Big, 68.0|68.0|
|`relatedRoleName`|String|Role of the related account.|Big, 68.0|68.0|
|`url`|String|URL of the relationship record.|Big, 68.0|68.0|

