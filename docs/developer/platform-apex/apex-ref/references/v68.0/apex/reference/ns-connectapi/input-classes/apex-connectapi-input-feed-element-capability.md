---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 991f7b089fe92c7f047443d0817d10735493e089ec7269de1cab0f91223ae940
title: ConnectApi.FeedElementCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: beaf4408f58d97d470c9acf3c2322688b0b5f6880af5453cd4cf69ea71456dda
products:
  - Salesforce Platform
---

# ConnectApi.FeedElementCapabilityInput

A feed element capability.

In API version 30.0 and earlier, most feed items can have comments, likes, topics, and so on. In version 31.0 and later, every feed item (and feed element) can have a unique set of *capabilities*. If a capability property exists on a feed element, that capability is available, even if the capability property doesn’t have a value. For example, if the `ChatterLikes` capability property exists on a feed element (with or without a value), the context user can like that feed element. If the capability property doesn’t exist, it isn’t possible to like that feed element. A capability can also contain associated data. For example, the `Moderation` capability contains data about moderation flags.

This class is abstract and has no public constructor. You can make an instance only of a subclass.

This class is a superclass of:

-   [ConnectApi.AssociatedActionsCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-associated-actions-capability.md#connectapiassociatedactionscapabilityinput)
-   [ConnectApi.BookmarksCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-bookmarks-capability.md#connectapibookmarkscapabilityinput)
-   [ConnectApi.CanvasCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-canvas-capability.md#connectapicanvascapabilityinput)
-   [ConnectApi.ContentCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-content-capability.md#connectapicontentcapabilityinput)
-   [ConnectApi.DirectMessageCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-direct-message-capability.md)
-   [ConnectApi.ExtensionsCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-extensions-capability.md)
-   [ConnectApi.FeedEntityShareCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-entity-share-capability.md)
-   [ConnectApi.FilesCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-multiple-content-capability.md)
-   [ConnectApi.LinkCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-link-capability.md#connectapilinkcapabilityinput)
-   [ConnectApi.MuteCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-mute-capability.md#connectapimutecapabilityinput)
-   [ConnectApi.PollCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-poll-capability.md#connectapipollcapabilityinput)
-   [ConnectApi.QuestionAndAnswersCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-question-and-answers-capability.md#connectapiquestionandanswerscapabilityinput)
-   [ConnectApi.ReadByCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-read-by-capability.md)
-   [ConnectApi.RecordCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-record-capability.md)
-   [ConnectApi.StatusCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-status-capability.md)
-   [ConnectApi.TopicsCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-topics-capability.md)

