---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 100d0ecd813044d8834321d758fed9c1edb7633d96b1b016409051685aa367ea
title: ConnectApi.ChatterStream
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_feed_stream.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_stream.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45e0ad61fcbbe309e2015b9ede04d661eb3422e5c6b23e18415a8ff4d8ef8636
description: A Chatter feed stream.
---
# ConnectApi.ChatterStream

A Chatter feed stream.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| community | [ConnectApi.CommunitySummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_community_summary.htm "Summary of an Experience Cloud site.") | Experience Cloud site where the stream is. | 41.0 |
| createdDate | Datetime | Date the stream was created. | 39.0 |
| description | String | Description of the stream. | 39.0 |
| id | String | 18-character ID of the stream. | 39.0 |
| name | String | Name of the stream. | 39.0 |
| subscriptions | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.FeedEnabledEntity](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_enabled_entity_summary.htm "An entity that can have feeds associated with it.")\> | List of entities whose feeds are included in the stream. | 39.0 |
| url | String | URL to the stream. | 39.0 |

#### See Also

- [ConnectApi.ChatterStreamPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_stream_collection.htm "A collection of Chatter feed streams.")