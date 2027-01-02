---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e241e682717fd396777874a119db06bb2bbe5478596ff9cf4165fa73a3ec4101
title: ConnectApi.FeedPoll
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feedpoll.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feedpoll.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9a50b249ec52d7e821c05bc3d244d4ff579e87e49d9da8a37a95f1ed2610592
products:
  - Salesforce Platform
---

# ConnectApi.FeedPoll

Attachment of `ConnectApi.FeedItem` objects where the `type` property is `PollPost`.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.PollCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-poll-capability.md) is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`choices`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.FeedPollChoice`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feedpollchoice.md#connectapifeedpollchoice)>|List of choices for poll.|28.0–31.0|
|`myChoiceId`|String|ID of the poll choice that the context user has voted for in this poll. Returns `null` if the context user hasn’t voted.|28.0–31.0|
|`totalVoteCount`|Integer|Total number of votes cast on the feed poll item.|28.0–31.0|

