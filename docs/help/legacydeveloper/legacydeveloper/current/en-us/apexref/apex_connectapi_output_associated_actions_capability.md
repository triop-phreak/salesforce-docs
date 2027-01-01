---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b0f6e00af3713f6c719c61bd5dc7c28d20c51b378d40738b360709ea8430cf98
title: ConnectApi.AssociatedActionsCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_associated_actions_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_associated_actions_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3902ee279801f85aeb40b2183b00d0b88cc8e3e1c6e670f26fc93455d94bcb6
description: If a feed element has this capability, it has platform actions associated with it.
---
# ConnectApi.AssociatedActionsCapability

If a feed element has this capability, it has platform actions associated with it.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| platformAction​Groups | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​PlatformActionGroup](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_platform_action_group.htm#apex_connectapi_output_platform_action_group "A platform action group instance with state appropriate for the context user.")\> | The platform action groups associated with a feed element. Platform action groups are returned in the order specified in the ConnectApi.AssociatedActions​CapabilityInput class. | 33.0 |

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")