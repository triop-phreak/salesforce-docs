---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e67acf95c0d6a3343bb00dcb962436a304bd401f59e14850ed0c28a3be392b39
title: Actionable List Definition Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-definition-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definition-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60cfc273da79d2914062eb3ff9b01f512af22f2bb3e41fdf030b7e070dc8faf4
products:
  - Financial Services
---

# Actionable List Definition Detail

The response representation of the details of an actionable list definition.

## JSON Example


```nolang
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
      }
    ]
  }
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`id`|String|ID of the actionable list definition.|
|`apiName`|String|API name of the actionable list definition.|
|`displayName`|String|Display name of the actionable list definition.|
|`description`|String|Description of the actionable list definition.|
|`anchorObjectName`|String|API name of the primary object that’s associated with the actionable list definition.|
|`createdOn`|String|Date on which the actionable list definition is created.|
|`actionableListFields`|String[]|List of the fields that are displayed in the actionable list view.|
|`memberStatuses`|Actionable List Definition Member Status[]|List of member statuses of the actionable list definition. See [Actionable List Definition Member Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definition-member-status.md).|
|`sourceType`|String|Source type of the actionable list definition, such as Data Model Object (DMO).|
|`sourceDetails`|Actionable List Definition Source Details|Details of the source type that’s associated with the actionable list definition. See [Actionable List Definition Source Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definition-source-details.md).|

