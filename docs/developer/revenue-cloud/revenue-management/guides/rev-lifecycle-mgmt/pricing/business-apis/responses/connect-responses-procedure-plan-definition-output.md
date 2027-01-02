---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34993af8d5f953001146b32d530598daf27b2be7ba7c113627245e892c1bd315
title: Procedure Plan Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-definition-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-definition-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d47ae2541a9f91ae75aefd92960037f79c128ca166b7b3fcd2af21235d17647
products:
  - Revenue Cloud
---

# Procedure Plan Definition

Output representation of the details of a single procedure plan definition.

## JSON Example

This example shows a sample response for the Procedure Plan Definition By ID (GET) request.


```nolang
       {
     "description": "Default Definition",
     "developerName": "Quote_Definition",
     "name": "Quote_Definition",
     "primaryObject": "Quote",
     "procedurePlanDefinitionVersions": [
     {
      "active": false,
      "contextDefinition": "11Oxx0000006PZ7EAM",
      "effectiveFrom": "2024-02-03T10:15:30.000Z",
      "effectiveTo": "2024-02-03T10:15:30.000Z",
      "readContextMapping": "MedicalHistoryMapping",
      "recordId": "1Cvxx0000004E1ACAU",
      "saveContextMapping": "MedicalHistoryMapping",
      "success": true,
      "processType": "Default"
    }
  ],
  "recordId": "1FNxx0000004GkWGAU",
  "processType": "Default",
  "success": true
}
```

This example shows a sample response for the Procedure Plan Definition By ID (PATCH) request.


```nolang
  {
  "procedurePlanDefinitionVersions":[],
  "recordId":"1FNDU00000000EX4AY",
  "processType": "Default",
  "success":true
  }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`description`|String|Description for the procedure plan definition.|Small, 62.0|62.0|
|`developer​Name`|String|Developer name of the procedure plan definition.|Small, 62.0|62.0|
|`error`|[Procedure Plan Generic Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-generic-error.md)[]|Details of the error encountered during the processing of the API request.|Small, 62.0|62.0|
|`name`|String|Name of the procedure plan definition.|Small, 62.0|62.0|
|`primary​Object`|String|Object that’s associated with the procedure plan definition.|Small, 62.0|62.0|
|`procedurePlan​Definition​Versions`|[Procedure Plan Definition Version](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-definition-version-output.md)[]|Details of the versions of a procedure plan definition.|Small, 62.0|62.0|
|`processType`|String|Business processes that's specified that requires a procedure plan for each sObject and definition.|Small, 63.0|63.0|
|`recordId`|String|ID of the procedure plan definition record.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|

