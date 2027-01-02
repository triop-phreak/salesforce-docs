---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6887018713548c523985171d26dacaee77e7a91a28cc47fa87ed46a49e3a98a9
title: ConnectApi.EntityLinkSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-entity-link-segment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-entity-link-segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86d3cabf094b1da618a897dbb5847334767196ec17c2480c323a0c4789ac3eb5
products:
  - Salesforce Platform
---

# ConnectApi.EntityLinkSegmentInput

An entity link segment.

Subclass of [ConnectApi.MessageSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-messagesegmentinput.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`entityId`|String|ID of the entity to link to.<br/>Only users with access to the entity see it. It’s hidden for users without access.|Required|43.0|

