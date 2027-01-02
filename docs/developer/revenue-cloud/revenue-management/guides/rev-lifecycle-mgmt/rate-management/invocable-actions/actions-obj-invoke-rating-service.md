---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7619e932034446a37b37e21c0977c15f033f522677249bea972515afe665abc1
title: Invoke Rating Service Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/invocable-actions/actions-obj-invoke-rating-service.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-invoke-rating-service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40dbd4b615b4fa36bf84672841d296748635de7352ea549fae79385f5e2c78ec
products:
  - Revenue Cloud
---

# Invoke Rating Service Action

Invoke the rating service to rate the usage records.

The Invoke Rating Service action acts as a connector between batch management and the rating service. This action is available in API version 62.0 and later.

## Special Access Rules

The Invoke Rating Service action is available in Enterprise, Unlimited, and Developer Editions where Rate Management is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/invokeRatingService`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`attributeRateCardID`|string|ID of the rate card that’s used to define adjustments based on the attributes that impact the rate.|
|`baseRateCardID`|string|ID of the rate card that includes the base rate for the resource to be rated, based on its consumption.|
|`contextDefinitionId`|string|Required. ID of the context definition that’s used to create the context instance.|
|`contextMappingID`|string|ID of the context mapping that maps a standard object, context definition object, or any other input data source to the node that’s defined in the context definition.|
|`isSkipWaterfall`|boolean|Indicates whether to skip the generation of price waterfall data (`true`) or not (`false`).|
|`procedureName`|string|Name of the rating procedure that’s used to calculate the rates.|
|`recordID`|reference|Required. ID of the usage ratable summary record to be rated.|
|`tierRateCardID`|string|ID of the rate card that’s used to define adjustments for different tiers of a resource.|

## Outputs

None

## Example

**POST**

This example shows a sample request for the Invoke Rating Service action.


```nolang
{
  "inputs": [
    {
      "recordIDs": "56jSB000002Bn12CXC",
      "contextMappingId": "11jSB000002Bn13YAC",
      "contextDefinitionId": "11OSB0000000WSv2AM",
      "procedureName": "Invoke Rate",
      "isSkipWaterfall": false,
      "baseRateCardID": "11jSB000002Bn13YAC",
      "tierRateCardID": "fgjjSB0sdf987dsf",
      "attributeRateCardID": "asdfgh563034lk"
    }
  ]
}
```

This example shows a sample response for the Invoke Rating Service action.


```nolang
[
    {
        "actionName": "invokeRatingService",
        "errors": null,
        "isSuccess": true,
        "outputValues": {}
    }
]
```

