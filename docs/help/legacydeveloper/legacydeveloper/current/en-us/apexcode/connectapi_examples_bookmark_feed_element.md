---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c37332b47c7f019f3cdd2a0d16c94f2bacca0f9d83049c110357b0360acb145d
title: Bookmark a Feed Element
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/connectapi_examples_bookmark_feed_element.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectapi_examples_bookmark_feed_element.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd70fac6904b4fc4bff8938a05eea3b8ee55c05cf17bdbf1d283b4695a4341fa
description: Call a method to bookmark a feed element.
---
# Bookmark a Feed Element

Call a method to bookmark a feed element.

Call [updateFeedElementBookmarks(communityId, feedElementId, isBookmarkedByCurrentUser)](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_updateFeedElementBookmarks_2) to bookmark a feed element.

ConnectApi.BookmarksCapability bookmark = ConnectApi.ChatterFeeds.updateFeedElementBookmarks(null, '0D5D0000000KuGh', true);