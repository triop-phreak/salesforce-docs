---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e4bb25c4fcea39c77bfe6148c5a9c2513f15e8e0a6e4af79cafc6e637b9eaa8a
title: ConnectApi.FeedElementPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_feed_element_page.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_page.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e645ac64a3d1b7b3ea3a2bb80e493e47d43b56c0df3f03fcff2b7cccd4f8e30d
description: A paged collection of ConnectApi.FeedElement objects.
---
# ConnectApi.FeedElementPage

A paged collection of ConnectApi.FeedElement objects.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | String | Token identifying the current page. | 31.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 31.0 |
| elements | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​FeedElement](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element.htm "Feed elements are the top-level items that a feed contains. Feeds are feed element containers.")\> | Collection of feed elements. | 31.0 |
| isModifiedToken | String | Opaque polling token to use in the since parameter of the ChatterFeeds.isModified method. The token describes when the feed was last modified. **Important:** This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants. | 31.0 |
| isModifiedUrl | String | Connect REST API URL with a since request parameter that contains an opaque token that describes when the feed was last modified. Returns null if the feed isn’t a news feed. Use this URL to poll a news feed for updates. **Important:** This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants. | 31.0 |
| nextPageToken | String | Token identifying the next page, or null if there isn’t a next page. | 31.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 31.0 |
| updatesToken | String | A token to use in a request to the ConnectApi.ChatterFeeds.getFeedElementsUpdatedSince method. | 31.0 |
| updatesUrl | String | Connect REST API feed resource containing the feed elements that have been updated since the feed was refreshed. If the feed doesn’t support this feature, the value is null. | 31.0 |

#### See Also

- [ConnectApi.BundleCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_bundle_capability.htm "If a feed element has this capability, it has a container of feed elements called a bundle.")
- [ConnectApi.Feed](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Feed.htm "Chatter feed.")