---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 23f359e83936872d568c51fd22f311a357a64d2d5647fc8bf087d7ef85e790c8
title: ConnectApi.MentionCompletionPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_mention_completion_page.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_mention_completion_page.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b20f163e48b4d220377d1b0334f3146205f14e70d705d9b18a28af6716c6271
description: Paginated list of Mention Completion response bodies.
---
# ConnectApi.MentionCompletionPage

Paginated list of Mention Completion response bodies.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 29.0 |
| mentionCompletions | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.MentionCompletion](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_mention_completion.htm#apex_connectapi_output_mention_completion "Information about a record that could be used to @mention a user or group.")\> | A list of mention completion proposals. Use these proposals to build a feed post body. | 29.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 29.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 29.0 |