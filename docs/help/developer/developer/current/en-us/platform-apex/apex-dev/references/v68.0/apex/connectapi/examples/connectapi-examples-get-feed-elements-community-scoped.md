---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d0f2005846ee8115a69b3c8ca155dabd6f9d15786e3f5cd8706fca33b312143
title: Get Site-Specific Feed Elements from a Feed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/examples/connectapi-examples-get-feed-elements-community-scoped.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-get-feed-elements-community-scoped.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3f05b6163be8a62e710336ffcd0e26dbcc3aebc7bec3c45120dcfee5e7574f0
products:
  - Salesforce Platform
---

# Get Site-Specific Feed Elements from a Feed

Call a method to display a user profile feed that contains only feed elements that are scoped to a specific Experience Cloud site.

Feed elements that have a User or a Group parent record are scoped to sites. Feed elements whose parents are record types other than User or Group are always visible in all sites. Other parent record types could be scoped to sites in the future.

This example calls [`getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_getFeedElementsFromFeed_7a) to get only site-specific feed elements.



```apex
ConnectApi.FeedElementPage fep = ConnectApi.ChatterFeeds.getFeedElementsFromFeed(Network.getNetworkId(), ConnectApi.FeedType.UserProfile, 'me', 3, ConnectApi.FeedDensity.FewerUpdates, null, null, ConnectApi.FeedSortOrder.LastModifiedDateDesc, ConnectApi.FeedFilter.CommunityScoped);

```
