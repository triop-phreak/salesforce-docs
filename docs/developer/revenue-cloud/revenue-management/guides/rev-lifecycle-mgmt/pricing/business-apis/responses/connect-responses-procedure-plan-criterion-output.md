---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eeeb3b7c80da46c644164a3d16fba21356357f268f67253709faaba091e8c05f
title: Procedure Plan Criterion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-criterion-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-criterion-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 485877eff8a1cb32a195f468e573456d52e4754c9b18a86251b5abaf4ed21fe4
products:
  - Revenue Cloud
---

# Procedure Plan Criterion

Output representation of the details of a procedure plan criterion.

## JSON Example


```nolang
               "procedurePlanCriterion": [
                       {
                         "conditionSequence": 1,
                         "dataType": "Text",
                         "fieldObject": "BillingCountry",
                         "fieldPath": "BillingCountry",
                         "isSuccess": true,
                         "literalValue": "test",
                         "operator": "Equals",
                         "recordId": "1FiZ60000004C9cKAE"
                        },
                        {
                         "conditionSequence": 2,
                         "dataType": "Text",
                         "fieldObject": "BillingPostalCode",
                         "fieldPath": "BillingPostalCode",
                         "isSuccess": true,
                         "literalValue": "pramit",
                         "operator": "Equals",
                         "recordId": "1FiZ60000004C9dKAE"
                         },
                         {
                           "conditionSequence": 3,
                           "dataType": "Date",
                           "fieldObject": "LastActivityDate",
                           "fieldPath": "LastActivityDate",
                           "isSuccess": true,
                           "literalValue": "2024-07-14",
                           "operator": "LessThan",
                           "recordId": "1FiZ60000004C9eKAE"
                          }
                        ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`condition​Sequence`|Integer|Sequence to be followed to process the conditions defined in the procedure plan option.|Small, 62.0|62.0|
|`dataType`|String|Data type of the field from the selected object.|Small, 62.0|62.0|
|`error`|[Procedure Plan Generic Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-generic-error.md)[]|Details of the error encountered during the processing of the API request.|Small, 62.0|62.0|
|`fieldObject`|String|Value of the object field that’s used to resolve the procedure plan option.|Small, 62.0|62.0|
|`fieldPath`|String|Path of the field that’s used in a procedure in relation to the object that the field belongs to.|Small, 62.0|62.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|
|`literalValue`|String|User-defined value that’s compared to the value of the sObject field value.|Small, 62.0|62.0|
|`operator`|String|Operator that’s used by the procedure plan criterion.|Small, 62.0|62.0|
|`recordId`|String|ID of the procedure plan criterion record.|Small, 62.0|62.0|

