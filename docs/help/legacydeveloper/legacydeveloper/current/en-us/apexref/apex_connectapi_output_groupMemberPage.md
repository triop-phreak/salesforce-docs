---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d31dee9e7ae55e8e117a0263a0dc74e66c06eb7e66ff005cf19060ee40c0c193
title: ConnectApi.GroupMemberPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_groupMemberPage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_groupMemberPage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 741353526507ad234dc128885b2da5bf30b46cdbc1aae7da34111539e067290d
description: Page of group members.
---
# ConnectApi.GroupMemberPage

Page of group members.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 28.0 |
| members | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.GroupMember](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Group_Member_Output.htm#apex_connectapi_output_Group_Member_Output "Member of a group.")\> | List of group members. | 28.0 |
| myMembership | [ConnectApi.Reference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm "Reference to a record.") | If the context user is a member of this group, returns information about that membership, otherwise, null. | 28.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 28.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 28.0 |
| totalMemberCount | Integer | Total number of group members across all pages. | 28.0 |