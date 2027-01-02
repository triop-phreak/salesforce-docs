---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1de8617e68dd5caa1e08d60811a89d6a2bae160ff5fc196f09fe8335f2da6908
title: Merge Memberships Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-merge-memberships.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-merge-memberships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29cf9b2a05d700eee15842e88a227a0630de5b3932f79e0a587fa9c20ac37ebd
products:
  - Loyalty Management
---

# Merge Memberships Action

Merges two active loyalty program member records that belong to the same loyalty program. Out of the two memberships, one is source membership and the other is the target membership. After the merge is complete, the status of the source membership is changed to Merged and the status of the target membership remains active.

By default, all the transaction journals and points of the source member are transferred to the target member after the merge. Optionally, you can:

-   Transfer all the vouchers of source member to the target member.
-   Assign the higher current tier between the source and target members to the target member.

For more information about how the mergeLoyaltyProgramMembership action merges loyalty program memberships, see [Merge Memberships](https://help.salesforce.com/articleView?id=merge_membership_merge_action.htm) in Salesforce Help.

This action is available in API version 56.0 and later for users in orgs where Loyalty Management is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/mergeLoyaltyProgramMembership`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`reasonForMergingMemberships`|String|Required. The reason why the source loyalty program member is to be merged with the target loyalty program member.|
|`shouldSetHigherCurrentTierForTargetMember`|Boolean|Indicates whether the tier for the target record is set to the source record's tier when the source tier is higher than the target record's current tier across all groups (`true`) or not (`false`). The default value is `false`.|
|`shouldTransferVouchers`|Boolean|Indicates whether all vouchers that belong to the source loyalty program member must be transferred to the target loyalty program member (`true`) or not (`false`). The default value is `false`.|
|`sourceLoyaltyProgramMemberId`|ID|Required. The ID of the loyalty program member record to be merged with the target loyalty program member record. The status of the source loyalty program member record is set to `Merged` after the merge is complete.|
|`targetLoyaltyProgramMemberId`|ID|Required. The ID of the loyalty program member record to remain active for the member after the merge is complete. The qualifying and non-qualifying points accrued by the source member are added to the respective points balances of the target member record.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`errors`|List\<String>|A list of error messages if the operation fails.|
|`isSuccess`|Boolean|Indicates whether the operation is successful or not.|

## Examples

**Sample Request**


```nolang
{
   "inputs": [ {
      "reasonForMergingMemberships": "Test Merge",
      "shouldSetHigherCurrentTierForTargetMember": true,
      "shouldTransferVouchers": true,
      "sourceLoyaltyProgramMemberId":"0lMT100000001JnMAK",
      "targetLoyaltyProgramMemberId":"0lMT100000001JnMAI"
   } ]
}
```

**Sample Response**


```nolang
[ {
  "actionName" : "mergeLoyaltyProgramMembership",
  "errors" : null,
  "isSuccess" : true
} ]
```

**See Also**  


-   [SOAP API Developer Guide: Core Data Types Used in API Calls](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm)

