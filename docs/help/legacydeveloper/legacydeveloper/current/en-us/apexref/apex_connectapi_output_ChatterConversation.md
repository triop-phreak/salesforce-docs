---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d9464bd79ce3b6850b88c08f8e88e5cf3140e9dd310bce5c61cf4e35f7983f88
title: ConnectApi.ChatterConversation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_ChatterConversation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterConversation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d10b2be3ec6a4841b9df327371c1eb87baff3c1f3b95b95d18a8122293b9818
description: Chatter conversation.
---
# ConnectApi.ChatterConversation

Chatter conversation.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| conversationId | String | ID for the conversation. | 29.0 |
| conversationUrl | String | Connect REST API URL identifying the conversation. | 29.0 |
| members | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.UserSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm#apex_connectapi_output_user_summary "User summary.")\> | List of users in the conversation. | 29.0 |
| messages | [ConnectApi.ChatterMessagePage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ChatterMessagePage.htm "Chatter message page.") | Content of the conversation. | 29.0 |
| read | Boolean | Specifies if the conversation is read (true) or not read (false). | 29.0 |