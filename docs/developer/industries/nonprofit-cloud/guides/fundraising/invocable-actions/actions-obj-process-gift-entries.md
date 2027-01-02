---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 873a0cd09e316a97acaaa8c21a2a15cf018380570676a2f3adcdb0c16228b8b8
title: Process Gift Entries Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-process-gift-entries.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-process-gift-entries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d322ed6b314817939dae8f67bc80593d4de9a1100c1945d971d0fb615fb5068
products:
  - Nonprofit
---

# Process Gift Entries Action

Processes, singly or as part of a batch, a specified gift entry ID, creating related donor, gift transaction, gift transaction designation, and gift soft credit records. You may also test gift entry processing to check for errors before creating related records.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/processGiftEntries`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input         | Type    | Description                                                                                                                                                                          |
| ------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `giftEntryId` | ID      | Required. The ID of the gift entry record to be processed.                                                                                                                           |
| `isDryRun`    | Boolean | Indicates whether to run the action without creating or updating records to determine if there are any errors (`true`) or actual processing (`false`). The default value is `false`. |

## Outputs

| Output                       | Type   | Description                                                                                     |
| ---------------------------- | ------ | ----------------------------------------------------------------------------------------------- |
| `donorId`                    | ID     | The ID of the person, household, or organization account that's associated with the gift entry. |
| `giftEntryId`                | ID     | The ID of the gift entry record that is processed.                                              |
| `giftProcessingErrorDetails` | String | The error details when the gift processing status is `Failure`.                                 |
| `giftProcessingStatus`       | String | The processing status of the gift entry. Valid values are `Failure`, `New`, or `Success`.       |
| `giftTransactionId`          | ID     | The ID of the gift transaction that's associated with the gift entry.                           |

## Example

Here's a request for the Process Gift Entries action for processing a gift entry.



```nolang
{
  "inputs": [
    {
      "giftEntryId": "6geRM00000000GdYAI"
    }
  ]
}
```

Here's a response for the Process Gift Entries action for processing a gift entry.



```nolang
[
  {
    "actionName": "processGiftEntries",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "giftProcessingStatus": "SUCCESS",
      "giftEntryId": "6geRM00000000GdYAI",
      "giftTransactionId": "6trRM00000003PJ",
      "giftProcessingErrorDetails": null,
      "donorId": "001RM000005ewDDYAY"
    },
    "version": 1
  }
]
```

Here's a request for the Process Gift Entries action for a dry run of gift entry processing.



```nolang
{
  "inputs": [
    {
      "giftEntryId": "6geRM00000000GdYAI",
      "isDryRun": "true",
    }
  ]
}
```

Here's a response for the Process Gift Entries action for a dry run of gift entry processing.



```nolang
[
  {
    "actionName": "processGiftEntries",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "giftProcessingStatus": "New",
      "giftEntryId": "6geRM00000000GdYAI",
      "giftTransactionId": null,
      "giftProcessingErrorDetails": null,
      "donorId": null
    },
    "version": 1
  }
]
```
