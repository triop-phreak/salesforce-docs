---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25c655ce92c2b48850926d5525814b3e9fa6a0a0776d5cd7f1ea1eaea720442f
title: Get Points Balance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-get-points-balance.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-get-points-balance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e94abd9754c287aceaccdccf7c8f635e41f2837dc4239c2ea077d0995a2e4ff
products:
  - Loyalty Management
---

# Get Points Balance

Retrieve the loyalty points balance for a specified loyalty program member.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/getPointsBalance`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`LoyaltyProgramMemberId`|string|Required. ID of the loyalty program member to whom the points balance are to be fetched.|
|`ProgramCurrencyName`|string|Required. The name of the program currency.|
|`ProgramName`|string|Required. The name of the loyalty program.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`LoyaltyProgramMemberId`|ID|ID of the loyalty program member.|
|`PointsBalance`|integer|The points available for the loyalty program member.|
|`ProgramCurrencyName`|string|The name of the program currency.|
|`ProgramName`|string|The name of the loyalty program.|
|`EscrowPointsBalance`|double|The number points that are placed in escrow for the member. This field is available in API version 53.0 and later.|

## Example

**Sample Request**


```nolang
{
   "inputs":[{
      "LoyaltyProgramMemberId":"0lMxx0000A000001EAA",
      "ProgramCurrencyName":"Avios",
      "ProgramName":"baLoyalty"
   }]
}
```

**Sample Response**


```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{ 
        "LoyaltyprogramMemberId":"0lMxx0000A000001EAA",
        "ProgramCurrencyName":"Avios",
        "ProgramName":"baLoyalty"
        "PointsBalance":500.0
        "EscrowPointsBalance": 25.00
   }
}
```

