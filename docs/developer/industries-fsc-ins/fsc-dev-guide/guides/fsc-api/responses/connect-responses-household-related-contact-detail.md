---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2027de80ae9a6730292f907f4ae55c48232c0149474e4de642cf82e08b79ae7
title: Household Related Contact Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-household-related-contact-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-related-contact-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b03ab6378ade2e87ab72792e2b09885c2c521b5c0853b86aaeb84d08476dbf92
products:
  - Financial Services
---

# Household Related Contact Details

Output representation of the contact relationships associated with the household, including relationships among household members and relationships to external contacts, such as accountants or attorneys.

## JSON Example


```nolang
{
  "id": "0zmxx000000CCR01A",
  "contactId": "003xx000004XYZAAA",
  "contactName": "John Smith",
  "relatedContactId": "003xx000004JANEAA",
  "relatedContactName": "Jane Smith",
  "partyRoleRelationId": "0zlxx000000SPOUAA",
  "roleName": "Spouse",
  "relatedRoleName": "Spouse",
  "isActive": true,
  "startDate": "2010-06-15",
  "inverseRelationshipId": "0zmxx000000CCR02A",
  "createdDate": "2026-05-05T10:30:00.000Z",
  "url": "/lightning/r/ContactContactRelation/0zmxx000000CCR01A/view"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contactId`|String|ID of the source contact from which the relationship originates.|Big, 68.0|68.0|
|`contactName`|String|Display name of the source contact.|Big, 68.0|68.0|
|`createdDate`|String|Date and time the relationship record was created.|Big, 68.0|68.0|
|`id`|String|ID of the household relationship record.|Big, 68.0|68.0|
|`inverseRelationshipId`|String|ID of the reciprocal relationship record.|Big, 68.0|68.0|
|`isActive`|Boolean|Indicates whether the relationship is active (`true`) or not (`false`).|Big, 68.0|68.0|
|`partyRoleRelationId`|String|ID of the party role relation that defines the relationship.|Big, 68.0|68.0|
|`relatedContactId`|String|ID of the related contact.|Big, 68.0|68.0|
|`relatedContactName`|String|Display name of the related contact.|Big, 68.0|68.0|
|`relatedRoleName`|String|Role of the related contact, for example, Child.|Big, 68.0|68.0|
|`roleName`|String|Role of the source contact, for example, Parent.|Big, 68.0|68.0|
|`startDate`|String|Date on which the relationship started.|Big, 68.0|68.0|
|`url`|String|URL of the relationship record.|Big, 68.0|68.0|

