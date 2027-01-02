---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca29db1528815d57ba8899925c3da25a54ba3c04099d6a202ab494306663e2fd
title: Calculate Recipient Prices Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-calculate-recipient-prices.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-calculate-recipient-prices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52c5f82429dd5a0bd348d5900ec0812a42abbff5681848f37bc5da9735be36a3
products:
  - Energy and Utilities
---

# Calculate Recipient Prices Action

Calculate the price for each recipient in a bundle quote line item linked to a quote recipient group and enqueue an asynchronous pricing job.

This action is available in API version 68.0 and later.

## Special Access Rules

The Calculate Recipient Prices action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/calculateRecipientPrices`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`bundleQuoteLineItemId`|string|Required.<br/> The ID of the bundle quote line item record to calculate recipient pricing for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`jobTrackerId`|string|The ID of the job tracker record generated for the enqueued asynchronous calculation job.|

## Example

- POST

    - : This sample request is for the Calculate Recipient Prices action.

      
      ```nolang
      {
        "inputs": [
          {
            "bundleQuoteLineItemId": "0QL000000000001AAA"
          }
        ]
      }
      ```

      This sample response is for the Calculate Recipient Prices action.

      
      ```nolang
      [
        {
          "actionName": "calculateRecipientPrices",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "jobTrackerId": "0tTxx0000004CjsAAE"
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

