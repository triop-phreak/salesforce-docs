---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91f9768b5500a44f0090b621e534710f9920ed8b8940e0e063acbb15cd9f2304
title: Adjust Points
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-adjust-points.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-adjust-points.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4164352feffda10f099d6bb4e1ab513fa3b100df3606a74261ad5f80ead06403
products:
  - Loyalty Management
---

# Adjust Points

Adjust loyalty points for a specified program member or journal transaction.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/adjustPointsAction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`AdjustmentCategory`|String|The category of adjustment.|
|`AdjustmentType`|string|Required. The type of adjustment required.|
|`JournalId`|ID|ID of the transaction journal.|
|`LoyaltyProgramCurrencyId`|ID|ID of the loyalty program currency.|
|`LoyaltyProgramMemberId`|ID|Required. ID of the loyalty program member to whom the points must be adjusted.|
|`Points`|Float|Required. The points available for the loyalty program member.|
|`PointsExpirationDate`|string|The date on which fixed-model non-qualifying points credited by the action expire. Points expiration date is only applicable when the adjustment is crediting points to the member. This input is available in API version 55.0 and later.|
|`ReasonforChange`|string|Required. The reason for adjustment.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`AdjustmentTransactionJournalId`|string|The ID of the adjustment transaction journal generated after the request is successful.|

## Example

**Sample Request**


```nolang
{
   "inputs":[{
      "LoyaltyProgramMemberId": "0lmxx00004000001AAB",
      "LoyaltyProgramCurrencyId": "0lpxx00004000001AAB",
      "Points": 500.0,
      "PointsExpirationDate": "2022-08-12",
      "AdjustmentType": "Credit",
      "ReasonForChange": "Compensation"
   }]
}
```

**Sample Response**


```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{
        "AdjustmentTransactionJournalId":"0lvxx00004000001AAB"}
   }
}
```

