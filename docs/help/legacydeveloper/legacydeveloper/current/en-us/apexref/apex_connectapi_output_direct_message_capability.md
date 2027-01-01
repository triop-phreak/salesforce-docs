---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b21bcf9929eeedc8d91a3228bdcb86e56f37bfe343a2c5e52faf3cd1ba4785de
title: ConnectApi.DirectMessageCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_direct_message_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0eb50ec19b5a7b0a025a0d1acd522a2993c06d341c9fb197017d1ec28b9f94ea
description: If a feed element has this capability, it’s a direct message.
---
# ConnectApi.DirectMessageCapability

If a feed element has this capability, it’s a direct message.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| memberChanges | [ConnectApi.DirectMessageMemberActivityPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_membership_activity_collection.htm "A page of direct message member activities.") | Member activities of the direct message, with the most recent activity first. | 40.0 |
| members | [ConnectApi.​DirectMessage​MemberPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_member_collection.htm#apex_connectapi_output_direct_message_member_collection "A collection of direct message members.") | Members included in the direct message. | 39.0 |
| originalMembers | [ConnectApi.​DirectMessage​MemberPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_member_collection.htm#apex_connectapi_output_direct_message_member_collection "A collection of direct message members.") | Original members of the direct message. | 40.0 |
| subject | String | Subject of the direct message. | 39.0 |

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")