---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f202dc9fa1831ae3b61cfed20e0fbc34067a7145c8d4944fe6b60f654d398124
title: ConnectApi.MentionSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-mentionmsgseg.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-mentionmsgseg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de128b50776094803bd974f401dc6026af3fce212ee420439907c118424e6c38
products:
  - Salesforce Platform
---

# ConnectApi.MentionSegmentInput

Include an @mention of a user or group in a feed post or comment. When creating a feed post or comment, you can include up to 25 mentions.

Subclass of [ConnectApi.MessageSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-messagesegmentinput.md).

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`id`|String|ID of the user or group to mention.<br/>To mention a user, use either `id` or `username`. You can’t include both.<br/>To mention a group, you must use `id`.|28.0<br/>Groups are available in 29.0.|
|`username`|String|User name of the user to mention.<br/>To mention a user, use either `id` or `username`. You can’t include both.|38.0|

**See Also**  


-   [ConnectApi.MessageBodyInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-msgbody.md)

