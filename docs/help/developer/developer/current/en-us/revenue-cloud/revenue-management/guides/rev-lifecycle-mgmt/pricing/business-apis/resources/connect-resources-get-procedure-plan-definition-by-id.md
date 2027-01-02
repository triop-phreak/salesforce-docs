---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51da17e6635ef00b12823cacfdb6540c87ab93dea488d52462a087fa5e6567e2
title: Procedure Plan Definition By ID (GET, PATCH, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-get-procedure-plan-definition-by-id.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-procedure-plan-definition-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9377122e84d6568e7cd5ec86d4c512c45fe4aa94b07b28a4a8244c0f3ca48bf4
products:
  - Revenue Cloud
---

# Procedure Plan Definition By ID (GET, PATCH, DELETE)

Get, update, or delete a procedure plan definition record by using the record ID.

## Resource


```nolang
/connect/procedure-plan-definitions/{procedurePlanDefinitionId}
```

The `procedurePlanDefinitionId` property value is the ID or name of the procedure plan definition record to perform the request for.

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/procedure-plan-definitions/{1FNxx0000004EsOGAU}
```

## Available Version

62.0

## HTTP Methods

DELETE, GET, PATCH

You can delete a procedure plan definition only if it doesn’t include any active procedure plan version.

## Response Body for GET

[Procedure Plan Definition](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-procedure-plan-definition-output.md)

## Request Body for PATCH

**JSON Example**

This example shows a sample request to update a procedure plan definition by using the Procedure Plan Definition By ID (PATCH) API.


```nolang
{
  "description": "Default definition patch update",
  "developerName": "Quote_Definition",
  "name": "Quote_Definition",
  "primaryObject": "Quote",
  "recordId": "1FNxx0000004EsOGAU"
}
```

**Note:** The properties that aren’t specified in the input are deleted when updating the record.

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Description of the procedure plan definition.|Optional|62.0|
|`developer​Name`|String|Developer name of the procedure plan definition.|Required if you’re invoking the [Procedure Plan Definitions API (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-procedure-plan-definition-records.md).|62.0|
|`name`|String|Name of the procedure plan definition.|Optional|62.0|
|`primary​Object`|String|Source object that’s used to create a procedure with rule-based criteria. This property value must be a valid object name and must be unique in the ProcedurePlanDefinition object.|Required if you’re invoking the [Procedure Plan Definitions API (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-procedure-plan-definition-records.md) and if you’re creating a procedure with rule-based criteria.|62.0|
|`procedurePlan​Definition​Versions`|[Procedure Plan Definition Version Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-procedure-plan-definition-version-input.md)[]|List of versions of a procedure plan definition.|Required|62.0|
|`processType`|String|Specifies the business processes that need a procedure plan for each sObject and definition. Valid values are `Billing`, `DRO`, `DeepClone`, `ProductDiscovery`, or `Revenue Cloud`. These values can be used based on the available license. If unspecified, the value is set to `Default`.|Required|63.0|
|`recordId`|String|ID of the procedure plan definition record.|Required if you’re invoking the [Procedure Plan Definition By ID API (PATCH)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-procedure-plan-definition-by-id.md).|62.0|
|`subType`|String|Specifies the vertical or cloud-specific subclassification for the procedure plan definition.|Optional|68.0|

## Response Body for PATCH

[Procedure Plan Definition](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-procedure-plan-definition-output.md)

