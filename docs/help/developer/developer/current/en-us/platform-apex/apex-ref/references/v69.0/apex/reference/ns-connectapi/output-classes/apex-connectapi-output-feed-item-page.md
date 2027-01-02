---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d04ac32f898830f34fdda8664932b7c4e3ee6173288c50bcedd6efe41e4640ad
title: ConnectApi.FeedItemPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-item-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a19c9193b140e1f5728f66674f6321addd1f1e96d304d1b720cbaadd90972fff
products:
  - Salesforce Platform
---

# ConnectApi.FeedItemPage

A paged collection of `ConnectApi.FeedItem` objects.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.FeedElementPage](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-page.md) is used.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageToken`|String|Token identifying the current page.|28.0–31.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|28.0–31.0|
|`isModifiedToken`|String|Opaque polling token to use in the _since_ parameter of the `ChatterFeeds.isModified` method. The token describes when the feed was last modified. **Important:** This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants.|28.0–31.0|
|`isModifiedUrl`|String|Connect REST API URL with a _since_ request parameter that contains an opaque token that describes when the feed was last modified. Returns `null` if the feed isn’t a news feed. Use this URL to poll a news feed for updates. **Important:** This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants.|28.0–31.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.FeedItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item.md#connectapifeeditem)>|List of feed items|28.0–31.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|28.0–31.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|28.0–31.0|
|`updatesToken`|String|Token to use in an `updatedSince` parameter, or `null` if not available.|30.0–31.0|
|`updatesUrl`|String|A Connect REST API resource with a query string containing the value of the `updatesToken` property. The resource returns the feed items that have been updated since the last request. Use the URL as it is—do not modify it. Property is `null` if not available.|30.0–31.0|

