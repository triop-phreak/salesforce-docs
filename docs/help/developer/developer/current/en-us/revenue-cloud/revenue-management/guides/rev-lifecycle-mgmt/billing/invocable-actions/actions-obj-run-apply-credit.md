---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23fb8559eac4bedb9eb5aa9b3a32975a737f817a4dbb9ef9d8f89e84d4ad0984
title: Apply Credit Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-run-apply-credit.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-run-apply-credit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e9167b2d9e1498fc6864febcd518b0406112532389c08648fd4729ae781e780
products:
  - Revenue Cloud
---

# Apply Credit Action

Apply a credit memo or credit memo line to an invoice or invoice line, respectively.

This action credits the amount of the credit memo or credit memo line to the corresponding invoice or invoice line, reducing both their balances.

This action is available in API version 62.0 and later.

## Special Access Rules

The Apply Credit action is available in Enterprise, Developer, and Unlimited Editions where Billing is enabled. To use this action, you need the Credit Memo Operations User permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/applyCredit`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`appliedCreditAmount`|double|Required. Credit amount applied to an invoice or invoice line.|
|`creditSourceRecordId`|string|Required. ID of the credit memo or credit memo line that’s applied to an invoice or invoice line.|
|`creditTargetRecordId`|string|Required. ID of the invoice or invoice line record that the credit is applied to.|
|`description`|string|Additional details about the credit memo or credit memo line to be applied to an invoice or invoice line.|
|`effectiveDate`|string|Date to use for applying the credit memo to an invoice or invoice line.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`recordId`|string|ID of the credit memo invoice application or credit memo line invoice line record of type `Applied` that the action created.|

## Example

**POST**

This example shows a sample request for the Apply Credit action.


```nolang
{
  "inputs": [
    {
      "appliedCreditAmount": 20,
      "creditTargetRecordId": "3ttDU00000000iZYAQ",
      "creditSourceRecordId": "50gDU000000007NYAQ",
      "description": "Applied credit memo to an invoice",
      "effectiveDate": "2024-08-27"
    }
  ]
}
```

This example shows a sample response for the Apply Credit action.


```nolang
{
  "actionName": "applyCredit",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outputValues": {
    "recordId": "4sFDU00000000652AA"
  },
  "sortOrder": -1,
  "version": 1
}
```

