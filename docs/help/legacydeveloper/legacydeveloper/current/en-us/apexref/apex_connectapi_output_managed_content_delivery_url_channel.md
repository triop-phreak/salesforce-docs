---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e71395fb79a415c42b1843f28703ce206e6e3ef46eca84e4e03d36d1d0622414
title: ConnectApi.ManagedContentDeliveryUrlChannel
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_delivery_url_channel.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_url_channel.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ad2b7667d232b3ca8f37a414e2c152f3b8fca80b1f6d90cd27da21c0baddb6c
description: A delivery channel and the absolute public delivery URL it produces for a media content item.
---
# ConnectApi.ManagedContentDeliveryUrlChannel

A delivery channel and the absolute public delivery URL it produces for a media content item.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| channelId | String | ID of the delivery channel that produces the URL. | 68.0 |
| channelName | String | Display name of the delivery channel that produces the URL. | 68.0 |
| channelType | [ConnectApi.​ManagedContent​ChannelType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#managedContentChannelTypeEnum) | Type of delivery channel that produces the URL. | 68.0 |
| url | String | Publicly-resolvable absolute delivery URL of the media (image) content for the channel. | 68.0 |

#### See Also

- [ConnectApi.ManagedContentVariant](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_variant.htm "Managed content variant.")