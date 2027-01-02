---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffc1203f16e831e3d792767fa0bad37f0334896396a42d69e744a34fd7431d04
title: Transfer Member Points to Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-transfer-member-points-to-groups-action.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-transfer-member-points-to-groups-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5084605efa869e0c452f471f00ff30c4f508fecbb8ce1fd78bec12182357aa5d
products:
  - Loyalty Management
---

# Transfer Member Points to Groups

Transfers Individual or Corporate type members’ points contributions to the members’ associated groups.

For more information about this action, see [Transfer Member Points to Groups](https://help.salesforce.com/articleView?id=loyalty_member_group_action.htm) in Salesforce Help.

This action is available in API version 53.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/transferMemberPointsToGroups`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`JournalId`|ID|Required. The transaction journal from which points must be transferred to groups. The transaction journal must be associated to either an Individual or a Corporate type member. The points are transferred to the member’s associated groups.|

## Example

**Sample Request**


```nolang
{
  "inputs": [
    {
      "JournalId":"0lMxx0000A000001EAA"
    }
  ]
}
```

**Sample Response**


```nolang
{ 
      "actionName":"transferMemberPointsToGroups",
      "errors":null,
      "isSuccess":true
   }
}
```

