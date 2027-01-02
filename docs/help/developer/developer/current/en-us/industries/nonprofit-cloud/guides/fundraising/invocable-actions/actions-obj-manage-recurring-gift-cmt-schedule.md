---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30adc8bfb816257a98025e2ee25f8c7cad1144830ec41f27a014cfbe59cbcd01
title: Manage Recurring Gift Commitment Schedule Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-manage-recurring-gift-cmt-schedule.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-manage-recurring-gift-cmt-schedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bc3359fe1c536d8f502f5aac64f22373f572d971a8bc56c6d77b443c95b3343
products:
  - Nonprofit
---

# Manage Recurring Gift Commitment Schedule Action

Creates or updates a recurring type of gift commitment schedule record and creates the first upcoming gift commitment transaction record.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/manageRcrGiftCmtSchd`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input                     | Type    | Description                                                                                                                   |
| ------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `effectiveFromDate`       | Date    | The date from when the updates to the gift commitment schedule are effective. Only applicable in a schedule update scenario.  |
| `effectiveToDate`         | Date    | The date until when the updates to the gift commitment schedule are effective. Only applicable in a schedule update scenario. |
| `giftCommitment​Schedule` | sObject | Required. The gift commitment schedule record to be created or updated.                                                       |
| `PaymentInstrument`       | sObject | Required. The payment instrument record to be created or updated.                                                             |

## Outputs

| Input                            | Type | Description                                                                                        |
| -------------------------------- | ---- | -------------------------------------------------------------------------------------------------- |
| `giftCommitment​ScheduleIdsList` | Date | A comma-delimited list of gift commitment schedule IDs for schedules that were created or updated. |

## Example

Here's a request for the Manage Recurring Gift Commitment Schedule action.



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
      ],
      "paymentInstrument": {
        "Last4": "1234",
        "Type": "Credit Card",
        "ExpiryMonth": "May",
        "ExpiryYear": "29"
      }
    }
  ]
}
```

Here's a response for the Manage Recurring Gift Commitment Schedule action.



```nolang
[
  {
    "actionName": "manageRcrGiftCmtSchd",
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
