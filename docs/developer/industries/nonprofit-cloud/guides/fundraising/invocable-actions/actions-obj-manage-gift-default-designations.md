---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdfed4d8a21e4609dfa7c688372664aac21e3174763298ab50539a20fbb99164
title: Manage Gift Default Designations Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-manage-gift-default-designations.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-manage-gift-default-designations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e03e631065264cb8645290b67307bb0292cf7a3ef25ced9aed58a2288541b5a5
products:
  - Nonprofit
---

# Manage Gift Default Designations Action

Creates and manages Gift Default Designation records for a gift entry associated with a campaign, opportunity, or gift commitment.

This action is available in API version 59.0 and later for users in orgs where the Fundraising Access license is enabled and the Fundraising User system permission is assigned.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/manageGiftDefaultDesignations`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input                       | Type    | Description                                                                                                                                                             |
| --------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `giftDefaultDesignationIds` | sObject | Required. A collection of Gift Default Designation record IDs that are to be modified or deleted.                                                                       |
| `parentRecordId`            | ID      | Required. The ID of the parent record like a campaign, opportunity, or gift commitment associated with the gift default designation IDs in `giftDefaultDesignationIds`. |

## Outputs

None.

## Example

Here's a request for the Manage Gift Default Designations action.



```nolang
{
  "inputs": [
    {
      "giftDefaultDesignationIds": [
        {
          "GiftDesignationId": "6gdRM0000004CD0YAM",
          "AllocatedPercentage": 100
        }
      ]
    }
  ],
  "parentRecordId": "6gcRM00000001UNYAY"
}
```

Here's a response for the Manage Gift Default Designations action.



```nolang
[
  {
    "actionName": "manageGiftDefaultDesignations",
    "errors": null,
    "isSuccess": true,
    "outputValues": null,
    "version": 1
  }
]
```
