---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6455fac74d7f47920b29776d889a39cb6245f7a5e282cca11a9c3fedbb10d5e0
title: ConnectApi.MentionSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-mention-msg-seg.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mention-msg-seg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99b6204ab99a09af29ef0f2acb5cbcc991b61daf76fc8fbe9716ae65eea89f78
products:
  - Salesforce Platform
---

# ConnectApi.MentionSegment

Mention segment.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`accessible`|Boolean|Specifies whether the mentioned user or group can see the post in which they are mentioned (`true`) or not (`false`).|28.0|
|`name`|String|Name of the mentioned user or group.|28.0|
|`record`|[`ConnectApi.​ActorWithId`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actorwithidoutput.md)|Information about the mentioned user or group.|29.0|
|`user`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|Information about the mentioned user. **Important:** In versions 29.0 and later, use the `record` property.|28.0 only<br/>In versions before 29.0, if the mention is not a user, the mention is in a `ConnectApi.TextSegment` object.|

