---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09d538f2be60c44d5c0ae4045b6921e0a95b1ad64eaad832b05a0a0b10016031
title: ConnectApi.FeedElementCapabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fa80a4ab497caab02ab120ff4ae4800c01c0935c8a24048ea2a43de088e729c
products:
  - Salesforce Platform
---

# ConnectApi.FeedElementCapabilities

A container for all capabilities that can be included with a feed element.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`approval`|[`ConnectApi.​ApprovalCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-approval-capability.md#connectapiapprovalcapability)|If a feed element has this capability, it includes information about an approval.|32.0|
|`associated​Actions`|[`ConnectApi.​AssociatedActions​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-associated-actions-capability.md#connectapiassociatedactionscapability)|If a feed element has this capability, it has platform actions associated with it.|33.0|
|`banner`|[`ConnectApi.​BannerCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-banner-capability.md)|If a feed element has this capability, it has a banner motif and style.|31.0|
|`bookmarks`|[`ConnectApi.​BookmarksCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-bookmarks-capability.md)|If a feed element has this capability, the context user can bookmark it.|31.0|
|`bundle`|[`ConnectApi.​BundleCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-bundle-capability.md)|If a feed element has this capability, it has a container of feed elements called a *bundle*.|31.0|
|`callCollaboration`|[`ConnectApi.​CallCollaboration​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-call-collaboration-capability.md)|If a feed element has this capability, it has a recording comment.|51.0|
|`canvas`|[`ConnectApi.​CanvasCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-canvas-capability.md#connectapicanvascapability)|If a feed element has this capability, it renders a canvas app.|32.0|
|`caseComment`|[`ConnectApi.​CaseComment​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-case-comment-capability.md#connectapicasecommentcapability)|If a feed element has this capability, it has a case comment on the case feed.|32.0|
|`chatterLikes`|[`ConnectApi.​ChatterLikes​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-likes-capability.md)|If a feed element has this capability, the context user can like it. Exposes information about existing likes.|31.0|
|`close`|[`ConnectApi.​CloseCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-close-capability.md)|If a feed element has this capability, users with permission can close it.|43.0|
|`comments`|[`ConnectApi.​CommentsCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comments-capability.md)|If a feed element or comment has this capability, the context user can add a comment to it.|31.0|
|`content`|[`ConnectApi.​ContentCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-capability.md#connectapicontentcapability)|If a comment has this capability, it has a file attachment.<br/>Most `ConnectApi.ContentCapability` properties are null if the content has been deleted from the feed element or if the access has changed to private.<br/> **Important:** In version 36.0 and later, use the `files` property.|32.0–35.0|
|`dashboardComponent​Snapshot`|[`ConnectApi.​DashboardComponent​SnapshotCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dashboard-capability.md#connectapidashboardcomponentsnapshotcapability)|If a feed element has this capability, it has a dashboard component snapshot. A snapshot is a static image of a dashboard component at a specific point in time.|32.0|
|`directMessage`|[`ConnectApi.​DirectMessage​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-capability.md)|If a feed element has this capability, it’s a direct message.|39.0|
|`edit`|[`ConnectApi.​EditCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-edit-capability.md)|If a feed element has this capability, users who have permission can edit it.|34.0|
|`emailMessage`|[`ConnectApi.​EmailMessage​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-email-message-capability.md#connectapiemailmessagecapability)|If a feed element has this capability, it has an email message from a case.|32.0|
|`enhancedLink`|[`ConnectApi.​EnhancedLink​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-enhanced-link-capability.md#connectapienhancedlinkcapability)|If a feed element has this capability, it has a link that may contain supplemental information like an icon, a title, and a description.|32.0|
|`extensions`|[`ConnectApi.​ExtensionsCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-extensions-capability.md)|If a feed element has this capability, it has one or more extension attachments.|40.0|
|`feedEntityShare`|[`ConnectApi.​FeedShare​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-entity-share-capability.md)|If a feed element or comment has this capability, a feed entity is shared with it.|39.0|
|`files`|[`ConnectApi.​FilesCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-multiple-content-capability.md)|If a feed element has this capability, it has one or more file attachments.|36.0|
|`interactions`|[`ConnectApi.​InteractionsCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-interactions-capability.md)|If a feed element has this capability, it has information about user interactions.|37.0|
|`link`|[`ConnectApi.​LinkCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-link-capability.md#connectapilinkcapability)|If a feed element has this capability, it has a link.|32.0|
|`mediaReferences`|[`ConnectApi.MediaReferenceCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-media-reference-capability.md)|If a feed element has this capability, it has one or more media references.|41.0|
|`moderation`|[`ConnectApi.​ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderation-capability.md)|If a feed element has this capability, users in an Experience Cloud site can flag it for moderation.|31.0|
|`mute`|[`ConnectApi.​MuteCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mute-capability.md#connectapimutecapability)|If a feed element has this capability, users can mute it.|35.0|
|`origin`|[`ConnectApi.​OriginCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-origin-capability.md#connectapiorigincapability)|If a feed element has this capability, it was created by a feed action.|33.0|
|`pin`|[`ConnectApi.PinCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pin-capability.md)|If a feed element has this capability, users who have permission can pin it to a feed.|41.0|
|`poll`|[`ConnectApi.​PollCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-poll-capability.md)|If a feed element has this capability, it includes a poll.|31.0|
|`questionAndAnswers`|[`ConnectApi.​QuestionAnd​AnswersCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-question-and-answers-capability.md)|If a feed element has this capability, it has a question and comments on the feed element are answers to the question.|31.0|
|`readBy`|[`ConnectApi.​ReadBy​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-read-by-capability.md)|If a feed element has this capability, the context user can mark it as read.|40.0|
|`recommendations`|[`ConnectApi.​Recommendations​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recommendation-capability.md#connectapirecommendationscapability)|If a feed element has this capability, it has a recommendation.|32.0|
|`recordSnaphot`|[`ConnectApi.​RecordSnapshot​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-record-snapshot-capability.md#connectapirecordsnapshotcapability)|If a feed element has this capability, it contains all the snapshotted fields of a record for a single create record event.|32.0|
|`socialPost`|[`ConnectApi.​SocialPost​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-social-post-capability.md)|If a feed element has this capability, it can interact with a social post on a social network.|36.0|
|`status`|[`ConnectApi.​StatusCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-status-capability.md)|If a feed post or comment has this capability, it has a status that determines its visibility.|37.0|
|`topics`|[`ConnectApi.​TopicsCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topics-capability.md)|If a feed element has this capability, the context user can add topics to it. Topics help users organize and discover conversations.|31.0|
|`trackedChanges`|[`ConnectApi.​TrackedChanges​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tracked-changes-capability.md#connectapitrackedchangescapability)|If a feed element has this capability, it contains all changes to a record for a single tracked change event.|32.0|
|`upDownVote`|[`ConnectApi.​UpDownVote​Capability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-up-down-vote-capability.md)|If a feed post or comment has this capability, users can upvote or downvote it.|41.0|

**See Also**  


-   [ConnectApi.FeedElement](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element.md)
-   [ConnectApi.FeedItemSummary](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-item-summary.md)

