---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6a28c6a40a06bf32641b4c40aedf9655bccb1e999f884b6349c9586d8dbc347
title: Sync Quote to Opportunity Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/invocable-actions/actions-obj-sync-quote-opportunity.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-sync-quote-opportunity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a5a8f64d567ffd8c2f2cc54bae8593df725595e26134a26da3a18932b21549e
products:
  - Revenue Cloud
---

# Sync Quote to Opportunity Action

Sync quote line items to the matching opportunity line items so that forecasts stay up to date.

This action is available in API version 68.0 and later.

## Special Access Rules

The sync Quote to Opportunity action is available in Developer, Enterprise, and Unlimited Editions of Revenue Management.

To use this action in a flow or other automation, in Revenue Settings, turn on **Asynchronous Opportunity Sync**.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/syncQuoteOpportunity`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`quoteId`|string|Required. The ID of the quote record to sync with an opportunity. Specify only one quote ID.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`aotId`|string|The asynchronous operation tracker ID for monitoring the sync process.|
|`errorCode`|string|The error code when `isSuccess` is false. The value is null when the process is successful.|
|`errorMessage`|string|The error description when `isSuccess` is false. The error description is an empty string when the process is successful.|
|`isSuccess`|boolean|Indicates whether the sync completed successfully ( `true` ), or whether the validation failed or the asynchronous job couldn't be enqueued ( `false` ).|

## Example

**POST**

This sample request is for the Sync Quote to Opportunity action.


```nolang
{
  "inputs": [
    {
      "quoteId": "0Q0RO0000003LyU"
    }
  ]
}
```

This sample response is for the Sync Quote to Opportunity action.


```nolang
[
  {
    "actionName": "syncQuoteOpportunity",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "aotId": "16PLT0000028ltR2AQ",
      "errorCode": null,
      "errorMessage": "",
      "isSuccess": true
    }
  }
]
```

