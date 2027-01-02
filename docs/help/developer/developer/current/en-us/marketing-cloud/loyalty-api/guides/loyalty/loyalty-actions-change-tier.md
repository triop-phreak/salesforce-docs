---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5880d596b4290f00e088e62b6031aa6652f0168b4a7e37afc04422aa68a51a48
title: Change Tier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-change-tier.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-change-tier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f05c15ee8c18e72fe50381c90ceb7a7f3a67570b9cfb1c1d5bd1813ccd4a17a
products:
  - Loyalty Management
---

# Change Tier

Change the tier for a specified loyalty program member.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/changeTier`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`ChangeReason`|string|The reason for change in member tier.|
|`CustomTierExpiryDate`|date|Any date can be provided as input. This value overrides the Tier Expiration Date field on Loyalty Member Tier. Previously, the expiration date was calculated based on the membership duration defined in the Loyalty Tier Group. Now, customers can specify any date, including a past date.|
|`LoyaltyProgramMemberId`|ID|Required. ID of the loyalty program member.|
|`ProgramName`|string|Required. The loyalty program name associated with the tier.|
|`TargetTierName`|string|Required. The new tier to be associated with the loyalty program member|
|`TierGroupName`|string|Required. The name of the tier group.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`LoyaltyProgramMemberId`|string|ID of the loyalty program member.|
|`ProgramName`|string|The name of the loyalty program.|
|`TierExpirationDate`|string|Expiration date on the Loyalty Member Tier record after the change tier action completes.|
|`TierGroupName`|string|The name of the tier group.|
|`TierName`|string|The new tier associated with the loyalty program member.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "TierGroupName": "QualifyingGroup",
      "ProgramName": "baProgram",
      "TargetTierName": "Gold",
      "LoyaltyProgramMemberId": "0lcxx00006000001AAA",
      "ChangeReason": "Reason to change the tier",
      "CustomTierExpiryDate": "2026-12-31"
    }
  ]
}
```

Sample Response


```nolang
{
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "LoyaltyProgramMemberId": "0lMxx0000A000001EAA",
    "TierGroupName": "QualifyingGroup",
    "ProgramName": "baProgram",
    "TierName": "Gold",
    "TierExpirationDate": "2026-12-31"
  }
}
```

