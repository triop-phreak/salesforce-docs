---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 552f4ae1f1aadb6f7e11fdb2daddb048db5a6627b53a2c6c869e5c3bda795786
title: ConnectApi.StreamSubscriptionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-stream-subscription.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-stream-subscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10fee84babeaa4fa081c1824a7c65fb5f68c6674c3e34ee017180977e087d200
products:
  - Salesforce Platform
---

# ConnectApi.StreamSubscriptionInput

An entity to subscribe to for a Chatter feed stream.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`entityId`|String|The ID of any feed-enabled entity, such as a group, record, or user, that the context user can access. When subscribed, the entity’s feed is included in the feed stream.|Required|39.0|

**See Also**  


-   [ConnectApi.ChatterStreamInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-stream.md)

