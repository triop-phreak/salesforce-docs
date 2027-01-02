---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b056ff490ebf16e26d0cacb1259e79931b4086f894ffd1872367960b34228b0f
title: Procedure Plan Evaluation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-procedure-plan-evaluation-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-procedure-plan-evaluation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 331884cd0cc42f001302111cf3f5136e01dcbbaba1d796a59d7ac6259489e2c0
products:
  - Revenue Cloud
---

# Procedure Plan Evaluation Input

Input representation of the details used to evaluate a procedure plan definition.

## JSON Example

This example shows a sample request to evaluate a procedure plan definition by using a primary object.


```nolang
  {
    "idList": ["a01DU000000BylcYAC"], 
    "evaluationDate": "2024-07-08T10:15:30.000Z",
    "processType": "Default", 
    "sectionType": ["PricingProcedure"], 
    "subSectionType": ["Revenue"] 
  }
```

This example shows a sample request to evaluate a procedure plan definition by using a definition name.


```nolang
  {
    "evaluationDate": "2024-07-08T10:15:30.000Z",
    "processType": "Default", 
    "sectionType": ["PricingProcedure"], 
    "subSectionType": ["Revenue"] 
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`evaluationDate`|String|Date when the evaluation is applicable. This property value must be within the date range when the procedure plan definition is effective.|Required|62.0|
|`idList`|String[]|List of record IDs of the procedure plan definitions to be evaluated.|Required only if you’re invoking the [Procedure Plan Evaluation By Object (POST) API](https://developer.salesforce.com/docs/revenue/revenue-management/resources/connect-resources-evaluate-procedure-plan-definition-by-object.md).|62.0|
|`processType`|String|Specifies the business processes that need a procedure plan for each sObject and definition. Valid values based on the available are `Billing`, `DRO`, `DeepClone`, `ProductDiscovery`, or `Revenue Cloud`. These values can be used based on the available license. If unspecified, the value is set to `Default`. If a procedure plan definition exist in the org with `processType` value as `null`, modify the value to `Default`.|Optional|63.0|
|`sectionType`|String[]|Name of section to be evaluated. Valid values are `PricingProcedure`, `ProductDiscoveryProcedure`, `ProductQualificationProcedure`, `PricingDiscoveryProcedure`, `DiscountSpreadServiceProcedure`, `RatingProcedure`, `Custom`, or `RatingDiscoveryProcedure`.|Optional|62.0|
|`subSectionType`|String[]|Name of subsection to be evaluated.|Optional|62.0|
|`subType`|String|Specifies the vertical or cloud-specific subclassification for the procedure plan definition.|Optional|68.0|

The combination of the `sectionType` and `subSectionType` property values must be unique for every procedure plan version.

