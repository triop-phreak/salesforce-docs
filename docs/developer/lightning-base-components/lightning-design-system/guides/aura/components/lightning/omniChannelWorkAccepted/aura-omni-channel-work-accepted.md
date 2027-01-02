---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f5e481c197cce25b07d7eec0b307e4fa93c4bf8fd46707ddb551c89de78b65
title: Omni Channel Work Accepted
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/omniChannelWorkAccepted/aura-omni-channel-work-accepted.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-omni-channel-work-accepted.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48d4d046094f3922898d5d29104e09948d71a5135c57f82df44cdb0df31f7f11
products:
  - Salesforce Platform
---
# Omni Channel Work Accepted

**`lightning:omniChannelWorkAccepted`**

Indicates that a user has accepted a work assignment, or when a work assignment is automatically accepted.

**For Use In**

Lightning Experience


**Develop**


`lightning:omniChannelWorkAccepted` is an application event that indicates a user has accepted a work assignment, or when a work assignment is automatically accepted. This event is supported in Lightning console apps only.

For more information, see [Events for Omni-Channel](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lightning_omnichannel_events.htm) in the Salesforce Console Developer Guide.



**Specifications**

## Attributes

| Name         | Description                                              | Type   | Default | Required                                     |
| ------------ | -------------------------------------------------------- | ------ | ------- | -------------------------------------------- |
| `workId`     | The ID of a work assignment that’s routed to an agent.   | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `workItemId` | The ID of the object that’s routed through Omni-Channel. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


