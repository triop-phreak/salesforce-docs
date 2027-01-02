---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32b1ae5195b98544706d1b5fa89729f334bfa2da68257ab0a53cb11e97b58fe4
title: Generate Referral Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-generate-referral-code.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-generate-referral-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c76f4a65df9f05612caf0bb65277f9304b4d80c99e520d86933210ed6a727ebb
products:
  - Loyalty Management
---

# Generate Referral Code

Generate a referral code for a loyalty program member.

**note:** If a loyalty program member already has a referral code, generating another code replaces the existing one.

This action is available in API version 57.0 and later for users with the Loyalty Management license.

## Supported REST HTTP Methods

**URI:**`/services/data/vXX.X/actions/standard/generateMemberReferralCode`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:**`Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`LoyaltyProgramMemberId`|String|Required. ID of the loyalty program member to generate the referral code for.|

**Note:** Specify an array of member IDs in the JSON request to generate referral codes for multiple members.

## Outputs

None.

## Example

**Sample Request**


```nolang
{
   "inputs":[{
      "LoyaltyProgramMemberId":"0lMxx0000A000001EAA"
   }, {
      "LoyaltyProgramMemberId":"0lQxx0000B000001EBS"
   }]
}
```

