---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f9361f74a9cd225e9f7938fa2be200e3bdfd6bf4eda93f945c1eb0d66c30359
title: Household Related Household Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-household-related-household-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-related-household-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39595a86ff68e0812dd8820c94732d2d7810e8716e1ef107068ebd702f6e8b7f
products:
  - Financial Services
---

# Household Related Household Details

Output representation of the relationships between this household and other households, such as an extended-family household or a household connected through a shared member.

## JSON Example


```nolang
{
  "id": "0zoxx000000AAR01A",
  "accountId": "001RO000002Kn4BYAS",
  "accountName": "Smith Household",
  "relatedAccountId": "001RO000003BrnAAA2",
  "relatedAccountName": "Brown Household",
  "partyRoleRelationId": "0zlxx000000EXTFAA",
  "roleName": "Extended Family",
  "relatedRoleName": "Extended Family",
  "isActive": true,
  "startDate": "2020-01-01",
  "inverseRelationshipId": "0zoxx000000AAR02A",
  "createdDate": "2026-05-05T10:30:00.000Z",
  "url": "/lightning/r/AccountAccountRelation/0zoxx000000AAR01A/view"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountId`|String|ID of the source household account.|Big, 68.0|68.0|
|`accountName`|String|Name of the source household account.|Big, 68.0|68.0|
|`createdDate`|String|Date and time when the record was created.|Big, 68.0|68.0|
|`id`|String|ID of the relationship record.|Big, 68.0|68.0|
|`inverseRelationshipId`|String|ID of the reciprocal relationship record.|Big, 68.0|68.0|
|`isActive`|Boolean|Indicates whether the relationship is active (`true`) or not (`false`).|Big, 68.0|68.0|
|`partyRoleRelationId`|String|ID of the party role relation that defines the relationship.|Big, 68.0|68.0|
|`relatedAccountId`|String|ID of the related account.|Big, 68.0|68.0|
|`relatedAccountName`|String|Name of the related account.|Big, 68.0|68.0|
|`relatedRoleName`|String|Role of the related account.|Big, 68.0|68.0|
|`roleName`|String|Role of the source account.|Big, 68.0|68.0|
|`startDate`|String|Date on which the relationship became active.|Big, 68.0|68.0|
|`url`|String|URL of the relationship record.|Big, 68.0|68.0|

