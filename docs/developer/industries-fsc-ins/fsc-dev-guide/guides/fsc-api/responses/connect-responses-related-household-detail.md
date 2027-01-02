---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d5edec764358886c55b09f6a1f13e706c75147e2abad5af74ef8757801d65bc
title: Related Household Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-related-household-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-related-household-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce866489c1b644fbb5f7e52f11520fec70c333306a396c34a1fa96d11ca69779
products:
  - Financial Services
---

# Related Household Details

Output representation of the details of a household related to this person, including whether the person is the primary member.

## JSON Example


```nolang
{
  "id": "0zoxx000000AAR01A",
  "relatedAccountId": "001RO000002Kn4BYAS",
  "relatedAccountName": "Smith Household",
  "relatedRoleName": "Member",
  "isActive": true,
  "isPrimaryMember": true,
  "url": "/lightning/r/AccountContactRelation/0zoxx000000AAR01A/view"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the relationship record.|Big, 68.0|68.0|
|`isActive`|Boolean|Indicates whether the relationship is active (`true`) or not (`false`).|Big, 68.0|68.0|
|`isPrimaryMember`|Boolean|Indicates whether this person is the primary member of the household (`true`) or not (`false`).|Big, 68.0|68.0|
|`relatedAccountId`|String|ID of the related account.|Big, 68.0|68.0|
|`relatedAccountName`|String|Name of the related account.|Big, 68.0|68.0|
|`relatedRoleName`|String|Role of the related account.|Big, 68.0|68.0|
|`url`|String|URL of the relationship record.|Big, 68.0|68.0|

