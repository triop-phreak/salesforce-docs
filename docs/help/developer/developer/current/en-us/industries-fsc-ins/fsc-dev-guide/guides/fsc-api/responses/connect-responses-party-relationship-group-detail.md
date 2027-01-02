---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e3c785e117367ed1023851a4c010bc2cb7d91f92b1302e9e65a61119d972832
title: Party Relationship Group Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-party-relationship-group-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-party-relationship-group-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 132132260dcd5dccaa61e8f1245f4073d1a12e3c365268035605ad769d6ea51c
products:
  - Financial Services
---

# Party Relationship Group Details

Output representation of household-level attributes stored on the party relationship group, such as type, status, category, income, and primary address. This object is shown in Core and is null in a managed package context.

## JSON Example


```nolang
{
  "id": "0zgxx0000004PRGAA2",
  "accountId": "001RO000002Kn4BYAS",
  "type": "Family",
  "status": "Active",
  "category": "Residential",
  "subtype": "Nuclear Family",
  "description": "Smith family household",
  "startDate": "2010-06-15",
  "groupIncome": 250000.0,
  "groupSize": 3,
  "housingType": "Single Family",
  "primaryAddress": {
    "street": "123 Main Street",
    "city": "San Francisco",
    "state": "CA",
    "postalCode": "94105",
    "country": "USA"
  },
  "createdDate": "2026-05-05T10:30:00.000Z",
  "lastModifiedDate": "2026-05-05T10:30:00.000Z",
  "url": "/lightning/r/PartyRelationshipGroup/0zgxx0000004PRGAA2/view"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountId`|String|ID of the household account associated with this group.|Big, 68.0|68.0|
|`category`|String|Category of household, such as Residential.|Big, 68.0|68.0|
|`createdDate`|String|Date and time when the household group was created.|Big, 68.0|68.0|
|`description`|String|Description of the household group.|Big, 68.0|68.0|
|`groupIncome`|Double|Total household income.|Big, 68.0|68.0|
|`groupSize`|Integer|Number of members in the household.|Big, 68.0|68.0|
|`housingType`|String|Type of housing occupied by the household.|Big, 68.0|68.0|
|`id`|String|ID of the party relationship group record.|Big, 68.0|68.0|
|`lastModifiedDate`|String|Date and time when the household group was last modified.|Big, 68.0|68.0|
|`primaryAddress`|[Household Address Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-address.md)|Primary address of the household.|Big, 68.0|68.0|
|`startDate`|String|Date on which the household became active.|Big, 68.0|68.0|
|`status`|String|Current status of the household group.|Big, 68.0|68.0|
|`subtype`|String|Subcategory of household, such as Nuclear Family.|Big, 68.0|68.0|
|`type`|String|Type of household group, such as Family.|Big, 68.0|68.0|
|`url`|String|URL of the household group record.|Big, 68.0|68.0|

