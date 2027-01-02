---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d23596bb5ffcc840def80120aaefa921fa14612960f2b6f41f4678fd43fe411c
title: ConnectApi.MoreChangesSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-morechgmsgseg.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-morechgmsgseg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64e946b3c8770b4a6309dfedfc9a0594ff3fa9def92c9f682a5a7cbf539163f3
products:
  - Salesforce Platform
---

# ConnectApi.MoreChangesSegment

In feed items with a large number of tracked changes, the message is formatted as: “changed A, B, and made X more changes.” The `MoreChangesSegment` contains the “X more changes.”

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`moreChanges`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.FieldChangeSegment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fieldchgmsgseg.md#connectapifieldchangesegment)>|Complete list of tracked changes.|29.0|
|`moreChangesCount`|Integer|Number of additional changes.|28.0|

