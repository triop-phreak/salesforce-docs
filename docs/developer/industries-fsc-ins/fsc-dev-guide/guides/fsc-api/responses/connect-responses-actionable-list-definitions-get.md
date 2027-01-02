---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53b47fe02832e5f27d7f14ab408ef6f21d8b8c9f709f0ef3eba0d91e47470d6f
title: Actionable List Definitions Get
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-definitions-get.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definitions-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60f34d15c239b7def967bd4f6da5757dbea98a2a404691c79eda646d5187f95f
products:
  - Financial Services
---

# Actionable List Definitions Get

The response representation of the details of the actionable list definitions.

## JSON Example


```nolang
{
  "actionableListDefinitions": [
    {
      "id": "0ALxx0000000001GAA",
      "apiName": "My_Actionable_List_Definition",
      "displayName": "My Actionable List Definition",
      "description": "Actionable List Definition description",
      "anchorObjectName": "Account",
      "createdOn": "2026-01-14T10:00:00.000Z",
      "actionableListFields": [
        "Account.Name",
        "Account.Id"
      ],
      "memberStatuses": [
        {
          "id": "0AMxx0000000001",
          "status": "New",
          "iconName": "standard:new"
        }
      ],
      "sourceType": "DataCloudDMO",
      "sourceDetails": {
        "objectName": "AccountDMO",
        "anchorKeyField": "accountId",
        "sourceColumns": [
          {
            "sourceColumnApiName": "City__c",
            "isTypeAheadSearchEnabled": true
          },
          {
            "sourceColumnApiName": "Industry__c",
            "isTypeAheadSearchEnabled": true
          },
          {
            "sourceColumnApiName": "AnnualRevenue__c",
            "isTypeAheadSearchEnabled": false
          }
        ]
      }
    }
  ]
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`actionableListDefinitions`|Actionable List Definition Detail[]|List of the actionable list definitions that the API returns. See [Actionable List Definition Detail](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definition-detail.md).|

