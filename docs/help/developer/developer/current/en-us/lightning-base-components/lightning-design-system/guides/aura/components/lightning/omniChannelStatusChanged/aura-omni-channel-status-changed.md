---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bb7a50c3dd8f6997d7155d3ddd75ee8867099e74f4e1f1eee975f984227fc0f
title: Omni Channel Status Changed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/omniChannelStatusChanged/aura-omni-channel-status-changed.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-omni-channel-status-changed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebdc6b6fc9a43924566819fae07c98036a29a2e546c9ae61f20e69dab9bac38e
products:
  - Salesforce Platform
---
# Omni Channel Status Changed

**`lightning:omniChannelStatusChanged`**

Indicates that an Omni-Channel user has changed their status.

**For Use In**

Lightning Experience


**Develop**


`lightning:omniChannelStatusChanged` is an application event that indicates an Omni-Channel user has changed their status. This event is supported in Lightning console apps only.

For more information, see [Events for Omni-Channel](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lightning_omnichannel_events.htm) in the Salesforce Console Developer Guide.



**Specifications**

## Attributes

| Name            | Description                                          | Type   | Default | Required                                     |
| --------------- | ---------------------------------------------------- | ------ | ------- | -------------------------------------------- |
| `channels`      | The JSON string of channel objects.                  | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `statusApiName` | The API name of the agent’s current presence status. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `statusId`      | The ID of the agent’s current presence status.       | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `statusName`    | The name the agent’s current presence status.        | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


