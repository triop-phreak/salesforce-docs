---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78f6cd9361f20cd1c8dff4ce3aabeae70c66b7ba8fbe201f7f592143a77cbfda
title: Procedure Plan Section Evaluation Runtime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-section-evaluation-runtime.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-section-evaluation-runtime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e803e01db15a6bd811a29dd67d8dc9082afc249014dc142b7cdd785424eadceb
products:
  - Revenue Cloud
---

# Procedure Plan Section Evaluation Runtime

Output representation of the results from the procedure plan evaluation.

## JSON Example


```nolang
                "procedurePlanSections": [
                    {
                        "expressionSetApiName": "pricingProcedure_usageType_3",
                        "expressionSetDefinitionId": "9QAZ60000004Ef6OAE",
                        "expressionSetLabel": "pricingProcedure_usageType_3",
                        "sectionType": "PricingProcedure",
                        "sequence": 1,
                        "subSectionType": "Section1",
                        "usageType": "DefaultPricing"
                    },
                    {
                        "expressionSetApiName": "productQualification_usageType_3",
                        "expressionSetDefinitionId": "9QAZ60000004EfFOAU",
                        "expressionSetLabel": "productQualification_usageType_3",
                        "sectionType": "ProductQualificationProcedure",
                        "sequence": 3,
                        "subSectionType": "Section2",
                        "usageType": "ProductQualification"
                    },
                    {
                        "expressionSetApiName": "rating_usageType_2",
                        "expressionSetDefinitionId": "9QAZ60000004EfHOAU",
                        "expressionSetLabel": "rating_usageType_2",
                        "sectionType": "RatingProcedure",
                        "sequence": 2,
                        "subSectionType": "Section3",
                        "usageType": "DefaultRating"
                    }
                ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`expression​SetApi​Name`|String|API name of the expression set.|Small, 62.0|62.0|
|`expressionSet​Definition​Id`|String|ID of the expression set definition.|Small, 62.0|62.0|
|`expression​SetLabel`|String|Label of the expression set.|Small, 62.0|62.0|
|`readContext​Mapping`|String|Mapping that’s used to read data from the mapped object and populate the context definition.|Small, 62.0|62.0|
|`saveContext​Mapping`|String|Mapping that’s used to save data from the context definition and populate the mapped object.|Small, 62.0|62.0|
|`sectionType`|String|Name of the evaluated section. Valid values are `PricingProcedure`, `ProductDiscoveryProcedure`, `ProductQualificationProcedure`, `PricingDiscoveryProcedure`, `DiscountSpreadServiceProcedure`, `RatingProcedure`, `Custom`, or `RatingDiscoveryProcedure`.|Small, 62.0|62.0|
|`sequence`|Integer|Sequence that’s followed for the processing of the procedures.|Small, 62.0|62.0|
|`subSection​Type`|String|Name of the evaluated subsection.|Small, 62.0|62.0|
|`usageType`|String|Usage type of the procedure.|Small, 62.0|62.0|

