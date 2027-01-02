---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccbe7815ec92cdf2c0cef0d90e5247e5634077a9c6a0cce29079ba1e562b6f23
title: ConnectApi.Announcement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-announcement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-announcement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9962f10ceb0c0cbb02bef219a645f350cfbfe8453dd72c4728c904b3f68f111
products:
  - Salesforce Platform
---

# ConnectApi.Announcement

An announcement displays in a designated location in the Salesforce UI until 11:59 p.m. on its expiration date, unless it’s deleted or replaced by another announcement.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`expirationDate`|Datetime|The Salesforce UI displays an announcement until 11:59 p.m. on this date unless another announcement is posted first. The Salesforce UI ignores the time value in the `expirationDate`. However, you can use the time value to create your own display logic in your own UI.|31.0|
|`feedElement`|[`ConnectApi.​FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element.md)|The feed element that contains the body of the announcement and its associated comments, likes, and so on.|31.0|
|`id`|String|18-character ID of the announcement.|31.0|
|`isArchived`|Boolean|Specifies whether the announcement is archived.|36.0|
|`sendEmails`|Boolean|Specifies whether the announcement is sent as an email to all group members.|36.0|
|`url`|String|The URL to the announcement.|33.0|

**See Also**  


-   [ConnectApi.AnnouncementPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-announcementpage.md)
-   [ConnectApi.ChatterGroup](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-chatter-group.md)

