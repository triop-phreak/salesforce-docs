---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ea0132000ba990fd64e7e711eaeb68ab503f7b4a8f1d5d3ce8b51ceadcf6a0ae
title: ConnectApi.ManagedContentDeliveryRendition
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_delivery_rendition.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_rendition.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e833836cf90f7d0337938d06c3920f217dc208522b1dac7790db61c2008b065
description: Managed content rendition for delivery.
---
# ConnectApi.ManagedContentDeliveryRendition

Managed content rendition for delivery.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| channelSummary | [ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_channel_summary.htm "Summary information of a managed content delivery channel.") | Summary information about the managed content channel. | 68.0 |
| contentKey | String | Globally unique identifier (GUID) for the managed content. | 68.0 |
| contentType | [ConnectApi.​ManagedContent​TypeSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_type_summary.htm "Managed content type.") | Type of managed content. | 68.0 |
| language | String | Language of the returned content. | 68.0 |
| managedContentId | String | ID of the managed content. | 68.0 |
| renditionBody | Map<String, Object> | Rendered content body. The structure varies by rendition type. | 68.0 |
| renditionContentType | [ConnectApi.​ManagedContent​TypeSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_type_summary.htm "Managed content type.") | Content type that defines the structure of the rendition body. | 68.0 |

#### See Also

- [getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentDelivery_static_methods.htm#apex_ConnectAPI_ManagedContentDelivery_getManagedContentRenditionForChannel_1 "Get a managed content rendition for a channel.")
- [getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType, language)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentDelivery_static_methods.htm#apex_ConnectAPI_ManagedContentDelivery_getManagedContentRenditionForChannel_2 "Get a managed content rendition in a specified language for a channel.")