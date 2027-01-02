---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f248587b243c9c06c3c61beaaecdaad18c0e86991bc0ada6682bcd869c2bc38
title: ConnectApi.EntityLinkSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-entitylinkseg.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-entitylinkseg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbc97b8c9b689fa75f427997d8538b5007bd5d97d128c9701bad3307dd7b3059
products:
  - Salesforce Platform
---

# ConnectApi.EntityLinkSegment

Entity link segment.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`motif`|[`ConnectApi.​Motif Class`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-motif.md)|A set of small, medium, and large icons that indicate whether the entity is a file, group, record, or user. The motif can also contain the object’s base color.|28.0|
|`reference`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|A reference to the link object if applicable, otherwise, `null`.|28.0|

