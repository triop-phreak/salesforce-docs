---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32ca6e173773ee05e8588b75cc45cd9184e414f117551aacbda403c93a9444bb
title: Create Integration Plan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-actions-create-integration-plan.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-actions-create-integration-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34bb87ce5a7c43347c040d9f76dbd1751a451c316e74a1134b670f1993a5259b
products:
  - Financial Services
---

# Create Integration Plan

Creates an integration plan record based on an object by using Expression Sets to make decisions and Dynamic Fulfillment Orchestration to create related object records.

This action is available in API version 60.0 and later for users with a Financial Services Cloud license.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createIntegrationPlan`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contextDefinitionName`|string|Required. Name of the Context Definition record to build the context data for. Available in API version 61.0 and later.|
|`contextMappingName`|string|Required. Name of the Context Mapping record used to build the context. Available in API version 61.0 and later.|
|`isTaggedData`|boolean|Indicates if the key in the data is a tagged key (`true`) or not (`false`). The default value is `false`. Available in API version 61.0 and later.|
|`contextData`|string|JSON data of the context data record. Available in API version 61.0 and later.|
|`expressionSetName`|string|API name of the expression set that identifies eligible integrations and their dependencies.|
|`anchorRecordId`|ID|ID of the record that supplies any expression set input parameters missing from contextId.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`integrationPlanId`| |ID of the integration plan, which includes each callout step and step dependency.|

## Example

This example shows a sample input for the Create Integration Plan action.


```nolang
{
  "inputs": [
    {
      "contextDefinitionName": "Home Loan Application Context",
      "contextMappingName": "Home Loan Application Context Mapping",
      "isTaggedData": false,
      "contextData": {"{\"businessObjectType\": \"Application Form\",\"id\":\"13XSM0000000TjZxxU\"}"},
      "expressionSetName": "HomeLoanIntegrationsES",
      "anchorRecordId": "13XSM0000000TjZxxU"
    }
  ]
}
```

This example shows a sample output for the Create Integration Plan action.


```nolang
{
  "actionName": "createIntegrationPlan",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "integrationPlanId": "13VSB000000IsYD2A0"
  },
  "version": 1
}
```

