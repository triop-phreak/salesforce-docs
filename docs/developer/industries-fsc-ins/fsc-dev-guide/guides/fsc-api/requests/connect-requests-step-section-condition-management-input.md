---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e6e6f31f3a596d18e87a51e04719c2a5eef06e7311bd070f434c7bb97c37610
title: Step Section Condition Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-step-section-condition-management-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-step-section-condition-management-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac71d65814bee97934655c63127350d440a612f2d10dbc79cafc5e769ad42ef2
products:
  - Financial Services
---

# Step Section Condition Management Input

Input representation of a single visibility condition for a step section in a referral form configuration record. Each condition compares a field's value against a supplied value using a specified operator.

## JSON Example


```nolang
{
  "id": null,
  "apiName": "Referral_Product__c",
  "operator": "Equals",
  "value": "Mortgage",
  "sequence": 1,
  "isDeleted": false
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`apiName`|String|API name of the field that's used to set a visibility condition for the step section.|Optional|67.0|
|`id`|String|ID of an individual conditional rule within the visibility criteria set. Required when you update or delete an existing condition.|Optional|67.0|
|`isDeleted`|Boolean|Indicates whether to delete the condition (`true`) or not (`false`).|Optional|67.0|
|`operator`|String|Operator applied between `apiName` and `value` to evaluate the condition. Valid values are: `Equals`, `Contains`.|Optional|67.0|
|`sequence`|Integer|Sequence in which the condition appears on the screen, starting from 1. Lower values appear first on the screen.|Optional|67.0|
|`value`|String|Value that is compared against the field identified by `apiName`.|Optional|67.0|

