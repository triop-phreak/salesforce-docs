---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06a76432ff1f75c867ffd065350d27cef8625c341b35100291b129e17a500853
title: Get Product Details for Consumer Sales Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/invocable-actions/actions-obj-get-product-details-consu-sls.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/actions-obj-get-product-details-consu-sls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d9641f8fa9000eff4121952cd36a514381a2718e7e5ebf807ef68b1e73acc8a
products:
  - Industry Solutions
---

# Get Product Details for Consumer Sales Action

Retrieve product details for Consumer Sales.

This action is available in API version 68.0 and later.

**note:** This is applicable for Consumer Sales for business-to-consumer (B2C).

## Special Access Rules

You need the CME B2C permission set to use this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getProductDetailsConsuSls`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where, `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`productId`|string|Required.<br/> The ID of the product whose details are requested.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`productDetails`|string|The product details returned by the product details API, serialized as JSON.|
|`correlationId`|string|The correlation ID for the product details.|
|`contextId`|string|The ID of the sales transaction context associated with the product details response.|

## Example

- POST

    - : This sample request is for the Get Product Details for Consumer Sales action.

      
      ```nolang
      {
        "inputs": [
          {
            "productId": "01txx0000004CjrAAE"
          }
        ]
      }
      ```

      This sample response is for the Get Product Details for Consumer Sales action.

      
      ```nolang
      [
        {
          "actionName": "getProductDetailsConsuSls",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "productDetails": "{\"productId\":\"01txx0000004CjrAAE\",\"name\":\"Unlimited Wireless Plan\"}",
            "correlationId": "cme-pd-001",
            "contextId": "e055bb18-d4e8-41c3-881e-0132b9561708"
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

