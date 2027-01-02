---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bb8984b5dd39d826152ab69e23b72c40a1f3c0c61f20934e1a5310f8a45c450
title: Create Order From Cart Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/invocable-actions/actions-obj-create-order-from-cart.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/actions-obj-create-order-from-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a30d64b99b4715a5b5139f4ef9b1098670e51136d66ff234f1878625314d4e84
products:
  - Industry Solutions
---

# Create Order From Cart Action

Create single order creation for all items present in the cart. An order is generated for the entire cart as a whole, rather than for individual cart items.

When the custom product name for an order line item has a value, the asset name is set to custom product name.

This action is available in API version 66.0 and later.

**note:** This is applicable for Consumer Sales for business-to-consumer (B2C).

## Special Access Rules

You need the CME B2C permission set to use this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v66.0/actions/standard/createOrderFromCart`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where, `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`cartId`|string|Required.<br/> Id of the cart.|
|`contextId`|string|Id of the context.|

**note:** : Both cartId and contextId are supported. At least one of these inputs must be provided. If both are supplied, cartId will take precedence.

## Outputs

|Output|Details|
|------|-------|
|`orderId`|**Description**: Id of the order created.|

## Example

- POST

    - : This sample request is for the Create or Update Asset From Order action.

      
      ```nolang
      {
      "inputs": [
      {
      "cartId": "0a6xx000000039BAAQ",
      "contextId" : "0000000c18tc17g001317718435006600be2539f29f441b2942012a67b8be0c4"
      }
      ]
      }
      ```

      This sample response is for the Create Order From Cart action.

      Without error sample response:

      
      ```nolang
      [
          {
        "errors": [],
        "orderId": "801xx000003GlM3AAK"
      }
      ```

      With error sample response:

      
      ```nolang
      {
      "errors": [
      {
      "errorMessage": "We couldn't create the order because the calculation status is invalid. Your Salesforce admin can help with that.",
      "referenceId": null,
      "statusCode": "INVALID_OPERATION"
      }
      ],
      "orderId": null
      }
      ```

