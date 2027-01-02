---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ccb745219b4babae8aed333f3a1c28cf8e71a3727ab4bbad653993fe849d9ef
title: GroupRampActionEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/grouprampactionenum/apex-enum-revsalestrxn-grouprampactionenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-revsalestrxn-grouprampactionenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eeba4fb76a9eb8a9909179c0f4c06fde63ee3eee567e63aef9eb722ab42cea8
products:
  - Revenue Cloud
---

# GroupRampActionEnum Enum

Specifies the action ‌that you want to perform on group ramp segments. Additionally, you can also convert a non-ramped group into a ramped group.

## Enum Values

The `RevSalesTrxn.GroupRampActionEnum` enum includes these values.

|Value|Description|
|-----|-----------|
|`AddProducts`|Specifies to add rampable products to group ramp segments.|
|`DeleteProducts`|Specifies to delete ramped products.|
|`EditGroup`|Specifies to convert a non-ramped group into a group ramp segment, or edit group ramp segment attributes such as name and description, except the start and end dates.|
|`EditRampSchedule`|Specifies to edit details of the group ramp segments, including start and end dates.|
|`DeleteSegment`|Specifies to delete the first or last segment in a group ramp schedule.|
|`ConvertToNonRampedGroup`|Specifies to convert the first or last group ramp segment into a non-ramped group.|

Example `AddProducts`:



Example `DeleteProducts`:



Example `EditGroup`:



Example `EditRampSchedule`:



Example `DeleteSegment`:



Example `ConvertToNonRampedGroup`:



To add or delete ramped line items from multiple group ramp segments, pass all the applicable values in the `graph` request. To refer to Connect API examples that specify actions to create ramp deals for groups, see [Group Ramp Action Input](https://developer.salesforce.com/docs/business-apis/requests/connect-requests-group-ramp-action-input.md).

