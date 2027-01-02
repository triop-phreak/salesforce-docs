---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54f300dfa9e46b6f4f0b0b523ab1dc0aa5269b0616e18ff0b9d07ade457151a7
title: Update Processed Gift Entries Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-update-gift-entries.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-update-gift-entries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2472142ad3304ea6b27d0e8cb602dfea45752211654214402565ce230d25e972
products:
  - Nonprofit
---

# Update Processed Gift Entries Action

Updates the status of a specified gift entry record that is already processed. If the processing fails, the failure reason is updated.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/updateProcessedGiftEntries`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input                        | Type   | Description                                                                                                                          |
| ---------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `donorId`                    | ID     | The ID of the account of the donor that is updated when `giftProcessingStatus` is `Success`.                                         |
| `giftEntryId`                | ID     | Required. The ID of the gift entry record to be updated.                                                                             |
| `giftProcessingErrorDetails` | String | The error details when `giftProcessingStatus` is `Failure`.                                                                          |
| `giftProcessingStatus`       | String | The processing status of the gift entry. Valid values are `Failure`, `New`, or `Success`.                                            |
| `giftTransactionId`          | ID     | The ID of the gift transaction record associated with the gift entry that is to be updated when `giftProcessingStatus` is `Success`. |

## Outputs

| Field         | Type | Description                                      |
| ------------- | ---- | ------------------------------------------------ |
| `giftEntryId` | ID   | The ID of the gift entry record that is updated. |

## Example

Here's a request for the Update Processed Gift Entries action.



```nolang
{
  "inputs": [
    {
      "donorId": "001RM000005ewDDYAY",
      "giftEntryId": "6geRM00000000GdYAI",
      "giftProcessingErrorDetails": null,
      "giftProcessingStatus": "SUCCESS",
      "giftTransactionId": "6trRM00000003PJ"
    }
  ]
}
```

Here's a response for the Update Processed Gift Entries action.



```nolang
[
  {
    "actionName": "updateProcessedGiftEntries",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "giftEntryId": "6geRM00000000GdYAI"
    },
    "version": 1
  }
]
```
