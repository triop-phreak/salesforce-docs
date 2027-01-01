---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: bd3a015c6cca3bd5dcf66245db922dad9d3b5908a59d451d803329e7b6b26e9f
title: ConnectApi.ChatterConversationSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_ChatterConversationSummary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterConversationSummary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99abbc86afad6b5b183b7211db08d1cf81a2afa082dff96ec22f1b57067ae0c5
description: Chatter conversation summary.
---
# ConnectApi.ChatterConversationSummary

Chatter conversation summary.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| id | String | ID for the conversation summary. | 29.0 |
| latestMessage | [ConnectApi.ChatterMessage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterMessage.htm "Chatter message.") | Contents of the latest message. | 29.0 |
| members | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.UserSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm#apex_connectapi_output_user_summary "User summary.")\> | List of members in the conversation. | 29.0 |
| read | Boolean | Specifies if the conversation is read (true) or not read (false). | 29.0 |
| url | String | Connect REST API URL to the conversation summary. | 29.0 |

#### See Also

- [ConnectApi.ChatterConversationPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterConversationPage.htm "Chatter conversation page.")