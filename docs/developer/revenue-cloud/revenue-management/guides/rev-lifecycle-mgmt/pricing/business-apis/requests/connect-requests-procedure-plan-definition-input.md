---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cdb0d48e628629b5f42da4e9efee92a7ddf280233883b7b0fa7945957a87d6c
title: Procedure Plan Definition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-procedure-plan-definition-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-procedure-plan-definition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d0024022a2e4afb67bdcd10593c025be2aa37affb1321896aeebaa298c3f66c
products:
  - Revenue Cloud
---

# Procedure Plan Definition Input

Input representation of the details of a procedure plan definition.

## JSON Example

This example shows a sample request to create a procedure plan definition record by using the Procedure Plan Definitions (POST) API.


```nolang
  {
  "description": "Definition for Quote",
  "developerName": "Quote_Definition_Sample",
  "name": "Quote_Definition_Sample",
  "processType": "Default",
  "primaryObject": "BusinessHours",
  "procedurePlanDefinitionVersions": [
    {
      "active": false,
      "contextDefinition": "SalesTransactionContext__stdctx",
      "readContextMapping": "QuoteEntitiesMapping",
      "saveContextMapping": "QuoteEntitiesMapping",
      "effectiveFrom": "2024-07-15T10:15:30.000Z",
      "developerName": "Quote_Definition_V1",
      "rank": 1
    }
  ]
}
```

This example shows a sample request to update a procedure plan definition by using the Procedure Plan Definition By ID (PATCH) API.

**Note:** The properties that aren’t specified in the input are deleted when updating the record.


```nolang
{
  "description": "Default definition patch update",
  "developerName": "Quote_Definition",
  "name": "Quote_Definition",
  "primaryObject": "Quote",
  "recordId": "1FNxx0000004EsOGAU"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Description of the procedure plan definition.|Optional|62.0|
|`developer​Name`|String|Developer name of the procedure plan definition.|Required if you’re invoking the [Procedure Plan Definitions API (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/resources/connect-resources-get-procedure-plan-definition-records.md).|62.0|
|`name`|String|Name of the procedure plan definition.|Optional|62.0|
|`primary​Object`|String|Source object that’s used to create a procedure with rule-based criteria. This property value must be a valid object name and must be unique in the ProcedurePlanDefinition object.|Required if you’re invoking the [Procedure Plan Definitions API (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/resources/connect-resources-get-procedure-plan-definition-records.md) and if you’re creating a procedure with rule-based criteria.|62.0|
|`procedurePlan​Definition​Versions`|[Procedure Plan Definition Version Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-procedure-plan-definition-version-input.md)[]|List of versions of a procedure plan definition.|Required|62.0|
|`processType`|String|Specifies the business processes that need a procedure plan for each sObject and definition. Valid values are `Billing`, `DRO`, `DeepClone`, `ProductDiscovery`, or `Revenue Cloud`. These values can be used based on the available license. If unspecified, the value is set to `Default`.|Required|63.0|
|`recordId`|String|ID of the procedure plan definition record.|Required if you’re invoking the [Procedure Plan Definition By ID API (PATCH)](https://developer.salesforce.com/docs/revenue/revenue-management/resources/connect-resources-get-procedure-plan-definition-by-id.md).|62.0|
|`subType`|String|Specifies the vertical or cloud-specific subclassification for the procedure plan definition.|Optional|68.0|

