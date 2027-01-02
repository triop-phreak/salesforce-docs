---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 899771775da9f84da986d37e52d336e63d3a7e97b35b44888f0e5d2241e5597d
title: ConnectApi.StatusCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-status-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-status-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9231561f52c3aea06e3ef3702f78a9ccec32444c3cae0c9a0a0d0ee0bd53eb1b
products:
  - Salesforce Platform
---

# ConnectApi.StatusCapability

If a feed post or comment has this capability, it has a status that determines its visibility.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`feedEntityStatus`|[`ConnectApi.​FeedEntityStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedentitystatus)|Status of the feed post or comment. Values are:<ul><li>`Draft`—The feed post isn’t published but is visible to the author and users with Modify All Data or View All Data permission. Comments can’t be drafts.</li><li>`Isolated`—The feed post or comment is isolated, and only admins can see it.</li><li>`PendingReview`—The feed post or comment isn’t approved yet and therefore isn’t published or visible.</li><li>`Published`—The feed post or comment is approved and visible.</li></ul>|37.0|
|`isApprovable​ByMe`|Boolean|Specifies whether the context user can change the status of the feed post or comment.|37.0|

**See Also**  


-   [ConnectApi.CommentCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comment-capabilities.md)
-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

