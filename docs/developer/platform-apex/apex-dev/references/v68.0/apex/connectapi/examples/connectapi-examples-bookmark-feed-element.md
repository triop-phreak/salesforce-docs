---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f5764c7ea55afd9dce0e398e5e287336c53e77319758dc603fb40186df933a4
title: Bookmark a Feed Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/examples/connectapi-examples-bookmark-feed-element.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-bookmark-feed-element.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d2a60205efe2a850a6457813c6359063cba2d9b2cf082da1b0a05de162cbcd2
products:
  - Salesforce Platform
---

# Bookmark a Feed Element

Call a method to bookmark a feed element.

Call [`updateFeedElementBookmarks(communityId, feedElementId, isBookmarkedByCurrentUser)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_updateFeedElementBookmarks_2) to bookmark a feed element.



```apex
ConnectApi.BookmarksCapability bookmark = ConnectApi.ChatterFeeds.updateFeedElementBookmarks(null, '0D5D0000000KuGh', true);
```
