---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 41dec447eee89b5f7baf048f1a9c2a0625bc62561017fdb739bce19075771996
title: ConnectApi.DirectMessageMemberActivityPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_direct_message_membership_activity_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_membership_activity_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e996844226a46a3d7d73743574ba5dd56df6082e2334defed3520d29f2378646
description: A page of direct message member activities.
---
# ConnectApi.DirectMessageMemberActivityPage

A page of direct message member activities.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| activities | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​DirectMessage​MemberActivity](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_membership_activity.htm#apex_connectapi_output_direct_message_membership_activity "Direct message member activity.")\> | Collection of direct message member activities. | 40.0 |
| currentPageToken | String | Token identifying the current page. | 40.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 40.0 |
| nextPageToken | String | Token identifying the next page, or null if there isn’t a next page. | 40.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 40.0 |

#### See Also

- [ConnectApi.DirectMessageCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_capability.htm "If a feed element has this capability, it’s a direct message.")