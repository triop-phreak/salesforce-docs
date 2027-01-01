---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: db2efcd25fdad102e5b466352f705212ab89646dc80179f03437b79f55a0df79
title: ConnectApi.BookmarksCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_bookmarks_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_bookmarks_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3938aea1a9472194387ae895a971f44a64b30a896e369e90054e05b1fc2a575d
description: If a feed element has this capability, the context user can bookmark it.
---
# ConnectApi.BookmarksCapability

If a feed element has this capability, the context user can bookmark it.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| isBookmarked​ByCurrentUser | Boolean | Indicates whether the feed element has been bookmarked by the context user (true) or not (false). | 32.0 |

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")