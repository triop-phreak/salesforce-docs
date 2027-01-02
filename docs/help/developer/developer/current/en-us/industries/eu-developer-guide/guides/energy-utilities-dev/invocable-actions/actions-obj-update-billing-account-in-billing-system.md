---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd2ea395a71d516d47d9aa6cf6ee69a1b8e7f23f5d5509fe80e8f701a5b47fe
title: Update Billing Account in Billing System Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-update-billing-account-in-billing-system.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-update-billing-account-in-billing-system.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33ce1d6a46d38fa820900aed831e027a9fcaa892a8aad8ac4e85e9cfb90ce8ba
products:
  - Energy and Utilities
---

# Update Billing Account in Billing System Action

Update an existing billing account in an external billing system with current field values from Salesforce.

This action is available in API version 60.0 and later.

## Special Access Rules

The Update Billing Account in Billing System action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. The org must have an external billing system integration configured.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/updateBillAcctInBillSystem`

**Formats:** JSON, XML

**HTTP Methods:** PATCH

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`billingAccountId`|string|Required.<br/> ID of the Salesforce billing account record to update in the external billing system.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|boolean|Indicates whether the billing account was successfully updated in the external billing system.|

## Example

- PATCH

    - : This sample request is for the Update Billing Account in Billing System action.

      
      ```nolang
      {
        "inputs": [
          {
            "billingAccountId": "15ixx0000004CjrAAE"
          }
        ]
      }
      ```

      This sample response is for the Update Billing Account in Billing System action.

      
      ```nolang
      [
        {
          "actionName": "updateBillAcctInBillSystem",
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

