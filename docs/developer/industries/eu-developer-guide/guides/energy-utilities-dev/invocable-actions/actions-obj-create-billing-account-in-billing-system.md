---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d59a8b30af74eb7ee1de076aa3e02109de76d40d61fd6060ec98297fe63d4a4a
title: Create Billing Account in Billing System Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-create-billing-account-in-billing-system.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-billing-account-in-billing-system.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 532bb3b5d43d7f88d07be9516384c3ee515743b63ec003dd64ba766be091c8fe
products:
  - Energy and Utilities
---

# Create Billing Account in Billing System Action

Create a new billing account in an external billing system and update the Salesforce record with the external reference identifier.

This action is available in API version 60.0 and later.

## Special Access Rules

The Create Billing Account in Billing System action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. The org must have an external billing system integration configured.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/createBillAcctInBillSystem`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`billingAccountId`|string|Required.<br/> ID of the Salesforce billing account record to create in the external billing system.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|boolean|Indicates whether the billing account was successfully created in the external billing system.|

## Example

- POST

    - : This sample request is for the Create Billing Account in Billing System action.

      
      ```nolang
      {
        "inputs": [
          {
            "billingAccountId": "15ixx0000004CjrAAE"
          }
        ]
      }
      ```

      This sample response is for the Create Billing Account in Billing System action.

      
      ```nolang
      [
        {
          "actionName": "createBillAcctInBillSystem",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "isSuccess": true
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

