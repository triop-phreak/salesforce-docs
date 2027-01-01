---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ea838585fb1a963b5ade96ab043674102f30e84ec0686ccf1746340a9afea5b2
title: ConnectApi.ReadByCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_read_by_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_read_by_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56dc046c0e5a66e5f70e9bae259e40583dccec879a36ef03341199eedc9a8aa0
description: If a feed element has this capability, the context user can mark it as read.
---
# ConnectApi.ReadByCapability

If a feed element has this capability, the context user can mark it as read.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| isReadByMe | Boolean | Specifies whether the feed element has been read (true) or not (false) by the context user. | 40.0 |
| lastReadDateByMe | Datetime | Last date when the feed element was marked read for the context user in ISO 8601 format. Otherwise, null. | 40.0 |
| page | [ConnectApi.​ReadByPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_read_by_collection.htm#apex_connectapi_output_read_by_collection "A collection of information about who read the feed element and when.") | First page of information about who read the feed element and when. | 40.0 |

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")