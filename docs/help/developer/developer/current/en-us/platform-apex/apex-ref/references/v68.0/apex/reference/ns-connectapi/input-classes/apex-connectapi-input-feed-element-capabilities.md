---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e80e64ad8dcb64b95b4688592b65c830913fc3334a6adad15d4900f2a6c5f3d6
title: ConnectApi.FeedElementCapabilitiesInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 014e82deeacb928a5c534665a468305ef5526a37eb839e85bb267d60d97ef472
products:
  - Salesforce Platform
---

# ConnectApi.FeedElementCapabilitiesInput

A container for all capabilities that can be included when creating a feed element.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`associated​Actions`|[`ConnectApi.​AssociatedActions​CapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-associated-actions-capability.md)|Describes actions added to the feed element.|Optional|33.0|
|`bookmarks`|[`ConnectApi.​BookmarksCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-bookmarks-capability.md#connectapibookmarkscapabilityinput)|Describes bookmarks added to the feed element.|Optional|32.0|
|`canvas`|[`ConnectApi.​CanvasCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-canvas-capability.md#connectapicanvascapabilityinput)|Describes a canvas app added to the feed element.|Optional|32.0|
|`content`|[`ConnectApi.​ContentCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-content-capability.md#connectapicontentcapabilityinput)|Describes content added to the feed element. **Important:** This class isn’t available for feed posts in version 36.0 and later. In version 36.0 and later, use [ConnectApi.FilesCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-multiple-content-capability.md).|Optional|32.0–35.0|
|`directMessage`|[`ConnectApi.​DirectMessage​CapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-direct-message-capability.md)|Describes the direct message.|Optional|39.0|
|`extensions`|[`ConnectApi.​ExtensionsCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-extensions-capability.md)|Describes the extensions associated with the feed element.|Optional|40.0|
|`feedEntityShare`|[`ConnectApi.​FeedEntityShare​CapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-entity-share-capability.md)|Describes the feed entity shared with the feed element.|Optional|39.0|
|`files`|[`ConnectApi.​FilesCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-multiple-content-capability.md)|Describes files attached to the feed element.|Optional|36.0|
|`link`|[`ConnectApi.​LinkCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-link-capability.md#connectapilinkcapabilityinput)|Describes a link added to the feed element.|Optional|32.0|
|`poll`|[`ConnectApi.​PollCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-poll-capability.md#connectapipollcapabilityinput)|Describes a poll added to the feed element.|Optional|32.0|
|`questionAnd​Answers`|[`ConnectApi.​QuestionAndAnswers​CapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-question-and-answers-capability.md#connectapiquestionandanswerscapabilityinput)|Describes a question and answer capability added to the feed element.|Optional|32.0|
|`status`|[`ConnectApi.​StatusCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-status-capability.md)|Describes the status of the feed element.|Optional|44.0|
|`topics`|[`ConnectApi.​TopicsCapability​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-topics-capability.md)|Describes topics assigned to the feed element.|Optional|38.0|

**See Also**  


-   [ConnectApi.FeedElementInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element.md)

