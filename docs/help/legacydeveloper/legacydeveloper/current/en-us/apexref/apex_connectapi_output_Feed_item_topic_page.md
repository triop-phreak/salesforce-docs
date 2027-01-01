---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a770a4c7a91f15b97b1c1bab1f5c26017337e58375851ccebb4f58c211aac111
title: ConnectApi.FeedItemTopicPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_Feed_item_topic_page.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Feed_item_topic_page.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4831f3c6ed557271d85540c0424be1db358f9c25b8e1774140fc8fe9baba8ca7
description: Feed item topic page.
---
# ConnectApi.FeedItemTopicPage

Feed item topic page.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note_important.png)

#### Important

This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.TopicsCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_topics_capability.htm "If a feed element has this capability, the context user can add topics to it. Topics help users organize and discover conversations.") is used.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| canAssignTopics | Boolean | true if a topic can be assigned to the feed item, false otherwise. | 28.0–31.0 |
| topics | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.Topic](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_topic.htm#apex_connectapi_output_topic "Topic.")\> | List of topics. | 28.0–31.0 |