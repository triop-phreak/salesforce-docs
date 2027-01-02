---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c9954b5d2d66e304f45d9dad635997e8aa3f38cc0a91d62e498815347fca46e
title: Household Related Account Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-household-related-account-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-related-account-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67cba4d5e330f7abfe60bb47986c1b40dce216c86b319d0504388310a7473a18
products:
  - Financial Services
---

# Household Related Account Details

Output representation of the relationships between this household and business or organizational accounts, such as a family trust, a family-owned business, or a holding entity.

## JSON Example


```nolang
{
  "id": "0zoxx000000BIZ01A",
  "accountId": "001RO000002Kn4BYAS",
  "accountName": "Smith Household",
  "relatedAccountId": "001RO000003BizAAA2",
  "relatedAccountName": "Smith Family Trust",
  "partyRoleRelationId": "0zlxx000000TRSTAA",
  "roleName": "Grantor",
  "relatedRoleName": "Trust",
  "isActive": true,
  "startDate": "2018-03-01",
  "inverseRelationshipId": "0zoxx000000BIZ02A",
  "createdDate": "2026-05-05T10:30:00.000Z",
  "url": "/lightning/r/AccountAccountRelation/0zoxx000000BIZ01A/view"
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

