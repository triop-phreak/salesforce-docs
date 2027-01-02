---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7419c983417638dfadef3093f224a11024f655b2db4696d610508c32fafdd23f
title: Get Member's Active Segments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-get-member-active-segments.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-get-member-active-segments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00b3169ca4997de030c1f0f39f76bd63dbeff48c68af329093d4c8492f8b7013
products:
  - Loyalty Management
---

# Get Member's Active Segments

Retrieve active Data Cloud market segments that a loyalty program member is a part of.

For more information about how the `getMemberActiveSegments` action can be used to process transaction journals and apply promotions, see [Get a List of Member's Active Segments for a Member](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_action_member_segment.htm&type=5) in Salesforce Help.

This action is available in API version 55.0 and later for users in orgs where either B2C - Loyalty, B2C - Loyalty Plus, Loyalty Management - Growth, or Loyalty Management - Plus license and Data Cloud are enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/getMemberActiveSegments`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`loyaltyProgramMemberID`|ID|Required. The ID of the loyalty program member to retrieve associated active segments for.|
|`segmentIds`|ID|A comma-delimited list of segmentIds to retrieve for the specified member's associated segments.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`memberSegmentIDs`|string|A comma-delimited list of the active segment IDs that the specified loyalty program member is a part of. If no segments are specified in the request, the action returns segments from the default data space.|

## Example

**Sample Request**


```nolang
{
   "inputs": [ {
      "loyaltyProgramMemberID":"0lVxx000000016GMAQ"
   } ]
}
```

**Sample Response**


```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{
        "memberSegmentIDs":"0lvxx00004000001AAB"}
   }
}
```

