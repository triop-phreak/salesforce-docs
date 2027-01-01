---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f0f205fd0767ee8d8e354549f512945bf684915820dfdbb9b653b735ecb0f984
title: ConnectApi.ManagedContentSpaceChannelsInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_managed_content_space_channels.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content_space_channels.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 100df3d0ff271433781273a0f0b163ddd81ea1a41030b1920d45ff08d506401d
description: Channels to add or remove from the managed content space.
---
# ConnectApi.ManagedContentSpaceChannelsInputRepresentation

Channels to add or remove from the managed content space.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| spaceChannels | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ManagedContent​SpaceChannel​Input​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content_space_channel.htm "Channel to add or remove from a managed content space.")\> | List of channels to add or remove from the managed content space. | Required | 62.0 |

#### See Also

- [patchManagedContentSpaceChannels(contentSpaceId, spaceChannels)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentSpaces_static_methods.htm#apex_ConnectAPI_ManagedContentSpaces_patchManagedContentSpaceChannels_2 "Add or remove channels from a managed content space.")