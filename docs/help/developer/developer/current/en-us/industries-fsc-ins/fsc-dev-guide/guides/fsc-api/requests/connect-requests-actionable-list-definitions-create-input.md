---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1550a52eeb85dd053f79fdd554b45f0fd80e963b644a4db0ab2e28255c66bb58
title: Actionable List Definitions Create Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-actionable-list-definitions-create-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definitions-create-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc6f037d39a8baad9ada7ceab884539fde7b5d69625d69a1ee7ff75b872d1c95
products:
  - Financial Services
---

# Actionable List Definitions Create Input

The request payload used to create an actionable list definition.

## JSON Example


```nolang
{
  "apiName": "My_Actionable_List_Definition",
  "displayName": "My Actionable List Definition",
  "description": "Actionable List Definition description",
  "anchorObjectName": "Account",
  "actionableListFields": [
    "Account.Name",
    "Account.Id"
  ],
  "memberStatuses": [
    {
      "status": "New",
      "iconName": "standard:new"
    }
  ],
  "sourceType": "DATA_MODEL_OBJECT",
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

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`apiName`|String|API name of the actionable list definition.|Required|
|`displayName`|String|Display name for the actionable list definition.|Required|
|`anchorObjectName`|String|API name of the primary object that’s associated with the definition.|Required|
|`description`|String|Description of the actionable list definition.|Optional|
|`sourceType`|String|Source type to create the actionable list definition for.|Required|
|`actionableListFields`|String[]|List of fields to be displayed in the actionable list view.|Optional|
|`memberStatuses`|Actionable List Definitions Member Status Input[]|Details of the member statuses of the definition. See [Actionable List Definitions Member Status Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definitions-member-status-input.md).|Optional|
|`sourceDetails`|Actionable List Definitions Source Details Input|Details of the source type that’s associated with the actionable list definition. See [Actionable List Definitions Source Details Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definitions-source-details-input.md).|Optional|

