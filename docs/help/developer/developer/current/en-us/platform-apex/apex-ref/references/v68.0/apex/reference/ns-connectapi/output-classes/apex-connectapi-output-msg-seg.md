---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f44a0ae8da7d96cde5c0a8963c8f9d429ee1361a8020a69a5c7e2d3cf61819cb
title: ConnectApi.MessageSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-msg-seg.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fd9bd72a3547bff65c8c700a35233a84e092bcabfbd06d7f134459f930a4c1c
products:
  - Salesforce Platform
---

# ConnectApi.MessageSegment

Message segment.

This class is abstract.

Superclass of:

-   [ConnectApi.ComplexSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-complex-msg-seg.md)
-   [ConnectApi.EntityLinkSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-entitylinkseg.md)
-   [ConnectApi.FieldChangeSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fieldchgmsgseg.md)
-   [ConnectApi.FieldChangeNameSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fieldchgnamemsgseg.md)
-   [ConnectApi.FieldChangeValueSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fieldchgvaluemsgseg.md)
-   [ConnectApi.HashtagSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-hash-msg-seg.md)
-   [ConnectApi.InlineImageSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-inline-image-message-segment.md)
-   [ConnectApi.LinkSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-link-link-seg.md)
-   [ConnectApi.MarkupBeginSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-markup-begin-message-segment.md)
-   [ConnectApi.MarkupEndSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-markup-end-message-segment.md)
-   [ConnectApi.MentionSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mention-msg-seg.md)
-   [ConnectApi.MoreChangesSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-morechgmsgseg.md)
-   [ConnectApi.ResourceLinkSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-resourcelink.md)
-   [ConnectApi.TextSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-txtmsgseg.md)

Message segments in a feed item are typed as `ConnectApi.MessageSegment`. Feed item capabilities are typed as `ConnectApi.FeedItemCapability`. Record fields are typed as `ConnectApi.AbstractRecordField`. These classes are all abstract and have several concrete subclasses. At runtime you can use `instanceof` to check the concrete types of these objects and then safely proceed with the corresponding downcast. When you downcast, you must have a default case that handles unknown subclasses.

**important:** The composition of a feed can change between releases. Write your code to handle instances of unknown subclasses.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`text`|String|Text-only rendition of this segment. If a client encounters an unknown message segment type, it can render this value.|28.0|
|`type`|`ConnectApi.​MessageSegment​Type` Enum|The message segment type. One of these values: <ul><li>`EntityLink`</li><li>`FieldChange`</li><li>`FieldChangeName`</li><li>`FieldChangeValue`</li><li>`Hashtag`</li><li>`InlineImage`</li><li>`Link`</li><li>`MarkupBegin`</li><li>`MarkupEnd`</li><li>`Mention`</li><li>`MoreChanges`</li><li>`ResourceLink`</li><li>`Text`</li></ul>|28.0|

**See Also**  


-   [ConnectApi.AbstractMessageBody](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-abstractmessagebody.md)

