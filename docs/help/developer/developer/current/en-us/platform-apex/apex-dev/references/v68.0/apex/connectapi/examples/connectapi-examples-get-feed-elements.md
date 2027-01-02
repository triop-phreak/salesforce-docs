---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9f9797cbe4d0d348dbccb5ca1a5c068c9a0e449ae7eacd081b08f3597513cc1
title: Get Feed Elements From a Feed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/examples/connectapi-examples-get-feed-elements.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-get-feed-elements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61a554aed5c38d62849891ec9130882541492bfd0062d807a81ab021b7a950fa
products:
  - Salesforce Platform
---

# Get Feed Elements From a Feed

Call a method to get feed elements from a feed.

Call [`getFeedElementsFromFeed(communityId, feedType, subjectId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_getFeedElementsFromFeed_2) to get the first page of feed elements from the context user’s news feed.



```apex
ConnectApi.FeedElementPage fep = ConnectApi.ChatterFeeds.getFeedElementsFromFeed(Network.getNetworkId(), ConnectApi.FeedType.News, 'me');

```

The `getFeedElementsFromFeed` method is overloaded, which means that the method name has many different signatures. A signature is the name of the method and its parameters in order.

Each signature lets you send different inputs. For example, one signature may specify the feed type and the subject ID. Another signature could have those parameters and an additional parameter to specify the maximum number of comments to return for each feed element.

**tip:** Each signature operates on certain feed types. Use the signatures that operate on the `ConnectApi.FeedType.Record` to get group feeds, since a group is a record type.

**See Also**

- [_Apex Reference Guide_: ChatterFeeds Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm)
