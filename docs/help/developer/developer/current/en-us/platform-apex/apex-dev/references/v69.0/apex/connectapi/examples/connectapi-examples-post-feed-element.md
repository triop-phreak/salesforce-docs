---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1122c558df3860d9f1409b74fc412d689587be4b4a893e2293d8db42cc694160
title: Post a Feed Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-post-feed-element.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 882cf77bc077c5f2d85a27c897e7401cfffe09d29258db2be15a6f9ed30c8558
products:
  - Salesforce Platform
---

# Post a Feed Element

Make a call to post a feed element.

Call [`postFeedElement(communityId, subjectId, feedElementType, text)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_postFeedElement_1) to post a string of text.



```apex
ConnectApi.FeedElement feedElement = ConnectApi.ChatterFeeds.postFeedElement(Network.getNetworkId(), '0F9d0000000TreH', ConnectApi.FeedElementType.FeedItem, 'On vacation this week.');
```

The second parameter, `subjectId` is the ID of the parent this feed element is posted to. The value can be the ID of a user, group, or record, or the string `me` to indicate the context user.
