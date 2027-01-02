---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 540ac7f3ed78bb4da6a4f0165352726bd5c7066d2273bd010a17156e369b99be
title: Create Contracts in Billing System Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-create-contracts-in-billing-system.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-contracts-in-billing-system.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a1ee3bcaba75ffbb3e38ce10c252430603e5c48d7d44545688c111eceb421f7
products:
  - Energy and Utilities
---

# Create Contracts in Billing System Action

Create contracts in an external billing system for multiple energy service agreements in a single batch operation.

This action is available in API version 60.0 and later.

## Special Access Rules

The Create Contracts in Billing System action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. The org must have an external billing system integration configured.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/createContractsInBillingSystem`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`energyServiceAgreementIds`|string array[]|Required.<br/> IDs of the energy service agreements for which contracts are created in the external billing system. Maximum of 50 items.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|boolean|Indicates whether all contracts were successfully created in the external billing system.|

## Example

- POST

    - : This sample request is for the Create Contracts in Billing System action.

      
      ```nolang
      {
        "inputs": [
          {
            "energyServiceAgreementIds": [
              "a0Bxx0000004CmqAAE",
              "a0Bxx0000004CmrAAE"
            ]
          }
        ]
      }
      ```

      This sample response is for the Create Contracts in Billing System action.

      
      ```nolang
      [
        {
          "actionName": "createContractsInBillingSystem",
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

