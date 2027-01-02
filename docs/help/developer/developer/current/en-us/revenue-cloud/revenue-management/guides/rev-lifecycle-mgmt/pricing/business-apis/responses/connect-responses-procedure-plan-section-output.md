---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 410d88983e0a0d8b8e3a8c4fed69a6d285c99b4bc4b711487935283a689f2e52
title: Procedure Plan Section
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-section-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-section-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0884f0761af879cf5ceab49362df5631fc3f34886a6128e42125bb1b6cbc33bc
products:
  - Revenue Cloud
---

# Procedure Plan Section

Output representation of the details of a procedure plan section.

## JSON Example


```nolang
                "procedurePlanSections": [
              {
                 "isInherited": false,
                 "isSuccess": true,
                 "procedurePlanOptions": [
                   {
                     "expressionSetApiName": "Revenue_Mgmt_Default_Pricing_Procedure",
                     "expressionSetDefinition": "9QAZ60000004ECOOA2",
                     "expressionSetLabel": "Revenue Management Default Pricing Procedure",
                     "isSuccess": true,
                     "logic": "1 AND 2 AND 3",
                     "primaryObject": "Account",
                     "priority": 1,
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
                        ],
                       "recordId": "1FYZ6000000000fOAA",
                       "saveContextMapping": "AssetToSalesTransactionMapping"
                        }
                        ],
                      "recordId": "1FRZ60000008OIAOA2",
                      "resolutionType": "RuleBased",
                      "sectionType": "PricingProcedure",
                      "sequence": 1,
                      "subSectionType": "PricingProcedure"
                    }
                ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Procedure Plan Generic Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-generic-error.md)[]|Details of the error encountered during the processing of the API request.|Small, 62.0|62.0|
|`isInherited`|Boolean|Indicates whether the procedure plan section is inherited from a template (`true`) or not (`false`).|Small, 62.0|62.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|
|`procedure​PlanOptions`|[Procedure Plan Option](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-option-output.md)[]|List of procedure plan options.|Small, 62.0|62.0|
|`recordId`|String|ID of the procedure plan option record.|Small, 62.0|62.0|
|`resolution​Type`|String|Type of resolution that’s used to filter the procedure.|Small, 62.0|62.0|
|`section​Type`|String|Type of section. Valid values are `PricingProcedure`, `ProductDiscoveryProcedure`, `ProductQualificationProcedure`, `PricingDiscoveryProcedure`, `DiscountSpreadServiceProcedure`, `RatingProcedure`, `Custom`, or `RatingDiscoveryProcedure`.|Small, 62.0|62.0|
|`sequence`|Integer|Sequence that’s followed for the processing of the procedures.|Small, 62.0|62.0|
|`subSection​Type`|String|Subsection that’s added to the procedure plan definition.|Small, 62.0|62.0|

