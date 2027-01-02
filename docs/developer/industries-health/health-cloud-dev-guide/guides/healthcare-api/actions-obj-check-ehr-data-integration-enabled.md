---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 787981fad255d35be2fce7f38443a933212f29665956fda07b7d9152bc14427d
title: Check EHR Data Integration Enabled Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-check-ehr-data-integration-enabled.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-check-ehr-data-integration-enabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04762eefb8adaeab533f38cd0d9f02c61ec1b8d54c6263c18cabf3cd70fdabdc
products:
  - Health
---

# Check EHR Data Integration Enabled Action

Checks whether the setting to integrate external EHR data into patient summaries is enabled so the generative AI summary flows can determine whether to include that data.

This action is available in API version 69.0 and later.

You must have Health Cloud enabled to use this action.

The action returns `true` only when the Health Cloud license is enabled, the generative AI summaries and EHR feature gates are enabled, and the `GenAISummaryEHRData` preference is enabled. Otherwise, the action returns `false`. When EHR data integration is turned off, the action still runs and returns `false`, so a flow can branch on the result.

The action checks org settings only.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/checkEhrDataIntegrationEnabled`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

This action has no input parameters.

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isEhrDataIntegrationEnabled`|Boolean|A Boolean value that indicates whether the setting to integrate external EHR data into patient summaries is enabled. If `false`, the generative AI summary flows don't include EHR data in the summaries.|

## Example

**POST**

This sample request is for the Check EHR Data Integration Enabled action. The action has no input parameters.


```nolang
{
    "inputs": [
        {}
    ]
}
```

This sample response is for a successful call. `isEhrDataIntegrationEnabled` is `true` when the setting to integrate external EHR data into patient summaries is enabled.


```nolang
[
    {
        "actionName": "checkEhrDataIntegrationEnabled",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "isEhrDataIntegrationEnabled": true
        }
    }
]
```
