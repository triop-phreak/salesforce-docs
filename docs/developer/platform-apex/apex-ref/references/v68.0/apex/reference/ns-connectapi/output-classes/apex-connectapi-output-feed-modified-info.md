---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4a5a9f4ab7a4d092f3863d36bcd8745b10461cd59f0dc19c2f528a0295804fd
title: ConnectApi.FeedModifiedInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-modified-info.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-modified-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51be5a268385df110b3f6ae80a100e2c8ea63d47a552a7067b3ff0fb953171f5
products:
  - Salesforce Platform
---

# ConnectApi.FeedModifiedInfo

Feed modified information.

**important:** This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`isModified`|Boolean|`true` if the news feed has been modified since the last time it was polled; `false` otherwise. Returns `null` if the feed is not a news feed.|28.0|
|`isModifiedToken`|String|Opaque polling token to use in the _since_ parameter of the `ChatterFeeds.isModified` method. The token describes when the feed was last modified.|28.0|
|`nextPollUrl`|String|Connect REST API URL with a _since_ request parameter that contains an opaque token that describes when the feed was last modified. Returns `null` if the feed isn’t a news feed. Use this URL to poll a news feed for updates.|28.0|

