---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5da6f0693eb0bebb743a6d5f081c41fdc98fc09a2a486b3196f8542bf255362
title: ConnectApi.FeedElementCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5381915e04c7e0435d1e88197fb9f2697ebfc76cc4567150bbafae2fdef89f1
products:
  - Salesforce Platform
---

# ConnectApi.FeedElementCapability

A feed element capability, which defines the characteristics of a feed element.

In API version 30.0 and earlier, most feed items can have comments, likes, topics, and so on. In version 31.0 and later, every feed item (and feed element) can have a unique set of *capabilities*. If a capability property exists on a feed element, that capability is available, even if the capability property doesn’t have a value. For example, if the `ChatterLikes` capability property exists on a feed element (with or without a value), the context user can like that feed element. If the capability property doesn’t exist, it isn’t possible to like that feed element. A capability can also contain associated data. For example, the `Moderation` capability contains data about moderation flags.

This class is abstract.

This class is a superclass of:

-   [ConnectApi.AssociatedActionsCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-associated-actions-capability.md)
-   [ConnectApi.ApprovalCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-approval-capability.md#connectapiapprovalcapability)
-   [ConnectApi.BannerCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-banner-capability.md)
-   [ConnectApi.BookmarksCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-bookmarks-capability.md)
-   [ConnectApi.BundleCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-bundle-capability.md)
-   [ConnectApi.CallCollaborationCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-call-collaboration-capability.md)
-   [ConnectApi.CanvasCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-canvas-capability.md#connectapicanvascapability)
-   [ConnectApi.CaseCommentCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-case-comment-capability.md#connectapicasecommentcapability)
-   [ConnectApi.ChatterLikesCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-likes-capability.md)
-   [ConnectApi.CloseCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-close-capability.md)
-   [ConnectApi.CommentsCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comments-capability.md)
-   [ConnectApi.ContentCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-capability.md#connectapicontentcapability)
-   [ConnectApi.DashboardComponentSnapshotCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dashboard-capability.md#connectapidashboardcomponentsnapshotcapability)
-   [ConnectApi.DirectMessageCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-capability.md)
-   [ConnectApi.EmailMessageCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-email-message-capability.md#connectapiemailmessagecapability)
-   [ConnectApi.EnhancedLinkCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-enhanced-link-capability.md#connectapienhancedlinkcapability)
-   [ConnectApi.ExtensionsCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-extensions-capability.md)
-   [ConnectApi.FeedEntityShareCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-entity-share-capability.md)
-   [ConnectApi.FilesCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-multiple-content-capability.md)
-   [ConnectApi.InteractionsCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-interactions-capability.md)
-   [ConnectApi.LinkCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-link-capability.md#connectapilinkcapability)
-   [ConnectApi.MediaReferenceCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-media-reference-capability.md)
-   [ConnectApi.ModerationCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderation-capability.md)
-   [ConnectApi.MuteCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mute-capability.md)
-   [ConnectApi.OriginCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-origin-capability.md#connectapiorigincapability)
-   [ConnectApi.PinCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pin-capability.md)
-   [ConnectApi.PollCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-poll-capability.md)
-   [ConnectApi.QuestionAndAnswersCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-question-and-answers-capability.md)
-   [ConnectApi.ReadByCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-read-by-capability.md)
-   [ConnectApi.RecommendationsCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recommendation-capability.md)
-   [ConnectApi.RecordCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-record-capability.md)
-   [ConnectApi.RecordSnapshotCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-record-snapshot-capability.md#connectapirecordsnapshotcapability)
-   [ConnectApi.SocialPostCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-social-post-capability.md)
-   [ConnectApi.StatusCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-status-capability.md)
-   [ConnectApi.TopicsCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topics-capability.md)
-   [ConnectApi.TrackedChangesCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tracked-changes-capability.md#connectapitrackedchangescapability)
-   [ConnectApi.UpDownVoteCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-up-down-vote-capability.md)
-   [ConnectApi.VerifiedCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-verified-capability.md)

This class doesn’t have any properties.

