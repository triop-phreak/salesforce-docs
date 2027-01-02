---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15ad91446f052fb8b6e16450ccdec4348da4be99e1b443c5de00b8d7aa814381
title: ConnectApi.EntityLinkSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-entity-link-segment.md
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

