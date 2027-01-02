---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aaa40f79e6657a50aa76de860af38c8a86db90b25c09716af2ee8f7aa0da005
title: Pause Gift Commitment Schedule Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-pause-gift-commitment-schedule.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-pause-gift-commitment-schedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0459e636b2e92ae72c08968a61df7d8793f6e16f72684f6153bb2de0b19d1f4
products:
  - Nonprofit
---

# Pause Gift Commitment Schedule Action

Pauses a gift commitment schedule for a specified period of time.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/pauseGiftCommitmentSchedule`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input                      | Type   | Description                                                           |
| -------------------------- | ------ | --------------------------------------------------------------------- |
| `endDate`                  | Date   | The date to resume the gift commitment schedule.                      |
| `giftCommitmentScheduleId` | String | Required. The ID of the gift commitment schedule record to be paused. |
| `startDate`                | Date   | The date to pause the gift commitment schedule.                       |
| `updateReason`             | String | The reason the gift commitment schedule is to be paused.              |

## Outputs

| Input                           | Type   | Description                                                                                        |
| ------------------------------- | ------ | -------------------------------------------------------------------------------------------------- |
| `giftCommitmentScheduleIdsList` | String | A comma-delimited list of gift commitment schedule IDs for schedules that were created or updated. |

## Example

Here's a request for the Pause Gift Commitment Schedule action.



```nolang
{
  "inputs": [
    {
      "giftCommitmentScheduleId": "6csNA000000YNbOYAW",
      "startDate": "2023-08-25"
    }
  ]
}
```

Here's a response for the Pause Gift Commitment Schedule action.



```nolang
[
  {
    "actionName": "pauseGiftCommitmentSchedule",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "giftCommitmentScheduleIdsList": [
        "6csNA000000YNbOYAW",
        "6csNA000000hbxuYAA"
      ]
    },
    "version": 1
  }
]
```
