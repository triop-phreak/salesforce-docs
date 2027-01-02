---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 479ac861c9ff7d7e4a28d973ddb9dfa810984f740fb8ef0869fe0944cbde33a3
title: Casting ConnectApi Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/apex-connectapi-casting.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-casting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28ba6a47530030e95982c9e0ad5ef7455cebd85b83055bf1f67cbec56d67761d
products:
  - Salesforce Platform
---

# Casting `ConnectApi` Objects

It may be useful to downcast some `ConnectApi` output objects to a more specific type.

This technique is especially useful for message segments, feed item capabilities, and record fields. Message segments in a feed item are typed as `ConnectApi.MessageSegment`. Feed item capabilities are typed as `ConnectApi.FeedItemCapability`. Record fields are typed as `ConnectApi.AbstractRecordField`. These classes are all abstract and have several concrete subclasses. At runtime you can use `instanceof` to check the concrete types of these objects and then safely proceed with the corresponding downcast. When you downcast, you must have a default case that handles unknown subclasses.

The following example downcasts a `ConnectApi.MessageSegment` to a `ConnectApi.MentionSegment`:



```apex
if(segment instanceof ConnectApi.MentionSegment) {
	ConnectApi.MentionSegment = (ConnectApi.MentionSegment)segment;
}
```

**important:** The composition of a feed can change between releases. Write your code to handle instances of unknown subclasses.

**See Also**

- [_Apex Reference Guide_: ChatterFeeds Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm)
- [_Apex Reference Guide_: ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm)
- [_Apex Reference Guide_: ConnectApi.MessageSegment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_msg_seg.htm)
- [_Apex Reference Guide_: ConnectApi.AbstractRecordView](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstractRecordView.htm)
