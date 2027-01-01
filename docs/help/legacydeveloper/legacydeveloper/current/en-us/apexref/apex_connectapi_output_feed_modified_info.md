---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0f368c3451d63a0c6223bfb5d8e531da62e816579c8d257edfe6901d774de8f3
title: ConnectApi.FeedModifiedInfo
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_feed_modified_info.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_modified_info.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 624f80db72d246018bbfe900167dfdaf0bd118dac3c4c3fff541e369b7ed695a
description: Feed modified information.
---
# ConnectApi.FeedModifiedInfo

Feed modified information.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note_important.png)

#### Important

This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| isModified | Boolean | true if the news feed has been modified since the last time it was polled; false otherwise. Returns null if the feed is not a news feed. | 28.0 |
| isModifiedToken | String | Opaque polling token to use in the since parameter of the ChatterFeeds.isModified method. The token describes when the feed was last modified. | 28.0 |
| nextPollUrl | String | Connect REST API URL with a since request parameter that contains an opaque token that describes when the feed was last modified. Returns null if the feed isn’t a news feed. Use this URL to poll a news feed for updates. | 28.0 |