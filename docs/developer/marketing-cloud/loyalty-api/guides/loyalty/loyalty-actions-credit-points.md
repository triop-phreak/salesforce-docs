---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 609d6003b0f642787617b10384eeaf59e6f65424ac90bb0357592e75e77fecf7
title: Credit Points
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-credit-points.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-credit-points.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fccfe2ee814412bf056e4b3f0d888ac46c6ef9bd92d6ba6e60ba036684597ab
products:
  - Loyalty Management
---

# Credit Points

Credit loyalty points to a specified loyalty program member’s balance.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/creditPoints`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`AdditionalNotes`|String|Additional information about the transactions performed by the loyalty program members.|
|`CorrelationId`|ID|ID of any Salesforce entity.|
|`FlowId`|ID|ID of the flow associated with credit points action.|
|`JournalId`|ID|Required. ID of the transaction journal.|
|`LoyaltyProgramMemberId`|ID|Required. ID of the loyalty program member.|
|`Points`|Float|Required. The points available for the loyalty program member.|
|`ProgramCurrencyName`|string|Required. The name of the program currency.|
|`PointsExpirationDate`|string|The date on which fixed-model non-qualifying points credited by the action expire. This input is available in API version 55.0 and later.|
|`ProgramName`|string|Required. The name of the loyalty program.|
|`LoyaltyProgramCurrencySubtypeName`|string|Required when `ProgramCurrencyName` uses the `Activity with Mixed Subcurrencies` expiration mode. The name of the loyalty program currency subtype that is used to credit points from the member.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`JournalId`|ID|ID of the transaction journal.|
|`LoyaltyProgramMemberId`|string|ID of the loyalty program member.|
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
      "PointsExpirationDate": "12-08-2022",
"CorrelationId": "0lcxx00004000002AAA",
      "JournalId": "0lcxx00204000001AAA",
      "FlowId": "0lcxx00204000001AAA",
      "AdditionalNotes":"Any additional Information"
   }]
}
```

**Sample Response**


```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{ 
        "LoyaltyProgramMemberId":"0lMxx0000A000001EAA",
        "ProgramCurrencyName":"Avios",
        "ProgramName":"baLoyalty",
        "JournalId":"0lMxx0000A000001EAA"
   }
}
```

