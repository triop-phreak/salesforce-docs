---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3394cc8cefc371a0b47b3036f9bd2a034fb145624c2de2cc5fd810e29a9d692
title: Resume Gift Commitment Schedule Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-resume-gift-commitment-schedule.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-resume-gift-commitment-schedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a300e90068dc51e5a5c815bd0381262c5264ac03540ec908caaae0d8940e4a3
products:
  - Nonprofit
---

# Resume Gift Commitment Schedule Action

Resumes a paused gift commitment schedule on a specified date.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/resumeGiftCommitmentSchedule`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input                      | Type   | Description                                                            |
| -------------------------- | ------ | ---------------------------------------------------------------------- |
| `giftCommitmentScheduleId` | String | Required. The ID of the gift commitment schedule record to be resumed. |
| `resumeDate`               | Date   | The date to resume the gift commitment schedule.                       |
| `updateReason`             | String | The reason the gift commitment schedule is to be resumed.              |

## Outputs

| Input                           | Type   | Description                                                                                        |
| ------------------------------- | ------ | -------------------------------------------------------------------------------------------------- |
| `giftCommitmentScheduleIdsList` | String | A comma-delimited list of gift commitment schedule IDs for schedules that were created or updated. |

## Example

Here's a request for the Resume Gift Commitment Schedule action.



```nolang
{
  "inputs": [
    {
      "giftCommitmentScheduleId": "6csNA000000hbxpYAA",
      "resumeDate": "2023-08-27"
      "updateReason": "Test"
    }
  ]
}
```

Here's a response for the Resume Gift Commitment Schedule action.



```nolang
[
  {
    "actionName": "resumeGiftCommitmentSchedule",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "giftCommitmentScheduleIdsList": [
        "6csNA000000hbxpYAA"
      ]
    },
    "version": 1
  }
]
```
