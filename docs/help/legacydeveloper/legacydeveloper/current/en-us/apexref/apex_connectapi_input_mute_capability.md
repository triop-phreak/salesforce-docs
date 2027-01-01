---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 027019f6aaf5447acd991a3c1ebaacc4af5bcc6b33a3481a68632e8dd6d6a6b0
title: ConnectApi.MuteCapabilityInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_mute_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_mute_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d4096578803a61e3612127d8639d17191bd521b3be2e26f252813670f415407
description: Mute or unmute a feed element.
---
# ConnectApi.MuteCapabilityInput

Mute or unmute a feed element.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feed_element_capability.htm#apex_connectapi_input_feed_element_capability "A feed element capability.").

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| isMutedByMe | Boolean | Indicates whether the feed element is muted for the context user. Default value is false. | Required | 35.0 |

#### See Also

- [setIsMutedByMe(communityId, feedElementId, isMutedByMe)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_setIsMutedByMe_1 "Mute or unmute a feed element.")