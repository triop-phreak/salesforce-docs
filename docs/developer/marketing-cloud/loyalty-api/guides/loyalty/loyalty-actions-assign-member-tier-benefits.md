---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d46a05859c7c7f5b0b1014fb50f31987b072687bfe0763609f7ab44109487e6
title: Assign Member Tier Benefits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-assign-member-tier-benefits.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-assign-member-tier-benefits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd6f8426ca8cee9d99237888bd595e729d0d01b34b0ed5ddddbc9cd5b1d683af
products:
  - Loyalty Management
---

# Assign Member Tier Benefits

Assign benefits to a loyalty program members based on their member’s tier for benefits that are associated with a Benefit Action.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/assignMemberTierBenefits`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`LoyaltyProgramMemberId`|ID|Required. ID of the loyalty program member to associate with the benefits.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`MemberBenefits`|string[]|The benefits associated with the member.|

## Example

**Sample Request**


```nolang
{
   "inputs":[{
      "LoyaltyProgramMemberId":"0lMR00000000001OAA"
   }]
}
```

**Sample Response**


```nolang
{
   "actionName":"assignTierBenefits",
   "errors":null,
   "isSuccess":true,
   "outputValues": { 
        "MemberBenefits": [
             '0hWR00000000001OAA',
             '0hWR00000000001OAB',
             '0hWR00000000001OAC'
        ]
   }
}
```

