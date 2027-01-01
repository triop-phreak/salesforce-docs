---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e18ab4b83cdff006dee15a2751912c8a36bf6332b8056a1b82dfac7beed81a85
title: ConnectApi.ManagedContentSpaceChannelsRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_space_channels.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_space_channels.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97119aceab1547ccc9a68892076f4a22a87eca8a2f8908273063be8c6b9d2932
description: List of managed content space channels.
---
# ConnectApi.ManagedContentSpaceChannelsRepresentation

List of managed content space channels.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | URL to the current page of managed content space channels. | 62.0 |
| nextPageUrl | String | URL to the next page of Mmanaged content space channels. | 62.0 |
| previousPageUrl | String | URL to the previous page of managed content space channels. | 62.0 |
| spaceChannels | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ManagedContent​SpaceChannel​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_space_channel.htm "Managed content space channel.")\> | List of managed content space channels. | 62.0 |
| totalSpaceChannels | Integer | Total count of managed content space channels returned for the request. | 62.0 |

#### See Also

- [patchManagedContentSpaceChannels(contentSpaceId, spaceChannels)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentSpaces_static_methods.htm#apex_ConnectAPI_ManagedContentSpaces_patchManagedContentSpaceChannels_2 "Add or remove channels from a managed content space.")
- [getManagedContentSpaceChannels(contentSpaceId, pageParam, pageSize)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentSpaces_static_methods.htm#apex_ConnectAPI_ManagedContentSpaces_getManagedContentSpaceChannels_1 "Get channels for a managed content space.")