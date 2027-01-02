---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbccb251b1aa07b1e4dda5cdd99b58d2cfd1aa3cec1cdbae4577e37e14a78628
title: ConnectApi.HashtagSegmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-hashtag.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-hashtag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83fe30b9f576012ec44c50bbe5b2cf41dbb25b406900d1551ba30ca7826ad80e
products:
  - Salesforce Platform
---

# ConnectApi.HashtagSegmentInput

Include a hashtag in a feed item or comment.

Subclass of [ConnectApi.MessageSegmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-messagesegmentinput.md).

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`tag`|String|Text of the hash tag without the # (hash tag) prefix. Closing square brackets ( ] ) are not supported in hash tag text. If the text contains a closing square bracket ( ] ), the hash tag ends at the bracket.|28.0|

**See Also**  


-   [ConnectApi.MessageBodyInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-msgbody.md)

