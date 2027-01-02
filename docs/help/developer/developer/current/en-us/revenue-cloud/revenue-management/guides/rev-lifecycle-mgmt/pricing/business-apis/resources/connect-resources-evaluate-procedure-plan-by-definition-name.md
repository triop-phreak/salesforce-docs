---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b50f4eb67033eede2c0c6e8b43f64cd0677ec7b9b096ffe215c838d1d2adfbcc
title: Procedure Plan Evaluation By Definition Name (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-evaluate-procedure-plan-by-definition-name.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-evaluate-procedure-plan-by-definition-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05a90b9a7ed18ddb155850a7286001b755487409339fa2a448176c99167bb7e6
products:
  - Revenue Cloud
---

# Procedure Plan Evaluation By Definition Name (POST)

Evaluate a procedure plan definition based on the name of a definition to check for prerequisites such as usage type and context mapping details.

## Resource


```nolang
/connect/procedure-plan-definitions/evaluate/{procedurePlanDefinitionName}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com​/services/data​/v68.0/connect/procedure-plan-definitions​/evaluate/{Sample_Definition}
```

## Available Version

62.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

This example shows a sample request to evaluate a procedure plan definition by using a definition name.


```nolang
  {
    "evaluationDate": "2024-07-08T10:15:30.000Z",
    "processType": "Default", 
    "sectionType": ["PricingProcedure"], 
    "subSectionType": ["Revenue"] 
  }
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`evaluationDate`|String|Date when the evaluation is applicable. This property value must be within the date range when the procedure plan definition is effective.|Required|62.0|
|`idList`|String[]|List of record IDs of the procedure plan definitions to be evaluated.|Required only if you’re invoking the [Procedure Plan Evaluation By Object (POST) API](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-evaluate-procedure-plan-definition-by-object.md).|62.0|
|`processType`|String|Specifies the business processes that need a procedure plan for each sObject and definition. Valid values based on the available are `Billing`, `DRO`, `DeepClone`, `ProductDiscovery`, or `Revenue Cloud`. These values can be used based on the available license. If unspecified, the value is set to `Default`. If a procedure plan definition exist in the org with `processType` value as `null`, modify the value to `Default`.|Optional|63.0|
|`sectionType`|String[]|Name of section to be evaluated. Valid values are `PricingProcedure`, `ProductDiscoveryProcedure`, `ProductQualificationProcedure`, `PricingDiscoveryProcedure`, `DiscountSpreadServiceProcedure`, `RatingProcedure`, `Custom`, or `RatingDiscoveryProcedure`.|Optional|62.0|
|`subSectionType`|String[]|Name of subsection to be evaluated.|Optional|62.0|
|`subType`|String|Specifies the vertical or cloud-specific subclassification for the procedure plan definition.|Optional|68.0|

The combination of the `sectionType` and `subSectionType` property values must be unique for every procedure plan version.

## Response Body for POST

[Procedure Plan Evaluation Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-procedure-plan-evaluation-response.md)

