---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a6af4cfad66aec332dce7d9f6f16e7b2d94e61b1f7285fb464965c7841e20427
title: ConnectApi.FeedEntityShareCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_feed_entity_share_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_entity_share_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20830ea021805f95e5aa06780318d3050efaaed8585f5b703d98e97ed66a9148
description: If a feed element or comment has this capability, a feed entity is shared with it.
---
# ConnectApi.FeedEntityShareCapability

If a feed element or comment has this capability, a feed entity is shared with it.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| feedEntity | [ConnectApi.​FeedEntity​Summary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_entity_summary.htm#apex_connectapi_output_feed_entity_summary "The summary of a feed entity that is shared with a feed element.") | The summary of the feed entity that is shared with the feed element or comment. | 39.0 |

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")