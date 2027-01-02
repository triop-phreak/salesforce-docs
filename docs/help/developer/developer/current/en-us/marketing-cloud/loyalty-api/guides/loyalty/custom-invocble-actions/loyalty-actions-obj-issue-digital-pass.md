---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fd3188b2773148604feaf591e3537c31f0c912453b1f3e302fbcec2bb9f9db3
title: Issue Digital Pass
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/custom-invocble-actions/loyalty-actions-obj-issue-digital-pass.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-obj-issue-digital-pass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fadb0bd7f4a976fa76eaf24b4939802adb1937dc039e2ab90a7e48b2ba6af0a5
products:
  - Loyalty Management
---

# Issue Digital Pass

This action issues a digital pass to a specified party based on the configured digital pass template. The digital pass template can be of type Loyalty or Gift Card, and the available input parameters depend on the template type. You can trigger the issuance of a digital pass using its corresponding custom invocable action.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/custom/issueDigitalPass/ACTION_NAME`

**note:** `<actionName>` is the customer-defined name of the digital pass template. The action name is derived from the digital pass template. Spaces in the template name are URL-encoded (for example, replaced with %20).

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

For Issue Digital Pass, the action returns a URL that can be used to create or add the digital pass to a supported wallet.

| Output           | Type          | Description                                                                                                  |
| ---------------- | ------------- | ------------------------------------------------------------------------------------------------------------ |
| `digitalPassUrl` | List\<String> | The URL used to create the digital pass. This URL can be used to add the pass to a supported digital wallet. |
| `errors`         | List\<String> | A list of error messages if the operation fails.                                                             |
| `isSuccess`      | Boolean       | Indicates whether the operation is successful (`true`) or not (`false`).                                     |

## Examples

This section has the sample request and response for issuing the digital pass.

**Sample Resource:** /services/data/v66.0/actions/custom/issueDigitalPass/_Gift%20Card_

**Sample request**

Here’s an example POST request for Gift Card Digital Pass.



```nolang
{
  "inputs": [
    {
      "partyId": "0lMSG0000001Q8X2AU",
      "sourceRecordReferenceId": "0lMSG0000001Q8X2AU",
      "barcode": "GC-45879234",
      "expiryDate": "2026-12-31"
    }
  ]
}

```

**Sample response**

Here's a sample response for the Issue Digital Pass action. The output structure is the same for both template types. If the digital pass template is inactive or misconfigured, the action returns an error.



```nolang
{
  "actionName": "Gift_Card",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "digitalPassUrl": "https://wallet.example.com/pass/refresh/9f3a8c7b"
  }
}
```
