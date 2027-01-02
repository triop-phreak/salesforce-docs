---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22805eb4b8d68f10b7b6dcd1ab899b49d3fcdffe7d82f21c0acba97293852b3c
title: ConnectApi.Feed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b863253269c34f3c8a5d13c9035ce08925f27f8d1f6e2336781b84d3296321a5
products:
  - Salesforce Platform
---

# ConnectApi.Feed

Chatter feed.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`feedElement​PostUrl`|String|Connect REST API URL to post feed elements to this subject.|31.0|
|`feedElements`|[`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-page.md)|Page of feed elements for the feed specified in `redirectedFeedType`. Otherwise, `null`.|40.0|
|`feedElementsUrl`|String|Connect REST API URL to feed elements.|31.0|
|`feedItemsUrl`|String|Connect REST API URL to feed items.|28.0–31.0|
|`isModifedUrl`|String|Connect REST API URL with a _since_ request parameter that contains an opaque token that describes when the feed was last modified. Returns `null` if the feed isn’t a news feed. Use this URL to poll a news feed for updates. **Important:** This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants.|28.0|
|`pinnedFeed​ElementsUrl`|String|URL to pinned feed items.|41.0|
|`redirected​FeedFilter`|[`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)|Filter for the feed specified in `redirectedFeedType`. Otherwise, `null`.|42.0|
|`redirected​FeedSort`|[`ConnectApi.​FeedSort​Order`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)|Sort order for the feed specified in `redirectedFeedType`. Otherwise, `null`.|42.0|
|`redirected​FeedType`|[`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)|Specifies which feed is returned if `pageSize` is specified. Otherwise, `null`.|40.0|
|`respectsMute`|Boolean|Indicates whether the feed respects the mute feature. If `true`, the feed shows the ability to mute or unmute each element, depending on the value of `isMutedByMe`; `null` if the mute feature is disabled for the organization.|35.0|

