---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a00b29caaf6d1b7e77b6b0e459c43657138749f6288ce18b796d086fb32dfdd
title: Unmerge Memberships Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-unmerge-memberships.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-unmerge-memberships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfd18845093e4f5340c23d8e0d518d4c2201728743efea2ef950e9c376042583
products:
  - Loyalty Management
---

# Unmerge Memberships Action

Unmerges loyalty program member records have a Merged status. The action unmerges memberships that are in the Merged status from the membership that it was previously merged with. After the unmerge is complete, the status of the Loyalty Program Member Merge record that was created during the merge is changed to Unmerged. The members are reassigned to the tier that was assigned to them before the merge. They are also credited with the points and transferred the vouchers they had before the membership was merged.

For more information about how the unmergeLoyaltyProgramMembership action unmerges loyalty program memberships, see [Unmerge Memberships](https://help.salesforce.com/articleView?id=merge_membership_unmerge_action.htm) in Salesforce Help.

This action is available in API version 56.0 and later for users in orgs where Loyalty Management is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/unmergeLoyaltyProgramMembership`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`mergedLoyaltyProgramMemberId`|ID|Required. The ID of the merged loyalty program member record to be unmerged.|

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
      "mergedLoyaltyProgramMemberId":"0lMT100000001JnMAK"
   } ]
}
```

**Sample Response**


```nolang
[ {
  "actionName" : "unmergeLoyaltyProgramMembership",
  "errors" : null,
  "isSuccess" : true
} ]
```

**See Also**  


-   [SOAP API Developer Guide: Core Data Types Used in API Calls](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm)

