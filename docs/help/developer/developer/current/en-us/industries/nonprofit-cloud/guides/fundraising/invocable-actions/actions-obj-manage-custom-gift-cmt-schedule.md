---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5c8ba2d87507b27127ac6f48a3bd869e31b6951db964d6c7979b3994b168d62
title: Manage Custom Gift Commitment Schedules Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-manage-custom-gift-cmt-schedule.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-manage-custom-gift-cmt-schedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02e6ef5367a2bef4e2eb0290f30b0a867b9dfc8b91ed3986bf6cd5051b1954a7
products:
  - Nonprofit
---

# Manage Custom Gift Commitment Schedules Action

Creates or updates up to 15 custom gift commitment schedule records and their associated gift transaction records.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/manageCustomGiftCmtSchds`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input                     | Type    | Description                                                                          |
| ------------------------- | ------- | ------------------------------------------------------------------------------------ |
| `giftCommitmentSchedules` | sObject | Required. A collection of gift commitment schedule records to be created or updated. |

## Outputs

| Input                        | Type   | Description                                                                                        |
| ---------------------------- | ------ | -------------------------------------------------------------------------------------------------- |
| `giftCommitmentScheduleList` | String | A comma-delimited list of gift commitment schedule IDs records that the action created or updated. |

## Example

Here's a request for the Manage Custom Gift Commitment Schedules action.



```nolang
{
  "inputs": [
    {
      "giftCommitmentSchedules": [
        {
          "StartDate": "2023-08-26",
          "PaymentMethod": "Check",
          "Id": "6csNA000000hbx8YAA",
          "EndDate": "2023-08-28"
        },
        {
          "StartDate": "2023-08-29",
          "PaymentMethod": "Check",
          "Id": "6csNA000000hby4YAA",
          "EndDate": "2023-08-30"
        }
      ]
    }
  ]
}
```

Here's a response for the Manage Custom Gift Commitment Schedules action.



```nolang
[
  {
    "actionName": "manageCustomGiftCmtSchds",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "giftCommitmentScheduleIdsList": [
        "6csNA000000hbx8YAA",
        "6csNA000000hby4YAA"
      ]
    },
    "version": 1
  }
]
```
