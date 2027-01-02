---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27410ddba73095992ebe2c1e710aafacc269161e026a28beffec1724255e021a
title: Sales Transaction Async Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-place-sales-transaction-async-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-sales-transaction-async-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9cb6685a05b981d476dc20f7129259211a633159e7250d61d434388d6e7a210
products:
  - Revenue Cloud
---

# Sales Transaction Async Error

Output representation of the details of errors encountered during the async processing of the Place Sales Transaction API request.

## JSON Example


```nolang
{
  "errors": [
    {
      "errorCode": "FIELD_CUSTOM_VALIDATION_EXCEPTION",
      "message": "Quantity cannot exceed 10",
      "referenceId": "refQuoteLineItem2"
    }
  ],
  "jobStatus": "Completed",
  "retryablePayload": {
    "pricingPref": "System",
    "configurationPref": {
      "configurationMethod": "System",
      "configurationOptions": {
        "validateProductCatalog": true,
        "validateAmendRenewCancel": true,
        "executeConfigurationRules": true,
        "addDefaultConfiguration": true
      }
    },
    "graph": {
      "graphId": "1",
      "records": [
        {
          "referenceId": "refQuoteLineItem2",
          "record": {
            "attributes": {
              "type": "QuoteLineItem",
              "method": "POST"
            },
            "QuoteId": "000xx0000004CNYCA2",
            "PricebookEntryId": "01uxx0000009CL2",
            "Product2Id": "01txx0000006uu2",
            "Quantity": 15,
            "UnitPrice": 100
          }
        },
        {
          "referenceId": "refQuoteLineItem3",
          "record": {
            "attributes": {
              "type": "QuoteLineItem",
              "method": "POST"
            },
            "QuoteId": "000xx0000004CNYCA2",
            "PricebookEntryId": "01uxx0000009CL3",
            "Product2Id": "01txx0000006uu3",
            "Quantity": 20,
            "UnitPrice": 100
          }
        },
        {
          "referenceId": "refQuoteLinePriceAdjustment1",
          "record": {
            "attributes": {
              "type": "QuoteLinePriceAdjustment",
              "method": "POST"
            },
            "QuoteLineItemId": "@{refQuoteLineItem3.id}",
            "Name": "Some Promo",
            "Amount": -25
          }
        }
      ]
    }
  },
  "rolledBackReferenceIds": [
    "refQuoteLineItem3",
    "refQuoteLinePriceAdjustment1"
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Place Sales Transaction Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-sales-transaction-error-response.md)[]|List of async errors from Place Sales Transaction API. The details include a reference ID for the failed subrequest, an error code, and a detailed message.|Small, 66.0|66.0|
|`jobStatus`|String|Status of the async tracker ID. Error results are returned after the job is in a `Completed` status.|Small, 66.0|66.0|
|`retryablePayload`|[Sales Transaction Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-place-sales-transaction-input.md)|Subset of the original Place Sales Transaction API payload errors that can be used for retry attempts. Reference IDs that are saved are replaced by their corresponding record IDs.This property is included in the response only when the `includeRetryablePayload` query parameter is set to `true`.|Small, 66.0|66.0|
|`rolledBack​ReferenceIds`|String[]|List of rolled-back reference IDs for subrequests due to failure of a subrequest in the same transaction.|Small, 66.0|66.0|

