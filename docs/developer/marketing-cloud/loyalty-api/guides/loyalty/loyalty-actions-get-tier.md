---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c05d04e45f7c09723ccd93c88c8f41b5b61d2a455e9d17ac5a9a34d45a165107
title: Get Tier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-get-tier.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-get-tier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bad53ceeac4d4d3059c64934338cae6faeae161cf6a5f2e21aea29cd02b996a
products:
  - Loyalty Management
---

# Get Tier

Retrieve the current tier for a specified loyalty program member.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/getTier`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`LoyaltyProgramMemberId`|string|Required. ID of the loyalty program member to whom the tier details needs to be fetched.|
|`ProgramName`|string|Required. The loyalty program name associated with the tier.|
|`TierGroupName`|string|Required. The name of the tier group.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`LoyaltyProgramMemberId`|string|The ID of the loyalty program member.|
|`SequenceNumber`|integer|The ranking of the tier.|
|`TierGroupName`|string|The name of the tier group.|
|`TierName`|string|The name of the loyalty tier associated with the program member.|

## Example

**Sample Request**


```nolang
{
   "inputs":[{
      "TierGroupName":"QualifyingGroup",
      "ProgramName":"baLoyalty",
      "LoyaltyProgramMemberId":"0lcxx00004000001AAA"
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
        "TierGroupName":"QualifyingGroup"
        "TierName":"Gold",
        "ProgramName":"baLoyalty",
        "SequenceNumber":4
   }
}
```

