---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c2be017d7c4d5e0069666c724fc0c80bb516f726d34b3c3660416495cad6257
title: ConnectApi.PollCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-poll-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-poll-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55085e55877c2597790212b8bf063db2a013610de98203eac0b31ec031630ab8
products:
  - Salesforce Platform
---

# ConnectApi.PollCapability

If a feed element has this capability, it includes a poll.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`choices`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​FeedPollChoice`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feedpollchoice.md#connectapifeedpollchoice)>|Collection of poll choices that make up the poll.|32.0|
|`myChoiceId`|String|18-character ID of the poll choice that the context user has voted for in this poll. Returns `null` if the context user has not voted.|32.0|
|`totalVoteCount`|Integer|Total number of votes cast on the feed poll element.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

