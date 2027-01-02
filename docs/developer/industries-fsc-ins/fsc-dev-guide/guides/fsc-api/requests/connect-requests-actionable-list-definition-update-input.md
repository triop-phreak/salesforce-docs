---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed9c4891f722238517807e84104e07f15938c9d826b1d3459560fd3c132feace
title: Actionable List Definition Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-actionable-list-definition-update-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definition-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d6f7845edcbf7b2b81523c816885688dbd3169607e29bebc690bdd0ab3b16db
products:
  - Financial Services
---

# Actionable List Definition Update Input

The request payload used to partially update an actionable list definition. Include only the fields that you want to update. Omitted fields remain unchanged.

## JSON Example


```nolang
{
  "description": "Actionable list description",
  "memberStatuses": [
    {
      "status": "New",
      "iconName": "standard:new"
    }
  ],
  "actionableListFields": [
    "Account.Name",
    "Account.BillingCity",
    "Account.Industry",
    "Account.AnnualRevenue"
  ],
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

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`description`|String|Description of the actionable list definition. The maximum length is 1,000 characters. Pass null to clear the description.|Optional|
|`sourceColumns`|Actionable List Definition Source Column Input[]|Source column configurations for filtering and picklists. The array represents the desired state. An empty array removes all source columns. Source columns are supported only for Data Cloud data model object definitions. See [Actionable List Definition Source Column Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definition-source-column-input.md).|Optional|
|`actionableListFields`|String[]|Fields to display in the actionable list view. The array represents the desired state. You can have a maximum of 20 display columns per definition.|Optional|
|`memberStatuses`|Actionable List Definitions Member Status Input[]|Member statuses associated with this actionable list definition. The array represents the desired state. See [Actionable List Definitions Member Status Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definitions-member-status-input.md).|Optional|

