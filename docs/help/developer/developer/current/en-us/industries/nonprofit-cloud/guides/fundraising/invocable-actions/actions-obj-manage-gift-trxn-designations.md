---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec33878839d4878dd50c44015e4db735e11110a72387b17d5c6042bacb477f0a
title: Manage Gift Transaction Designations Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-manage-gift-trxn-designations.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-manage-gift-trxn-designations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c43b59b57a2b889784b1bbecc51b08cfa92509308deeb0f3fad38114b0948a1c
products:
  - Nonprofit
---

# Manage Gift Transaction Designations Action

Creates and manages Gift Transaction Designation records for a gift transaction.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/manageGiftTrxnDesignations`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input                         | Type    | Description                                                                                                       |
| ----------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------- |
| `giftTransactionDesignations` | sObject | Required. A collection of Gift Transaction Designation record IDs that are to be modified or deleted.             |
| `recordId`                    | ID      | Required. The record for which the Gift Transaction Designation record is created. For example, Gift Transaction. |

## Outputs

None.

## Example

Here's a request for the Manage Gift Transaction Designations action.



```nolang
{
  "inputs": [
    {
      "giftTransactionDesignations": [
        {
          "GiftDesignationId": "6gdRM0000004CDAYA2",
          "Percent": 100,
          "Amount": 76
        }
      ]
    }
  ],
  "recordId": "6trRM00000003PJYAY"
}
```

Here's a response for the Manage Gift Transaction Designations action.



```nolang
[
  {
    "actionName": "manageGiftTrxnDesignations",
    "errors": null,
    "isSuccess": true,
    "outputValues": null,
    "version": 1
  }
]
```
