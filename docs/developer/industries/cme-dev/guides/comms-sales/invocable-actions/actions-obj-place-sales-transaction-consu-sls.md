---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 640bef47218b8382595e3af6b3917423ed43142df6017a00641ff0ed9fd4833d
title: Place Sales Transaction for Consumer Sales Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/invocable-actions/actions-obj-place-sales-transaction-consu-sls.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/actions-obj-place-sales-transaction-consu-sls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae2c973b8108e32b0c57829fbdc7d63fe6f05c502aec5e1b3f4b20d71784d66b
products:
  - Industry Solutions
---

# Place Sales Transaction for Consumer Sales Action

Place a sales transaction for Consumer Sales by submitting orders with validated cart contents and delivery information.

This action is available in API version 68.0 and later.

**note:** This is applicable for Consumer Sales for business-to-consumer (B2C).

## Special Access Rules

You need the CME B2C permission set to use this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/placeSalesTransactionConsuSls`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where, `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordsGraph`|Apex|Required.<br/> An Apex Graph record that contains the records to place as a sales transaction.|
|`configurationOptions`|Apex|Optional.<br/> Options that control configuration behavior during the sales transaction.|
|`contextInfoDetails`|Apex|Optional.<br/> An Apex ContextInfo record that contains the sales transaction context details.|
|`catalogRatesPref`|string|Optional.<br/> The preference for fetching catalog rates during the sales transaction.|
|`pricingPref`|string|Optional.<br/> The preference for calculating pricing during the sales transaction.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`salesTransactionId`|string|The ID of the sales transaction that was placed.|
|`trackerId`|string|The tracker ID of the sales transaction.|
|`statusUrl`|string|The URL to check the status of the sales transaction.|
|`isSuccess`|boolean|Indicates whether the sales transaction was executed.|
|`contextDetails`|Apex|An Apex ContextDetails record that contains the sales transaction context details.|
|`errorMessages`|Apex[]|The list of error messages encountered while placing the sales transaction.|

## Example

- POST

    - : This sample request is for the Place Sales Transaction for Consumer Sales action.

      
      ```nolang
      {
        "inputs": [
          {
            "pricingPref": "System",
            "catalogRatesPref": "Skip",
            "contextInfoDetails": {
              "contextId": "e055bb18-d4e8-41c3-881e-0132b9561708"
            },
            "recordsGraph": {
              "graphId": "createQuote",
              "records": [
                {
                  "referenceId": "refQuote",
                  "record": {
                    "attributes": {
                      "method": "POST",
                      "type": "Quote"
                    },
                    "Name": "Quote_Acme",
                    "Pricebook2Id": "01sDU000000JvhbYAC"
                  }
                }
              ]
            }
          }
        ]
      }
      ```

      This sample response is for the Place Sales Transaction for Consumer Sales action.

      
      ```nolang
      [
        {
          "actionName": "placeSalesTransactionConsuSls",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "salesTransactionId": "0Q0xx0000004CNYCA2",
            "trackerId": null,
            "statusUrl": null,
            "isSuccess": true,
            "contextDetails": {
              "contextId": "e055bb18-d4e8-41c3-881e-0132b9561708"
            },
            "errorMessages": []
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

