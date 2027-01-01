---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f008f54562b6ddcad915df2836cef8943cdb921224b1c4d545c53f340ae81966
title: ConnectApi.ChatterGroupPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_GroupPage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupPage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbdf8cf7211b92480fc210003459bc2ac4a8f631352b357c1d07ab0673592322
description: Page of groups.
---
# ConnectApi.ChatterGroupPage

Page of groups.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 28.0 |
| groups | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ChatterGroupDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupDetail.htm#apex_connectapi_output_GroupDetail "Chatter group details.")\> | List of group details. | 28.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 28.0 |
| previous​PageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 28.0 |