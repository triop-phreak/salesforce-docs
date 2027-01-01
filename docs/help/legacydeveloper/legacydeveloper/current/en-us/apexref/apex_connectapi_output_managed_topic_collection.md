---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 42e578e0b99296708dd1acc64eff6beafd859f169293769e575a1a2f091308cb
title: ConnectApi.ManagedTopicCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_topic_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_topic_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d25ccd014c829ff8e691f2fc4c34f8021a783bda4e9970830f9736ce145bc1c
description: A collection of managed topics.
---
# ConnectApi.ManagedTopicCollection

A collection of managed topics.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 32.0 |
| managedTopics | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ManagedTopic](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_topic.htm#apex_connectapi_output_managed_topic "Represents a managed topic in an Experience Cloud site.")\> | List of managed topics. | 32.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 44.0 |