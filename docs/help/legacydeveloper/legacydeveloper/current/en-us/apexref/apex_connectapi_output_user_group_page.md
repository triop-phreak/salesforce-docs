---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7a2c19aeb44cd1fd3fcf249bf07ae437ef103c441a3d6c0cf82f4bb0dd270a89
title: ConnectApi.UserGroupPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_group_page.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_group_page.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f2f6cab7ef09e4e5928356c7ebf8f441a9e1b5c0bd3b736cc5baeb43971af8f
description: A paginated list of groups the context user is a member of.
---
# ConnectApi.UserGroupPage

A paginated list of groups the context user is a member of.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 28.0 |
| groups | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ChatterGroupSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupSummary.htm#apex_connectapi_output_GroupSummary "Chatter group summary.")\> | List of groups. | 28.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 28.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 28.0 |
| total | Integer | Total number of groups across all pages. | 28.0 |