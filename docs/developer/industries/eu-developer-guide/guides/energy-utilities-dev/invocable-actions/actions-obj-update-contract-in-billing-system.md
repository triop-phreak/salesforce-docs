---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 216f601b4bd370928a8c3bc340ead328e551b347c56351221c653b060745c80c
title: Update Contract in Billing System Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-update-contract-in-billing-system.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-update-contract-in-billing-system.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94604a911d6b9e7d9815fa8f4696fdea797eecc36e8877881941793f1b339150
products:
  - Energy and Utilities
---

# Update Contract in Billing System Action

Update contract status, end date, or status reason in an external billing system for service change or termination scenarios.

This action is available in API version 60.0 and later.

## Special Access Rules

The Update Contract in Billing System action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. The org must have an external billing system integration configured.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/updateContractInBillingSystem`

**Formats:** JSON, XML

**HTTP Methods:** PATCH

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`updateContractParams`|Object[]|Required.<br/> List of contract update parameters. Maximum of 50 items. Each item contains these fields.<br/> **`externalContractId` (string, required)**: External contract identifier.<br/> **`endDate` (date, optional)**: New contract end date.<br/> **`status` (string, optional)**: New contract status.<br/> **`statusReason` (string, optional)**: Reason for the status change.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`message`|string|Success message returned by the external billing system.|
|`success`|string|Success description returned by the external billing system.|

## Example

- PATCH

    - : This sample request is for the Update Contract in Billing System action.

      
      ```nolang
      {
        "inputs": [
          {
            "updateContractParams": [
              {
                "externalContractId": "CTR-100234",
                "endDate": "2026-12-31",
                "status": "Cancelled",
                "statusReason": "Customer moved out"
              }
            ]
          }
        ]
      }
      ```

      This sample response is for the Update Contract in Billing System action.

      
      ```nolang
      [
        {
          "actionName": "updateContractInBillingSystem",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "success": "true",
            "message": "Contract updated successfully"
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

