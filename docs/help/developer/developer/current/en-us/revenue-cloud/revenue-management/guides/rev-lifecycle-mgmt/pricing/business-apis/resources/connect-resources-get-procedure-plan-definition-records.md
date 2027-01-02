---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72c7043ba27a4167c677fd8b446c499800eb367d0af9835ba09c77115dd07aa6
title: Procedure Plan Definitions (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-get-procedure-plan-definition-records.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-procedure-plan-definition-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fadd3d1be9fc565504f86d0a82c4bcf7b4c8f8b95ea649a4f7315656126c0fac
products:
  - Revenue Cloud
---

# Procedure Plan Definitions (GET, POST)

Get the records of procedure plan definitions. Additionally, create a record of a procedure plan definition.

## Resource


```nolang
/connect/procedure-plan-definitions
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com​/services/data​/v68.0/connect/​procedure-plan-definitions?​isTemplate=true
```

## Available Version

62.0

## HTTP Methods

GET, POST

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`isTemplate`|Boolean|Indicates whether to return a list of file-based definitions (`true`) or not (`false`). This API request returns a list of database-based definitions, by default.|Optional|62.0|

## Response Body for GET

[Procedure Plan Definitions](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-procedure-plan-definitions-output.md)

## Request Body for POST

**JSON Example**

This example shows a sample request to create a procedure plan definition record by using the Procedure Plan Definitions (POST) API.


```nolang
  {
  "description": "Definition for Quote",
  "developerName": "Quote_Definition_Sample",
  "name": "Quote_Definition_Sample",
  "processType": "Default",
  "primaryObject": "BusinessHours",
  "procedurePlanDefinitionVersions": [
    {
      "active": false,
      "contextDefinition": "SalesTransactionContext__stdctx",
      "readContextMapping": "QuoteEntitiesMapping",
      "saveContextMapping": "QuoteEntitiesMapping",
      "effectiveFrom": "2024-07-15T10:15:30.000Z",
      "developerName": "Quote_Definition_V1",
      "rank": 1
    }
  ]
}
```

## Response Body for POST

[Procedure Plan Generic](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-procedure-plan-generic-output.md)

