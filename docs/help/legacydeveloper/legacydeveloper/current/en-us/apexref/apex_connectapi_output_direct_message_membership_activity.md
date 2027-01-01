---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: caf6f45e5c5e46d0bfc90bee3fd10ef72ba1cf3d9b94f469e7f612ca42dc9dad
title: ConnectApi.DirectMessageMemberActivity
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_direct_message_membership_activity.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_membership_activity.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d6d887911027f0d03aafe9cad3ebd3d2519dcb5e28395a38c249f75bd8a432e
description: Direct message member activity.
---
# ConnectApi.DirectMessageMemberActivity

Direct message member activity.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| activityDate | Datetime | Direct message member activity date. | 40.0 |
| actor | [ConnectApi.​UserSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm#apex_connectapi_output_user_summary "User summary.") | User who changed the direct message membership. | 40.0 |
| membersAdded | [ConnectApi.​DirectMessage​MemberPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_member_collection.htm#apex_connectapi_output_direct_message_member_collection "A collection of direct message members.") | Members added to the direct message as part of the activity. | 40.0 |
| membersRemoved | [ConnectApi.​DirectMessage​MemberPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_member_collection.htm#apex_connectapi_output_direct_message_member_collection "A collection of direct message members.") | Members removed from the direct message as part of the activity. | 40.0 |

#### See Also

- [ConnectApi.DirectMessageMemberActivityPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_membership_activity_collection.htm "A page of direct message member activities.")