---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9883f401074b7e4018567b9c1a8b564f79825aa0310ee0496378f105220ea5d8
title: ConnectApi.PinnedFeedElements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-pinned-feed-element-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pinned-feed-element-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60ee80eb333a713c9bda1f350e16f70af00b8366eb3d53e2dd31b71c1b7df18e
products:
  - Salesforce Platform
---

# ConnectApi.PinnedFeedElements

List of pinned feed elements for a feed.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`elements`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element.md#connectapifeedelement)>|List of pinned feed elements. <br/>In the UI, pinned feed elements don’t show all auxiliary information, such as comments, likes, interaction counts, or read by information. As a result, the `ConnectApi.PinnedFeedElements` output class doesn’t include all the information for these capabilities.|41.0|

