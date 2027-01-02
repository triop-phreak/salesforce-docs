---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b198620f50a993fbdda1deb96ddb91f8a2f40aaeaeab72c566d8e3d5558f581f
title: ConnectApi.FeedElementInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-feed-element.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3aba8452534920206890345c569a03a4245b277077df51aa379edea33c8905e
products:
  - Salesforce Platform
---

# ConnectApi.FeedElementInput

Feed elements are the top-level items that a feed contains. Feeds are feed element containers.

This class is abstract and has no public constructor. You can make an instance only of a subclass.

Superclass of [ConnectApi.FeedItemInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feeditem.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`capabilities`|[`ConnectApi.​FeedElement​CapabilitiesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capabilities.md#connectapifeedelementcapabilitiesinput)|The capabilities that define auxiliary information on this feed element.|Optional|31.0|
|`feedElementType`|[`ConnectApi.​FeedElementType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedelementtype)|The type of feed element this input represents.|Required when creating a feed element<br/>Optional when updating a feed element|31.0|
|`subjectId`|String|The ID of the parent this feed element is being posted to. This value can be the ID of a user, group, or record, or the string `me` to indicate the context user.<br/>In version 45.0 and later, you can move a feed element from one public group to another by setting this property to the ID of the new public group. You can’t include or change any other properties when moving a feed element.|Required|31.0|

**See Also**  


-   [Post a Feed Element with a Mention](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-mention.html)
-   [Post a Feed Element with Existing Content](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-content.html)
-   [Post a Feed Element with a New File (Binary) Attachment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-binary.html)
-   [Define an Action Link and Post with a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-define-post-action-link.html)
-   [Define an Action Link in a Template and Post with a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-define-post-action-link-template.html)
-   [Share a Feed Element (in Version 39.0 and Later)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-share-feed-element-comment.html)
-   [Edit a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-feed-element.html)
-   [Edit a Question Title and Post](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-question-title-post.html)
-   [Post a Rich-Text Feed Element with Inline Image](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-richtext-inlineimage.html)

