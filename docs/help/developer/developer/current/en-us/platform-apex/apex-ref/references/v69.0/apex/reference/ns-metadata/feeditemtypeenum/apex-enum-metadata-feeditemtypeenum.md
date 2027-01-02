---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 813853860d36aa9ac17e3de8625a08ac305bd0791e05703dfa6165f29ac5e624
title: FeedItemTypeEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/feeditemtypeenum/apex-enum-metadata-feeditemtypeenum.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-metadata-feeditemtypeenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d53822124624456cd25b28660bcb79377b6a88fa367dad866493677be7388d70
products:
  - Salesforce Platform
---

# FeedItemTypeEnum Enum

The type of feed item in a feed-based page layout.

## Enum Values

The following are the values of the `Metadata.FeedItemTypeEnum` enum.

|Value|Description|
|-----|-----------|
|`ActivityEvent`|Activity on tasks and events associated with a case. Available only on Case layouts.|
|`AdvancedTextPost`|Group announcements posted on a feed.|
|`AnnouncementPost`|Not used.|
|`ApprovalPost`|Approvals submitted on a feed.|
|`AttachArticleEvent`|Activity related to attaching articles to cases.|
|`BasicTemplateFeedItem`|Activity from the Log a Call action. Available only on layouts for objects that support Activities (tasks and events).|
|`CallLogPost`|Activity from the Log a Call action. Available only on layouts for objects that support Activities (tasks and events).|
|`CanvasPost`|Posts a canvas app makes on a feed.|
|`CaseCommentPost`|Activity from the Case Note action. Available only on Case layouts.|
|`ChangeStatusPost`|Activity from the Change Status action. Available only on Case layouts.|
|`ChatTranscriptPost`|Activity related to attaching Chat transcripts to cases. Available only on Case layouts.|
|`CollaborationGroupCreated`|Creating a public group.|
|`CollaborationGroupUnarchived`|Not used.|
|`ContentPost`|Attaching a file to a post.|
|`CreateRecordEvent`|Creating a record from the publisher.|
|`DashboardComponentAlert`|Not used.|
|`DashboardComponentSnapshot`|Posting a dashboard snapshot on a feed.|
|`EmailMessageEvent`|Activity from the Email action. Available only on Case layouts.|
|`FacebookPost`|Not used.|
|`LinkPost`|Attaching a URL to a post.|
|`MilestoneEvent`|Changing the milestone status on a case. Available only on Case layouts.|
|`PollPost`|Posting a poll on a feed.|
|`ProfileSkillPost`|Adding skills to a user’s Chatter profile.|
|`QuestionPost`|Posting a question on a feed.|
|`ReplyPost`|Activity from the Portal action. Available only on Case layouts.|
|`RypplePost`|Creating a Thanks badge in WDC.|
|`SocialPost`|Activity on Twitter from the Social Post action.|
|`TestItem`|Creating a text post from the publisher.|
|`TextPost`|Making a change or group of changes to a tracked field.|
|`TrackedChange`|Not used.|
|`Undefined`|Undefined feed item.|
|`UserStatus`|Not used.|

