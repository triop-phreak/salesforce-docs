---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 052581bc01ac5fc874bedda06eca836234d9fe0b9ca71ac1c5a1a4cbfa305684
title: Close Gift Commitment Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-close-gift-commitment.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-close-gift-commitment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 080417e606f3fc0842f84a203432a4dcccef7e3e024c2a121eef54aac46049d9
products:
  - Nonprofit
---

# Close Gift Commitment Action

Updates the status of a gift commitment to closed and updates the status for each of its unpaid and failed gift transactions.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/closeGiftCommitment`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input              | Type   | Description                                                  |
| ------------------ | ------ | ------------------------------------------------------------ |
| `giftCommitmentId` | String | Required. The ID of the gift commitment record to be closed. |

## Outputs

None.

## Example

Here's a request for the Close Gift Commitment action.



```nolang
{
  "inputs": [
    {
      "giftCommitmentId": "6gcNA000000YshCYAS"
    }
  ]
}
```

Here's a response for the Close Gift Commitment action.



```nolang
[
  {
    "actionName": "closeGiftCommitment",
    "errors": null,
    "isSuccess": true,
    "outputValues": null,
    "version": 1
  }
]
```
