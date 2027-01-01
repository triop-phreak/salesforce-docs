---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ded6619a93d7a4324e34ca3b0f05b6a61b3dafec59f789efebf6fe27fe419d03
title: ConnectApi.LinkCapabilityInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_link_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_link_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2809e7639bec7cb5bc16b67c9df14e1254085639839df4dbe6ce90c459e92f97
description: Create or update a link on a feed element.
---
# ConnectApi.LinkCapabilityInput

Create or update a link on a feed element.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feed_element_capability.htm#apex_connectapi_input_feed_element_capability "A feed element capability.").

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| url | String | Link URL. The URL can be to an external site. | Required | 32.0 |
| urlName | String | Description of the link. | Optional | 32.0 |

#### See Also

- [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feed_element_capabilities.htm "A container for all capabilities that can be included when creating a feed element.")