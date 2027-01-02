---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1eeb3a0dfaa5fef0b90a2cf0e0fd8e45a83f8324294f5f8558a5131295f8e7a
title: Process Gift Commitment Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-process-gift-commitment.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-process-gift-commitment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d26ba9725e3f0d55c81aac6db70afb545f97cf83dafce6f3a5500d4d19ebfbe
products:
  - Nonprofit
---

# Process Gift Commitment Action

Updates the status and other relevant fields for a gift commitment based on the statuses of the associated gift transactions and the current gift commitment schedule.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/processGiftCommitment`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input              | Type   | Description                                                     |
| ------------------ | ------ | --------------------------------------------------------------- |
| `giftCommitmentId` | String | Required. The ID of the gift commitment record to be processed. |

## Outputs

| Input                            | Type   | Description                                                     |
| -------------------------------- | ------ | --------------------------------------------------------------- |
| `giftCommitmentProcessingStatus` | String | The status of the gift commitment record after it is processed. |

## Example

Here's a request for the Process Gift Commitment action.



```nolang
{
  "inputs": [
    {
      "giftCommitmentId": "6gcNA000000PeKhYAK"
    }
  ]
}
```

Here's a response for the Process Gift Commitment action.



```nolang
[
  {
    "actionName": "processGiftCommitment",
    "errors": null,
    "isSuccess": true,
    "outputValues": null,
    "version": 1
  }
]
```
