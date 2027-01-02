---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9b5e937896bbd1b590f6608fafbe0d6f998456b4e70d2031dc66e6283fdcb4d
title: Actionable Lists Upsert Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-actionable-lists-upsert-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-lists-upsert-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b0ec419b8b15ad5d9b409af11ae1767448334e64baa91734275749d4ee58a7a
products:
  - Financial Services
---

# Actionable Lists Upsert Input

The request payload used to create or update an actionable list and its members.

## JSON Example


```nolang
{
  "id": null,
  "name": "Enterprise Customers",
  "description": "Large enterprise accounts",
  "objectName": "Account",
  "actionableListDefinitionId": "a0X5g000000ABC1",
  "defaultMemberStatusId": "a0M5g000000STS1",
  "actionableListMemberIds": [],
  "filterLogic": "1 AND 2",
  "filters": [
    {
      "columnName": "Account.AnnualRevenue",
      "operator": "greaterThan",
      "values": ["1000000"]
    },
    {
      "columnName": "Account.Industry",
      "operator": "equals",
      "values": ["Technology"]
    }
  ]
}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`id`|String|ID of the actionable list record. If specified, the API updates the specific actionable list. If not specified, the API creates an actionable list record.|Optional|
|`name`|String|Name of the actionable list record.|Optional|
|`description`|String|Description of the actionable list record.|Optional|
|`objectName`|String|Name of the object to create the actionable list for.|Optional|
|`defaultMemberStatusId`|String|ID of the member status to assign as the default status for all members of the actionable list.|Optional|
|`actionableListDefinitionId`|String|ID of the list definition that’s associated with the actionable list.|Optional|
|`actionableListMemberIds`|String[]|IDs of the members of the actionable list.|Optional|
|`filterLogic`|String|Logical expression that combines filter criteria to create or update the actionable list.|Optional|
|`filters`|Filter Input[]|List of filter criteria. See [Filter Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-filter-input.md).|Optional|

