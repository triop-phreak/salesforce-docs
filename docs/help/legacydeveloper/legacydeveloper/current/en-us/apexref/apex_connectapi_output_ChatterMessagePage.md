---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 553aa089e88fd5e4a032a9e2ef7b539ea679a425f824121c15122c4aef1aaa71
title: ConnectApi.ChatterMessagePage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_ChatterMessagePage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterMessagePage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 635c7ab656a8126ec58aca476123e6224fa85a4e722febf964bc742d7404dcf3
description: Chatter message page.
---
# ConnectApi.ChatterMessagePage

Chatter message page.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | String | Token identifying the current page. | 29.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 29.0 |
| messages | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ChatterMessage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterMessage.htm#apex_connectapi_output_ChatterMessage "Chatter message.")\> | Messages on the current page. | 29.0 |
| nextPageToken | String | Token identifying the next page, or null if there isn’t a next page. | 29.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 29.0 |

#### See Also

- [ConnectApi.ChatterConversation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterConversation.htm "Chatter conversation.")