---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20ba43eb7307ee20a5b3100ad653a2b51f0605a2a7b29efeee87f7521b411507
title: Get External Prices Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-get-external-prices.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-external-prices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9340aa687fc3d9d37dd7cba23ef96b690ac5bfea73d82dee3b4b0cb9d968dba
products:
  - Energy and Utilities
---

# Get External Prices Action

Retrieve the real-time pricing breakdown from an external pricing service for a specific quote line item and its recipients.

This action is available in API version 68.0 and later.

## Special Access Rules

The Get External Prices action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. Invoke this action with a clean transaction because the action performs an external callout.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getExternalPrices`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`quoteLineItemId`|string|Required.<br/> The ID of the parent quote line item to get pricing details for.|
|`namedCredentialName`|string|Optional.<br/> The name of the named credential to use for the external service endpoint callout instead of the default standard credential.|
|`correlationId`|string|Optional.<br/> A unique string used as an idempotency key to prevent duplicate service requests. If omitted, the system generates a value automatically.|
|`timeoutMsOverride`|int|Optional.<br/> The maximum timeout, in milliseconds, to wait for the external pricing service before failing.|
|`partialFailureMode`|string|Optional.<br/> The error-handling execution mode that determines whether the action terminates or continues if a partial processing error occurs.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|boolean|Indicates whether the overall execution path and pricing data resolution completed successfully.|
|`errorCode`|string|The stable error code string that identifies the root cause of the action invocation failure.|
|`errorMessage`|string|The detailed message that explains the root validation or connection problem encountered during runtime.|
|`correlationId`|string|The correlation tracking ID passed back by the external pricing service endpoint.|
|`currencyKey`|string|The standard currency value key indicating the denomination used for output amount fields.|
|`recipientPricingResultsList`|Apex[]|The list of structured Apex records representing the per-recipient pricing results. Each item contains these fields.<br/> **`recipientId` (string)**: ID of the recipient.<br/> **`status` (string)**: Result status, such as `SUCCESS` or `FAILED`.<br/> **`responseMode` (string)**: Response mode, such as `INLINE` or `DEFERRED`.<br/> **`amountValue` (number)**: Priced amount. Returned for inline results.<br/> **`amountCurrency` (string)**: Currency of the priced amount. Returned for inline results.<br/> **`lineItemPrices` (object[])**: Per-line-item price breakdown. Returned for inline results.<br/> **`trackerId` (string)**: Tracker ID for deferred results.<br/> **`webhookCallbackUrl` (string)**: Optional webhook callback URL for deferred results.<br/> **`expectedReadyAt` (string)**: Optional timestamp when deferred results are expected to be ready.<br/> **`pricingDetailsJson` (string)**: JSON string of additional pricing details.|

## Example

- POST

    - : This sample request is for the Get External Prices action.

      
      ```nolang
      {
        "inputs": [
          {
            "quoteLineItemId": "0QL000000000001AAA",
            "namedCredentialName": "ExternalPricing",
            "correlationId": "0Q0000000000001AAA:0QL000000000001AAA",
            "timeoutMsOverride": 5000,
            "partialFailureMode": "CONTINUE"
          }
        ]
      }
      ```

      This sample response is for the Get External Prices action.

      
      ```nolang
      [
        {
          "actionName": "getExternalPrices",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "isSuccess": true,
            "errorCode": null,
            "errorMessage": null,
            "correlationId": "0Q0000000000001AAA:0QL000000000001AAA",
            "currencyKey": "USD",
            "recipientPricingResultsList": [
              {
                "recipientId": "18O000000000001AAA",
                "status": "SUCCESS",
                "responseMode": "INLINE",
                "amountValue": 142.75,
                "amountCurrency": "USD",
                "lineItemPrices": [],
                "pricingDetailsJson": "{}"
              }
            ]
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

