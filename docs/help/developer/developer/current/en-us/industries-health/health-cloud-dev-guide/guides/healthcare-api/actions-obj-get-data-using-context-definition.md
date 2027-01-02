---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c3e7cb5fa300c09f6fc761158a393edf8066f9eb2dffe3129e9dd407fd1d79e
title: Get Data Using Context Definition Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-get-data-using-context-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-data-using-context-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76a9b41a1ec868cdb750a1eb3a910dc76fb6f44c2c404954638fa0165cd876a7
products:
  - Health
---

# Get Data Using Context Definition Action

Get data from a context service using a context definition and the associated context mapping.

This action is available in API version 64.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/custom/contextDataProvider/DefaultContextDataProvider`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: GET

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contextDefinitionName`|String|Required<br/>The API name of the context definition to get the data.|
|`contextMappingName`|String|The name of the context mapping that’s used to hydrate the data in the context definition. In the absence of a name, the default mapping name is used.|
|`contextNodeApiName`|String|The API name of the root context node if it isn't the same as the context object API name.|
|`contextNodesDataLimit`|Integer|The maximum number of records to retrieve.|
|`contextNodesSortFieldName`|String|The field name that’s used to sort the data.|
|`contextNodesSortIsAscending`|Boolean|The checkbox to sort the context nodes in ‌ascending order.|
|`contextRecordId`|String|Required<br/>The ID of the context record associated with the context object name that’s used to hydrate the data.|
|`contextObjectName`|String|Required<br/>The API name of the standard object or a Data Cloud object that’s associated with the root context node in the context mapping.|
|`timePeriodInWeeks`|Integer|The lookback period in weeks from the current date for fetching the data.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`contextData`|String|The data retrieved from a context service.|

## Example

**GET**

This sample request is for the Get Data using Context Definition action.


```nolang

{
  "inputs": [
    {
      "contextDefinitionName": "AccountOpportunity__stdctx",
      "contextMappingName": "AccountOpportunityMappings",
      "contextId": "02ixx0000005yLxxAI",
      "contextObjectName": "Account"
    }
  ]
}
```

This sample response is for the Get Data using Context Definition action.


```nolang

{
  "Account": [
    {
      "AccountName": "Acme",
      "Opportunity": [
        {
          "CreatedDate": "2025-01-20T00:00:00.000+0000",
          "ParentReference": "001xx00000pfHIsxxM",
          "OpportunityName": "Acme - 600 Widgets",
          "OpportunityStage": "Needs Analysis",
          "OpportunityCloseDate": "2023-01-03T00:00:00.000+0000"
        },
        {
          "CreatedDate": "2025-01-20T00:00:00.000+0000",
          "ParentReference": "001xx00000pfHIsxxM",
          "OpportunityName": "Acme - 1,200 Widgets",
          "OpportunityStage": "Value Proposition",
          "OpportunityCloseDate": "2022-11-07T00:00:00.000+0000"
        },
        {
          "CreatedDate": "2025-01-20T00:00:00.000+0000",
          "ParentReference": "001xx00000pfHIsxxM",
          "OpportunityName": "Acme - 200 Widgets",
          "OpportunityStage": "Prospecting",
          "OpportunityCloseDate": "2023-03-08T00:00:00.000+0000"
        }
      ]
    }
  ]
}
```

