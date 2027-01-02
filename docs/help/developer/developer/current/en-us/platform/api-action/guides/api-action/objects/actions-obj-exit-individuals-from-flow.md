---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96bbddc29eb3c1227f84c8321a12fa37b950ea825714a0a8551dba8097e1b45e
title: Exit Individuals from a Flow Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-exit-individuals-from-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-exit-individuals-from-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94373c7b2ed6294b8fece278e49d10e1896fab98c0bcf8c20669db4d401edd14
products:
  - Salesforce Platform
---

# Exit Individuals from a Flow Action

Remove individuals from a single segment-triggered, automation event-triggered, or on-demand flow. This action is available in API version 66.0 and later.

For example, a flow sends automated reminder emails to an individual to complete a purchase. To prevent redundant communications and maintain a personalized customer journey after the purchase is complete, use this action to remove the individual from the flow.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/custom/exitIndividualsFromFlow/flow_API_name`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`individualId`|string|Required. The ID of the individual data model object (DMO).|
|`flowVersionId`|string|The version ID of the flow from which the individual is removed. If this field isn't set, then the individual is exited from all running versions of the flow.|
|`description`|string|A description of the action, for example, the reason that the individual is removed from the flow.|

## Outputs

None

## Usage

**Sample Input**

```apex
{
  "inputs": [
    {
      "individualId": "003R000000ExAmPlE",
      "flowVersionId": "301R000000AbCdEfG",
      "description": "Customer completed purchase via external portal."
    }
  ]
}
```

