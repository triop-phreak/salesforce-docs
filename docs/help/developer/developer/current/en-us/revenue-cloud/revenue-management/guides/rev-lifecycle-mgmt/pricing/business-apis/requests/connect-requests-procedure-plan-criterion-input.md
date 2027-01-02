---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d8c4e846b00adf87f4e1eeeb90b005ca330fb9a42a99ac95df38f7e0eeb373f
title: Procedure Plan Criterion Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-procedure-plan-criterion-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-procedure-plan-criterion-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 426fb05b429f26d73120aef1cf0474af80b4bb8570299c4f9f7ea625741cc2d2
products:
  - Revenue Cloud
---

# Procedure Plan Criterion Input

Input representation of the details of a procedure plan criterion.

## JSON Example


```nolang
         "procedurePlanCriterion": [
            {
              "conditionSequence": 1,
              "fieldObject": "BillingCountry",
              "fieldPath": "BillingCountry",
              "literalValue": "test",
              "operator": "Equals",
              "dataType": "Text"
            },
            {
              "conditionSequence": 2,
              "fieldObject": "BillingPostalCode",
              "fieldPath": "BillingPostalCode",
              "literalValue": "sample",
              "operator": "Equals",
              "dataType": "Text"
            },
            {
              "conditionSequence": 3,
              "fieldObject": "LastActivityDate",
              "fieldPath": "LastActivityDate",
              "literalValue": "2024-07-14",
              "operator": "LessThan",
              "dataType": "Date"
            }
          ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`condition​Sequence`|Integer|Sequence to be followed to process the conditions defined in the procedure plan option. This property value must be unique within a procedure plan option.|Required|62.0|
|`dataType`|String|Data type of the field from the selected object.|Required|62.0|
|`field​Object`|String|Value of the object field that’s used to resolve the procedure plan option. This property value must belong to the primary object that’s associated with the procedure plan definition, at a maximum two levels up in the hierarchy.|Required|62.0|
|`fieldPath`|String|Path of the field that’s used in a procedure in relation to the object that the field belongs to. The field path must end with the object field that’s associated with the procedure plan criterion.|Required|62.0|
|`literal​Value`|String|User-defined value that’s compared to the value of the sObject field value.|Optional|62.0|
|`operator`|String|Operator that’s used by the procedure plan criterion.|Required|62.0|
|`recordId`|String|ID of the procedure plan criterion record.|Required|62.0|

