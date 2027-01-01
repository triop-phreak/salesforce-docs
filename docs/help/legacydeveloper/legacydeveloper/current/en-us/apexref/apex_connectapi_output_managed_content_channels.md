---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 417a333ea679f2deccfce2f5bed14c70d6bd96b04d03d13dfb5cdad2d98b3ddb
title: ConnectApi.ManagedContentChannelsRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_channels.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channels.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2625226d528adf3432f0199cd63a11b32361b214f46d91573aff33d0b70adb8
description: Collection of managed content channels.
---
# ConnectApi.ManagedContentChannelsRepresentation

Collection of managed content channels.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| channels | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​AbstractManaged​ContentChannel​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_channel.htm "Managed content channel.")\> | List of managed content channels. | 62.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 62.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 62.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 62.0 |
| totalChannels | Integer | Total number of managed content channels. | 62.0 |

#### See Also

- [getManagedContentChannels(pageParam, pageSize, showDetails)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentChannels_static_methods.htm#apex_ConnectAPI_ManagedContentChannels_getManagedContentChannels_1 "Get managed content channels.")