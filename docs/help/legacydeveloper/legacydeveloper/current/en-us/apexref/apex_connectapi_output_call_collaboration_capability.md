---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d1537d7ca67333e47dc17fae7c666ef1e0dd3ac71188e94edccbaa5fffbce72d
title: ConnectApi.CallCollaborationCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_call_collaboration_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_call_collaboration_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51f9ce336b3007a8a972a12261aa1613f5f43bb56539f64ad379a7e0d07b93b2
description: If a feed element has this capability, it has a recording comment.
---
# ConnectApi.CallCollaborationCapability

If a feed element has this capability, it has a recording comment.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| commentEndTime | Integer | End time of the comment on the media player, in seconds. | 51.0 |
| commentStartTime | Integer | Start time of the comment on the media player, in seconds. | 51.0 |

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")