---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 16f58a497760791a99750040cfbe5032437177486e37fee5e5869391d66faca4
title: Like a Feed Element
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/connectapi_examples_like_feed_element.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectapi_examples_like_feed_element.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca95935a8c6938989f07996abd8b50d035e097f2777f4956c0e3a6cbcc07b6a9
description: Call a method to like a feed element.
---
# Like a Feed Element

Call a method to like a feed element.

Call [likeFeedElement(communityId, feedElementId)](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_likeFeedElement) to like a feed element.

ConnectApi.ChatterLike chatterLike = ConnectApi.ChatterFeeds.likeFeedElement(null, '0D5D0000000KuGh');