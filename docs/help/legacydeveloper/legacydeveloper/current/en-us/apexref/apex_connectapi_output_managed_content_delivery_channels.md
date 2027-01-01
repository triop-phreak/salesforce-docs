---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 61c60df4a8d3c6ae416589affbc7e37a27ce0deeab813664e8457601f8d28f3c
title: ConnectApi.ManagedContentDeliveryChannelsRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_delivery_channels.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_channels.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 318911d4d0d765c5352194fc890130f16bd9269aec09d2f35725ff565a9a3d75
description: Collection of managed content delivery channels.
---
# ConnectApi.ManagedContentDeliveryChannelsRepresentation

Collection of managed content delivery channels.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| channels | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_channel_summary.htm "Summary information of a managed content delivery channel.")\> | List of managed content delivery channels. | 62.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 62.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 62.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 62.0 |
| totalChannels | Integer | Total number of managed content delivery channels. | 62.0 |

#### See Also

- [getAllDeliveryChannels(pageParam, pageSize)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#unique_1880297630 "Get managed content delivery channels for the context user.")