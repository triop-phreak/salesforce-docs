---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1827614aed4d3d5c91537e07c06b6f5ca32d0ce3e5df88ba063e82e3caed25f
title: Like a Feed Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-like-feed-element.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-like-feed-element.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6af6475595e75863c479160f5d64eba257abc6000dd94d3076590503653b0e6
products:
  - Salesforce Platform
---

# Like a Feed Element

Call a method to like a feed element.

Call [`likeFeedElement(communityId, feedElementId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_likeFeedElement) to like a feed element.



```apex
ConnectApi.ChatterLike chatterLike = ConnectApi.ChatterFeeds.likeFeedElement(null, '0D5D0000000KuGh');
```
