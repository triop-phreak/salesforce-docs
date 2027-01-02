---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4777e9ea376261df171176acf8a58330f3c05a781a1882ca8da12d5112b4e0c3
title: ConnectApi.FeedElementPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-element-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c57a0eaf71e59213b49c980fb3df65e70c598dd161e696cf443f73374a5485ff
products:
  - Salesforce Platform
---

# ConnectApi.FeedElementPage

A paged collection of `ConnectApi.FeedElement` objects.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageToken`|String|Token identifying the current page.|31.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|31.0|
|`elements`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element.md)>|Collection of feed elements.|31.0|
|`isModifiedToken`|String|Opaque polling token to use in the _since_ parameter of the `ChatterFeeds.isModified` method. The token describes when the feed was last modified. **Important:** This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants.|31.0|
|`isModifiedUrl`|String|Connect REST API URL with a _since_ request parameter that contains an opaque token that describes when the feed was last modified. Returns `null` if the feed isn’t a news feed. Use this URL to poll a news feed for updates. **Important:** This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants.|31.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|31.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|31.0|
|`updatesToken`|String|A token to use in a request to the `ConnectApi.ChatterFeeds.getFeedElementsUpdatedSince` method.|31.0|
|`updatesUrl`|String|Connect REST API feed resource containing the feed elements that have been updated since the feed was refreshed. If the feed doesn’t support this feature, the value is `null`.|31.0|

**See Also**  


-   [ConnectApi.BundleCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-abstract-bundle-capability.md)
-   [ConnectApi.Feed](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed.md)

