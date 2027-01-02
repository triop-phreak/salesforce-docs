---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 467ecbb00c264f47d20b0fd5bd33a4f82ef81aeb35e3a065bf3f5bb38a2601df
title: Unapply Credit Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-run-unapply-credit.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-run-unapply-credit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7a694c6893f01b01f24944baf74b85217a4da884bddaea52738e71f8afe3737
products:
  - Revenue Cloud
---

# Unapply Credit Action

Unapply a credit memo or credit memo line from an invoice or invoice line, respectively.

This action unapplies the credit from an invoice or invoice line. This process involves crediting the applied amount of the credit memo invoice application or credit memo line invoice line record to the related credit memo or credit memo line and invoice or invoice line.

This action is available in API version 62.0 and later.

## Special Access Rules

The Apply Credit action is available in Enterprise, Developer, and Unlimited Editions where Billing is enabled. To use this action, you need the Credit Memo Operations User permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/unapplyCredit`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`effectiveDate`|string|Date when the credit is unapplied from an invoice or invoice line.|
|`description`|string|Additional details about the credit memo invoice application or credit memo line invoice line record of type `Applied` that’s processed.|
|`recordId`|string|Required. ID of the credit memo invoice application or credit memo line invoice line record of type `Applied` that’s processed to unapply the credit.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`recordId`|string|ID of the credit memo invoice application or credit memo line invoice line record of type `Unapplied` that the action created.|

## Example

**POST**

This example shows a sample request for the Unapply Credit action.


```nolang
{
  "inputs": [
    {
      "recordId": "4sFDU000000005g2AA",
      "description": "Unapplied credit memo from an invoice",
      "effectiveDate": "2024-08-27"
    }
  ]
}
```

This example shows a sample response for the Unapply Credit action.


```nolang
  {
    "actionName": "unapplyCredit",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outputValues": {
      "recordId": "4sFDU00000000602AA"
    },
    "sortOrder": -1,
    "version": 1
  }
```

