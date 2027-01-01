---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: df596df86f48ae7e0a5826fc434441f0328daacf53241cbb64007373acc2d5b0
title: ConnectApi.UserGroupDetailPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_group_detail_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_group_detail_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ddedbcb7e4687f57dd6f93cb97a2fbddedbbe6eff5f382d08438b965ba63484
description: A page of groups that a user is a member of.
---
# ConnectApi.UserGroupDetailPage

A page of groups that a user is a member of.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | URL to the current page. | 45.0 |
| groups | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ChatterGroupDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupDetail.htm "Chatter group details.")\> | Collection of groups that the user is a member of. | 45.0 |
| nextPageUrl | String | URL to the next page, or null if there is no next page. | 45.0 |
| previousPageUrl | String | URL to the previous page, or null if there is no previous page. | 45.0 |
| total | Integer | Total number of groups that the user is a member of. | 45.0 |