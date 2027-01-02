---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48bc98c4619dff2601eed10a4cb3a38e875c29896433d99bdd2d74a68a867ca9
title: Share a Feed Element (prior to Version 39.0)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/examples/connectapi-examples-share-feed-element.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-share-feed-element.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13dcc0e4d84904c32a67086058267e2f2adaff6ecfd54581aa8c6fabdbbd3877
products:
  - Salesforce Platform
---

# Share a Feed Element (prior to Version 39.0)

Call a method to share a feed element.

**important:** In API version 39.0 and later, `shareFeedElement(communityId, subjectId, feedElementType, originalFeedElementId)` isn’t supported. See [Share a Feed Element (in Version 39.0 and Later)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-share-feed-element-comment.md).

Call [`shareFeedElement(communityId, subjectId, feedElementType, originalFeedElementId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_shareFeedElement) to share a feed item (which is a type of feed element) with a group.



```apex
ConnectApi.ChatterLike chatterLike = ConnectApi.ChatterFeeds.likeFeedElement(null, '0D5D0000000KuGh');
```
