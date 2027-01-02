---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb31a094a486c4ede0ae0e7f309869748fd5cee2360610ce40e077d6c07c4139
title: Start Service Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-start-service.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-start-service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b02d5cb50c9c57d96431bd5e8e7f6851661663bd664b2f263e7e9aa1fe18d4fa
products:
  - Energy and Utilities
---

# Start Service Action

Initiate utility service by creating energy service agreements in an external billing system for specified service points and products.

This action is available in API version 60.0 and later.

## Special Access Rules

The Start Service action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/startService`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|string|Required.<br/> ID of the account for which service is being started.|
|`billingAccountId`|string|Required.<br/> ID of the billing account associated with the service.|
|`premisesId`|string|Required.<br/> ID of the premises or location where service is started.|
|`startDate`|date|Required.<br/> Date on which the service starts.|
|`servicePointProductMapping`|array[]|Required.<br/> List of mappings between service points and the products associated with each service point. Maximum of 50 items.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`energyServiceAgreements`|SObject array[]|List of `EnergyServiceAgreement` records created by the action. Maximum of 50 items.|

## Example

- POST

    - : This sample request is for the Start Service action.

      
      ```nolang
      {
        "inputs": [
          {
            "accountId": "001xx000003DGb2AAG",
            "billingAccountId": "15ixx0000004CjrAAE",
            "premisesId": "131xx0000004CklAAE",
            "startDate": "2026-07-01",
            "servicePointProductMapping": [
              {
                "servicePointId": "0sSxx0000004CmqAAE",
                "productId": "01txx0000006i8XAAU"
              }
            ]
          }
        ]
      }
      ```

      This sample response is for the Start Service action.

      
      ```nolang
      [
        {
          "actionName": "startService",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "energyServiceAgreements": [
              {
                "Id": "a0Bxx0000004CmqAAE",
                "Name": "ESA-00001234",
                "AccountId": "001xx000003DGb2AAG",
                "BillingAccountId": "15ixx0000004CjrAAE"
              }
            ]
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

