---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 83468e7c8d3fdaebab412bd9937b3b71bbb0da1bb7669f098c5b89ab89c7d6b0
title: ConnectApi.ChatterConversationPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_ChatterConversationPage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterConversationPage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b490fbdac540afbe56e1c87645fbf12ce0ba60f517e9940e5ce35eda98152f8
description: Chatter conversation page.
---
# ConnectApi.ChatterConversationPage

Chatter conversation page.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| conversations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ChatterConversationSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterConversationSummary.htm#apex_connectapi_output_ChatterConversationSummary "Chatter conversation summary.")\> | List of conversations on the page. | 29.0 |
| currentPageToken | String | Token identifying the current page. | 29.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 29.0 |
| nextPageToken | String | Token identifying the next page, or null if there isn’t a next page. | 29.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 29.0 |