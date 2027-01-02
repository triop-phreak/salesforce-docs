---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 804cb70451ac86d1c5f231ec4432cb697cfd18b6cc396fd55754dbc4099779c1
title: Run Integration Plan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-actions-run-integration-plan.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-actions-run-integration-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b85b91ee807f1fbb0fbe476647eae33234a2b91e6a4a922f1d06f2cfb4a0095e
products:
  - Financial Services
---

# Run Integration Plan

Triggers an integration plan using Dynamic Fulfillment Orchestration, which ensures each callout happens at the right time by queuing it alongside its dependent steps.

This action is available in API version 60.0 and later for users with a Financial Services Cloud license.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/runIntegrationPlan`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contextId`|ID|ID of the [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5) which references the record ID that supplies expression set input parameters. Recommended record objects are Applicant, ApplicationForm, and PartyProfile.|
|`integrationPlanId`| |ID of the integration plan, which includes each callout step and step dependency.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`status`| |Status of the integration plan’s progress. Valid values are Running, Not Started, Failed.|

## Example

JSON Request Body


```nolang
{
  "inputs": {
    "integrationPlanId" : "13VSB000000IsYD2A0"
  }
}
```

JSON Response Body


```nolang
{
  "actionName": "runIntegrationPlan",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "status": "SUCCESS"
  },
  "version": 1
}
```

