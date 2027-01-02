---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0d553d08aaf8782f1ed353b6b68eefef3142e4945ceefc8b48400b595bc4fe1
title: Reinstate Points Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/invocable-actions/actions-obj-reinstate-points.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/actions-obj-reinstate-points.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8e353f3ce7ec81fb99b0eb8727e801dd07c350eebf52fc233f33853dcb7d049
products:
  - Loyalty Management
---

# Reinstate Points Action

Restore expired points to a loyalty program member's balance.

This action is available in API version 67.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/reinstatePoints`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`loyaltyProgramCurrencyName`|string|Required. The name of the loyalty program currency that's used for the points to reinstate.|
|`loyaltyProgramMemberId`|id|Optional. The ID of the member whose points to reinstate. Specify a value for this parameter or Loyalty Program Membership Number.|
|`loyaltyProgramMembershipNumber`|string|Optional. The membership number of the member whose points must be reinstated. Specify a value for this parameter or Loyalty Program Member ID.|
|`loyaltyProgramName`|string|Required. The name of the loyalty program associated with the member whose points must be reinstated.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`pointsReinstated`|double|The number of points reinstated to the member's loyalty account balance.|
|`reinstatementTransactionJournalId`|id|The ID of the transaction journal that tracks the reinstated points.|

## Example

**POST**

Here's a sample request for the Reinstate Points action.


```nolang
{
  "inputs": [
    {
      "loyaltyProgramName": "American Airlines",
      "loyaltyProgramMemberId": "0lMSG0000001mnU2AQ",
      "loyaltyProgramCurrencyName": "AAdvantage Miles"
    }
  ]
}
```

Here's a sample response for the Reinstate Points action.


```nolang
[
{
    "actionName": "reinstatePoints",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
        "reinstatementTransactionJournalId": "0lVSG0000007n5d",
        "pointsReinstated": 200
    },
    "sortOrder": -1,
    "version": 1
}
]
```

