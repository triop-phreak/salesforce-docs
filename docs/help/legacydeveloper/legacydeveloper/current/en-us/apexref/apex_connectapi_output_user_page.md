---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 002682b07c8c2eb2837548699b5a26013e7e1dae143e855c134e00172d3a210a
title: ConnectApi.UserPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_page.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_page.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b37b7e9fef9a65af41eaf01336c71fbc8d8a8978ad46ceb2de0af0772c8519c5
description: Page of users.
---
# ConnectApi.UserPage

Page of users.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | Integer | Token identifying the current page. | 28.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 28.0 |
| nextPageToken | Integer | Token identifying the next page, or null if there isn’t a next page. | 28.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 28.0 |
| previousPageToken | Integer | Token identifying the previous page, or null if there isn’t a previous page. | 28.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 28.0 |
| users | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.UserDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_detail.htm#apex_connectapi_output_user_detail "Details about a user in an org.")\> | List of user detail information. If the context user doesn’t have permission to see a property, the property is set to null. | 28.0 |