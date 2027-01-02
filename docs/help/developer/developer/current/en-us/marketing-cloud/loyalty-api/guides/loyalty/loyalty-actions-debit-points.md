---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a2a726cb9b19d9022d2fcf3762e3e0d1309f49f489bc2da81eecd537eeef6f2
title: Debit Points
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-debit-points.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-debit-points.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 942a289b702f9c417adcd1d2a804af398d939947c723d351654bf31c237ccd39
products:
  - Loyalty Management
---

# Debit Points

Debit loyalty points from a specified loyalty program member’s balance. You can debit loyalty points to redeem for a service or upgrade the member to a higher tier.

**note:** This action updates the point balance in the LoyaltyProgramMemberCurrency table in your Salesforce org.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/debitPoints`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`AdditionalNotes`|String|Additional information about the transactions performed by the loyalty program members.|
|`CorrelationId`|ID|ID of any Salesforce entity.|
|`FlowId`|ID|ID of the flow associated with the debit points action.|
|`JournalId`|ID|Required. ID of the transaction journal.|
|`LoyaltyProgramMemberId`|ID|Required. ID of the loyalty program member to whom the points must be deducted.|
|`Points`|Float|Required. The points available for the loyalty program member.|
|`ProgramCurrencyName`|string|Required. The name of the loyalty program currency.|
|`ProgramName`|string|Required. The name of the loyalty program.|
|`LoyaltyProgramCurrencySubtypeName`|string|Required when `ProgramCurrencyName` uses the `Activity with Mixed Subcurrencies` expiration mode. The name of the loyalty program currency subtype that is used to debit points from the member.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`JournalId`|ID|ID of the transaction journal.|
|`LoyaltyProgramMemberId`|string|ID of the loyalty program member.|
|`PointsBalance`|Integer|The total points available for the loyalty program member.|
|`ProgramCurrencyName`|string|The name of the program currency.|
|`ProgramName`|string|The name of the loyalty program.|

## Example

**Sample Request**


```nolang
{
   "inputs":[{
      "LoyaltyProgramMemberId": "0lMxx0000A000001EAA",
      "ProgramCurrencyName": "Avios",
      "ProgramName": "baLoyaltyProgram",
      "Points": 500.0,
      "CorrelationId": "0lcxx00004000002AAA",
      "JournalId": "0lcxx00204000001AAA",
      "AdditionalNotes": "Any additional Information"
   }]
}
```

**Sample Response**


```nolang
[ {
  "actionName" : "debitPoints",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : {
    "JournalId" : "0lcxx00204000001AAA",
    "PointsBalance" : 130.0,
    "ProgramCurrencyName" : "exclusive points",
    "LoyaltyProgramMemberId" : "0lMxx0000A000001EAA",
    "ProgramName" : "sample program"
  }
} ]
```

