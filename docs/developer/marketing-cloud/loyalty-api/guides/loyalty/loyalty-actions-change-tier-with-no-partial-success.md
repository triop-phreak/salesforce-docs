---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffebe848bc5c0a7a252e14d77146e1cfdeb503dd3dff709f3acc25b71c8486ee
title: Change All Tiers or None
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-change-tier-with-no-partial-success.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-change-tier-with-no-partial-success.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ea7fb26e12af182b45db8e1551afea704beb91009cb1d2c95fffa7407e0c150
products:
  - Loyalty Management
---

# Change All Tiers or None

Change tier for a specified loyalty program member only when all the input parameters meet the criteria.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/changeAllTierOrNone`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`ChangeReason`|string|The reason for change in the tier.|
|`ChangeReasonType`|string|The reason type for change in the tier.|
|`LoyaltyProgramMemberId`|ID|Required. ID of the loyalty program member.|
|`ProgramName`|string|Required. The name of the loyalty program.|
|`TierGroupName`|string|Required. The name of the tier group.|
|`TargetTierName`|string|Required. The new tier to be associated with the loyalty program member.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`LoyaltyProgramMemberId`|ID|ID of the loyalty program member.|
|`ProgramName`|string|The name of the loyalty program.|
|`TierGroupName`|string|The name of the tier group.|
|`TargetTierName`|string|The new tier associated with the loyalty program.|

## Example

**Sample Request**


```nolang
{ 
   "inputs":[{
       "TierGroupName":"Default Tier Group",
       "ProgramName":"Rewards program",
       "TargetTierName":"Gold",
       "LoyaltyProgramMemberId": "0lcxx00006000001AAA",
       "ChangeReason":"Reason to change the tier"
   }]
}
```

**Sample Response**


```nolang
{ 
   "actionName":"changeTierWhenNoErrors",
   "errors":null,
   "isSuccess":true,
   "outputValues":{ 
      "LoyaltyProgramMemberId":"0lcxx00006000001AAA",
      "TierGroupName":"Default Tier Group",
      "ProgramName": "Rewards program",
      "TargetTierName":"Gold",
   }
}
```

