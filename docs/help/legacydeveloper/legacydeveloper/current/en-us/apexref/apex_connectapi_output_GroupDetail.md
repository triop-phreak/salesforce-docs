---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a5dbebb87e086d416e45e7de99319575bcd8b3ac180d253ceaef464cd7c13fcd
title: ConnectApi.ChatterGroupDetail
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_GroupDetail.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupDetail.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32958ce30baad593fafba7e20f2767325e6415df0951b7c83099de81befed10f
description: Chatter group details.
---
# ConnectApi.ChatterGroupDetail

Chatter group details.

Subclass of [ConnectApi.ChatterGroup](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_chatter_group.htm "Chatter group.").

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| fileCount | Integer | The number of files posted to the group. | 28.0 |
| information | [ConnectApi.​Group​Information](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_groupinformation.htm "Describes the Information section of the group. If the group is private, this section is visible only to members.") | Describes the Information section of the group. If the group is private, this section is visible only to members. If the context user is not a member of the group or does not have Modify All Data or View All Data permission, this value is null. | 28.0 |
| pending​Requests | Integer | The number of requests to join a group that are in a pending state. | 29.0 |

#### See Also

- [ConnectApi.ChatterGroupPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupPage.htm "Page of groups.")
- [ConnectApi.UserGroupDetailPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_group_detail_collection.htm "A page of groups that a user is a member of.")