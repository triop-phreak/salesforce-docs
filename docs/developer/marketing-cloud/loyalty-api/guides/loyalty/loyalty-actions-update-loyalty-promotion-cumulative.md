---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c8906aa47b8368a8b6a3b3a39ea0e8aabf16d379a5d6c4125cfb598be6c0028
title: Update Member Progress for Cumulative Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-update-loyalty-promotion-cumulative.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-update-loyalty-promotion-cumulative.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb98b68cfd156d7b9fdb621583833191cadba5419d170ef3ed3031ba29bb390d
products:
  - Loyalty Management
---

# Update Member Progress for Cumulative Promotion

Update the progress made by a loyalty program member towards attaining a Cumulative type promotion. The action creates a Loyalty Program Member Promotion record if the promotion isn't associated with the member.

For more information about this action, see [Update the Member's Progress Towards Attaining a Cumulative Promotion](https://help.salesforce.com/articleView?id=loyalty_promotion_action_cumulative.htm) in Salesforce Help.

This action is available in API version 53.0 and later for users in orgs where either B2C - Loyalty, B2C - Loyalty Plus, Loyalty Management - Growth, or Loyalty Management - Advanced license is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/updateProgressForCumulativePromotionUsage`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`loyaltyProgramMemberId`|ID|Required. ID of the loyalty program member who progress towards attaining a cumulative promotion must be updated.|
|`promotionId`|ID|Required. ID of the Cumulative type promotion for which member's progress must be updated.|
|`usageIncrementForCumulativePromotion`|integer|Required. The value or quantity that must be added to member's usage towards attaining the promotion.For example, if the target of a promotion is 10 units and the member has previously purchased 1 unit. Now the member has purchased 4 units. In this scenario, the input must be 4 and not 5 (1+4).|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`cumulativeUsageTarget`|integer|The target value or quantity which members must achieve to attain the promotion.|
|`updatedCumulativeUsageCompleted`|integer|The updated value or quantity by which the member has progressed towards attaining the promotion.For example, if the target of a promotion is 10 units and the member has previously purchased 1 unit. Now the member has purchased 4 units. In this scenario, the output is 5.|

## Example

**Sample Request**


```nolang
{
"inputs" : [
     {
"loyaltyProgramMemberId" : "0lMRxx0000006MfMAI",
"promotionId": "0c8xx00000002MqIAI",
"usageIncrementForCumulativePromotion": 4
   }
]
}
```

**Sample Response**


```nolang
[ {
  "actionName" : "updateProgressForCumulativePromotionUsage",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : {
    "cumulativeUsageTarget" : 10,
    "updatedCumulativeUsageCompleted" : 5
  }
} ]
```

