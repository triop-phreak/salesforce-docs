---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2303519c76a8c19fe5c0705e53c8775f3f4bb287e062baba6afa3ab209384eea
title: ConnectApi.DirectMessageMemberPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_direct_message_member_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_member_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe2c3d1cd51a921ec5ecc61589e2f7594cd20fdf2816570272375eff2bee3cad
description: A collection of direct message members.
---
# ConnectApi.DirectMessageMemberPage

A collection of direct message members.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | String | Page token to access the current page of direct message members. | 39.0 |
| currentPageUrl | String | URL to the current page of direct message members. | 39.0 |
| nextPageToken | String | Page token to access the next page of direct message members. | 39.0 |
| nextPageUrl | String | URL to the next page of direct message members. | 39.0 |
| users | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​UserSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm#apex_connectapi_output_user_summary "User summary.")\> | Collection of direct message members. | 39.0 |

#### See Also

- [ConnectApi.DirectMessageCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_capability.htm "If a feed element has this capability, it’s a direct message.")
- [ConnectApi.DirectMessageMemberActivity](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_direct_message_membership_activity.htm "Direct message member activity.")