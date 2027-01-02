---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78d80a106cacebe10943a0381c4b065945de0cb05a8a8e641ddcd9bfc1688b0e
title: Procedure Plan Section Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-procedure-plan-section-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-procedure-plan-section-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f30509198805af37d8a891e7fc47c5aa7b753412e05ca4701b229c823637886
products:
  - Revenue Cloud
---

# Procedure Plan Section Input

Input representation of the details of a procedure plan section.

## JSON Example


```nolang
  "procedurePlanSections": [
    {
      "isInherited": false,
      "procedurePlanOptions": [
        {
          "saveContextMapping": "AssetToSalesTransactionMapping",
          "expressionSetDefinition": "9QAZ60000004ECOOA2",
          "expressionSetLabel": "Revenute_Default_Pricing_Procedure",
          "expressionSetApiName": "Revenue Default Pricing Procedure",
          "logic": "1 AND 2 AND 3",
          "priority": 1,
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
        }
      ],
      "resolutionType": "RuleBased",
      "sectionType": "PricingProcedure",
      "sequence": 1,
      "subSectionType": "PricingProcedure",
      "recordId": "1FRZ60000008OIAOA2"
    }
  ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`is​Inherited`|Boolean|Indicates whether the procedure plan section is inherited from a template (`true`) or not (`false`).|This property is read-only.|62.0|
|`procedurePlan​Options`|[Procedure Plan Option Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-procedure-plan-option-input.md)[]|List of procedure plan options that defines a group of criteria. You can edit or delete a procedure plan option only if it isn’t associated with an active procedure plan version.|Required|62.0|
|`recordId`|String|ID of the procedure plan section record.|Required|62.0|
|`resolution​Type`|String|Type of resolution used to filter the procedure. You can’t edit this property value if the procedure plan section includes a procedure plan option record.|Required|62.0|
|`section​Type`|String|Type of section. Valid values are `PricingProcedure`, `ProductDiscoveryProcedure`, `ProductQualificationProcedure`, `PricingDiscoveryProcedure`, `DiscountSpreadServiceProcedure`, `RatingProcedure`, `Custom`, or `RatingDiscoveryProcedure`.|Required|62.0|
|`sequence`|Integer|Sequence to be followed for the processing of the procedures. This property value must be greater than 0 and must be unique for a procedure plan section associated with a procedure plan version.|Required|62.0|
|`subSection​Type`|String|Procedure subsection added to the procedure plan definition.|Required|62.0|

