---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6497ba6046aabac0bf914d059fdc66b4a7a15d34a7fd980ef962e53bd1ddb784
title: Bookmark a Feed Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-bookmark-feed-element.md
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
