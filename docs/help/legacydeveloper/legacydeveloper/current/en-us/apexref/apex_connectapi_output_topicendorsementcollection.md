---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b594e8bd9fbf22b04b5c189ce9bf9cf9afaf1bd66656c863d76cd492ac3abc69
title: ConnectApi.TopicEndorsementCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_topicendorsementcollection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_topicendorsementcollection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69dbf3b44ec206c42bc00efe1f9111148c332805f4cb269bf07e953b5ce4f02a
description: Collection of topic endorsement response bodies.
---
# ConnectApi.TopicEndorsementCollection

Collection of topic endorsement response bodies.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 30.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 30.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 30.0 |
| topicEndorsements | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.Topic](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_topic.htm#apex_connectapi_output_topic "Topic.")\> | List of topic endorsements. | 30.0 |