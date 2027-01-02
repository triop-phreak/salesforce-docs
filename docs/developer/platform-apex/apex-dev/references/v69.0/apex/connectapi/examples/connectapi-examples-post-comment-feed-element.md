---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 349681e69f536336aeca7e490def115b29dbdc83a0cd65f5589f6bd4db7f9b6a
title: Post a Comment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-post-comment-feed-element.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-comment-feed-element.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b0b6bc3ce48a3ec03da80e8da0ff6f4c1d269727f544aa5119b254d572bd4c0
products:
  - Salesforce Platform
---

# Post a Comment

Call a method to post a comment.

Call [`postCommentToFeedElement(communityId, feedElementId, text)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_postCommentToFeedElement_1) to post a plain text comment to a feed element.



```apex
ConnectApi.Comment comment = ConnectApi.ChatterFeeds.postCommentToFeedElement(null, '0D5D0000000KuGh', 'I agree with the proposal.' );
```
