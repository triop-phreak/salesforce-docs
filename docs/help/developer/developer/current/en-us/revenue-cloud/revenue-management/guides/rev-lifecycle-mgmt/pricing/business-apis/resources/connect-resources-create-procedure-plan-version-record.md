---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79c3cd2a068af34b6f1a72aa5a72b939b9858e82a59e937e656438e8ded8822c
title: Procedure Plan Version (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-create-procedure-plan-version-record.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-create-procedure-plan-version-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e61f095e2dfbb6c5e8bf80df616f83670c7991ba56d12cdff543e3765580fe05
products:
  - Revenue Cloud
---

# Procedure Plan Version (POST)

Create records of a procedure plan version with details.

## Resource


```nolang
/connect/procedure-plan-definitions/{procedurePlanDefinitionId}/version
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com​/services/data​/v68.0/connect/​procedure-plan-definitions​/{1FNxx0000004EsOGAU}/​version
```

## Available Version

62.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "active": false,
  "developerName": "sample_version_input",
  "effectiveFrom": "2024-07-09T00:00:00.000Z",
  "contextDefinition": "SalesTransactionContext__stdctx",
  "procedurePlanSections": [
    {
      "isInherited": false,
      "procedurePlanOptions": [
        {
          "saveContextMapping": "AssetToSalesTransactionMapping",
          "expressionSetDefinition": "9QAZ60000004ECOOA2",
          "expressionSetLabel": "Revenue_Default_Pricing_Procedure",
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
  ],
  "rank": 1,
  "readContextMapping": "ProductDiscoveryContextMapping",
  "saveContextMapping": "OrderEntitiesMapping"
}
```

**Note:** The properties that aren’t specified in the input are deleted when updating the record.

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`active`|Boolean|Indicates whether this procedure plan definition version is active (`true`) or not (`false`). You can’t edit or delete a procedure plan version that’s in the active state.|Required|62.0|
|`context​Definition`|String|Context definition that’s associated with the procedure plan definition version record.|Required|62.0|
|`developer​Name`|String|Unique developer name of the procedure plan definition version.|Required|62.0|
|`effective​From`|String|Date and time from when the procedure plan definition version comes into effect.|Required|62.0|
|`effective​To`|String|Date and time from when the procedure plan definition version is no longer in effect.|Required|62.0|
|`inherited​From`|String|Template this procedure plan definition version is created from.|This property is read-only.|62.0|
|`procedure​PlanSections`|[Procedure Plan Section Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-procedure-plan-section-input.md)[]|Procedure setup sections for a procedure plan definition. Each section enables the setup of a procedure type by using a rule-based criteria. Keep these considerations in mind when you modify this property. You can edit or delete a procedure plan section if it isn’t associated with an active procedure plan version or You can create a procedure plan section with rule-based resolution type if the primary object isn’t empty in the definition.|Required|62.0|
|`rank`|Integer|Current rank of the procedure plan definition version that’s used to decide the sequence of execution of a procedure plan definition version.|Required|62.0|
|`readContext​Mapping`|String|Mapping that’s used to read data from the mapped object and populate the context definition. This property value must be associated with a context definition.|Optional|62.0|
|`recordId`|String|ID of the procedure plan definition version record.|Required|62.0|
|`saveContext​Mapping`|String|Mapping that’s used to save data from the context definition and populate the mapped object. This property value must be associated with a context definition.|Optional|62.0|
|`status`|String|Status of the procedure plan definition version record.|Optional|62.0|

## Response Body for POST

[Procedure Plan Generic](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-procedure-plan-generic-output.md)

