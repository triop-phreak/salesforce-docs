---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ebf8c1f2cde28bb32529c935cfca81edbf0d033531e82ff8f3e1761a7e61fd9
title: Get Feed Elements From Another User’s Feed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/examples/connectapi-examples-get-feed-elements-another-user.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-get-feed-elements-another-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db5a08d792e05ca05d09f1b30d11138d384393cc5ce5a04d0d55f82467e83933
products:
  - Salesforce Platform
---

# Get Feed Elements From Another User’s Feed

Call a method to get feed elements from another user’s feed.

Call [`getFeedElementsFromFeed(communityId, feedType, subjectId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_getFeedElementsFromFeed_2) to get the first page of feed elements from another user’s feed.



```apex
ConnectApi.FeedElementPage fep = ConnectApi.ChatterFeeds.getFeedElementsFromFeed(Network.getNetworkId(), ConnectApi.FeedType.UserProfile, '005R0000000HwMA');

```

This example calls the same method to get the first page of feed elements from another user’s record feed.



```apex
ConnectApi.FeedElementPage fep = ConnectApi.ChatterFeeds.getFeedElementsFromFeed(Network.getNetworkId(), ConnectApi.FeedType.Record, '005R0000000HwMA');

```

The `getFeedElementsFromFeed` method is overloaded, which means that the method name has many different signatures. A signature is the name of the method and its parameters in order.

Each signature lets you send different inputs. For example, one signature can specify the feed type and the subject ID. Another signature could have those parameters and an extra parameter to specify the maximum number of comments to return for each feed element.
