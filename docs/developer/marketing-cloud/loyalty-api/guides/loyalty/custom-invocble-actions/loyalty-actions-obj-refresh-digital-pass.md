---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34deace864c0e5f473d95298d68c1f9e638d931ea94a9965af92dd3312e16fbc
title: Refresh Digital Pass
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/custom-invocble-actions/loyalty-actions-obj-refresh-digital-pass.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-obj-refresh-digital-pass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df099e18a32213faaf26e2fabb947bcd7bae419cbbbd0f1ea999220041286cb3
products:
  - Loyalty Management
---

# Refresh Digital Pass

This action refreshes a digital pass to a specified party based on the configured digital pass setup. You can trigger the digital pass refresh using its corresponding custom invocable action.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/custom/refreshDigitalPass/ACTION_NAME`

**note:** `<actionname>` is the name of the custom action associated with the digital pass configuration.

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

Input parameters depend on the digital pass template type (Loyalty or Gift Card). At runtime, the system determines the template type and loads the corresponding parameters. These input parameters are applicable to both Loyalty and Gift Card digital passes.

| Input                     | Type   | Description                                                                                                                                     |
| ------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `partyId`                 | string | Required. The ID of the party (for example, Loyalty Program Member or Contact) to whom the digital pass is issued.                              |
| `sourceRecordReferenceId` | ID     | Required. Reference ID of the source record initiating the digital pass issuance (for example, a transaction, membership record, or promotion). |

## Inputs when the template type is Loyalty

These parameters are optional and are created by default when the loyalty digital pass template is activated. Users can modify these values as needed.

| Input              | Type   | Description                                                                                           |
| ------------------ | ------ | ----------------------------------------------------------------------------------------------------- |
| `accountNameLabel` | string | The account name displayed on the loyalty digital pass.                                               |
| `accountIdLabel`   | string | The account ID associated with the digital pass. Use this when issuing a digital pass for an account. |
| `barcode`          | string | The barcode value displayed on the loyalty digital pass.                                              |
| `rewardPoints`     | string | The reward points balance displayed on the loyalty digital pass.                                      |
| `tier`             | string | The tier of the loyalty program member displayed on the digital pass.                                 |
| `memberType`       | string | The type of loyalty program member displayed on the digital pass.                                     |
| `expiryDate`       | date   | The expiry date of the loyalty digital pass.                                                          |

## Inputs when the template type is Gift Card

These parameters are optional and are created by default when the gift card digital pass template is activated. Users can modify these values as needed.

| Input        | Type   | Description                                   |
| ------------ | ------ | --------------------------------------------- |
| `barcode`    | string | The barcode value displayed on the gift card. |
| `cardNumber` | string | The number displayed on the gift card.        |
| `value`      | string | The monetary value of the gift card.          |
| `expiryDate` | date   | The expiry date of the gift card.             |

## Outputs

If a digital pass already exists for the specified `partyId` and `sourceRecordReferenceId`, the system refreshes the existing pass. If no digital pass exists for the specified party, the system silently exits without creating a new pass.

| Output      | Type          | Description                                           |
| ----------- | ------------- | ----------------------------------------------------- |
| `errors`    | List\<String> | A list of error messages if the operation fails.      |
| `isSuccess` | Boolean       | Indicates whether the operation is successful or not. |

## Examples

This section has the sample request and response for refreshing the digital pass.

**Sample Resource:** /services/data/v66.0/actions/custom/refreshDigitalPass/_Gift%20Card_

**Sample request**

Here’s sample request for the Refresh Digital Pass action. If a digital pass already exists for the specified partyId and sourceRecordReference, the system refreshes it. If no digital pass exists for the specified party, the system silently exits without creating a new pass.



```nolang
{
  "inputs": [
    {
      "partyId": "0lMSG0000001Q8X2AU",
      "sourceRecordReferenceId": "0lMSG0000001Q8X2AU"
    }
  ]
}

```

**Sample response**

Here's a sample response for the successful refresh.



```nolang
{
  "actionName": "Gift Card",
  "errors": null,
  "isSuccess": true
}

```
