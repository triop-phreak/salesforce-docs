---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5e54c343479b3a8fd9dd2577f14b4de6cdd302f68dbedc0b5902e64399f4413
title: Get Bills of Billing Account Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-get-bills-of-billing-account.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-bills-of-billing-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9196ef44f850f2226a2cfb7994f5d52e28057e90d79586998d5ef726a868c91f
products:
  - Energy and Utilities
---

# Get Bills of Billing Account Action

Retrieve bills for a billing account from an external billing system, with optional date range or count filtering.

This action is available in API version 60.0 and later.

## Special Access Rules

The Get Bills of Billing Account action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/getBillsOfBillingAccount`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`billingAccountId`|string|Required.<br/> ID of the billing account whose bills are retrieved.|
|`numberOfBills`|int|Optional.<br/> Maximum number of bills to retrieve.|
|`startDate`|date|Optional.<br/> Retrieves bills dated on or after this date.|
|`endDate`|date|Optional.<br/> Retrieves bills dated on or before this date.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`billsOfBillingAccount`|string array[]|List of JSON strings, each containing data for one bill retrieved from the external billing system. Maximum of 50 items.|

## Example

- POST

    - : This sample request is for the Get Bills of Billing Account action.

      
      ```nolang
      {
        "inputs": [
          {
            "billingAccountId": "15ixx0000004CjrAAE",
            "numberOfBills": 2
          }
        ]
      }
      ```

      This sample response is for the Get Bills of Billing Account action.

      
      ```nolang
      [
        {
          "actionName": "getBillsOfBillingAccount",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "billsOfBillingAccount": [
              "{\"billId\":\"B123\",\"billDate\":\"2026-05-01\",\"amount\":145.50,\"status\":\"Paid\"}",
              "{\"billId\":\"B124\",\"billDate\":\"2026-06-01\",\"amount\":152.30,\"status\":\"Due\"}"
            ]
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

