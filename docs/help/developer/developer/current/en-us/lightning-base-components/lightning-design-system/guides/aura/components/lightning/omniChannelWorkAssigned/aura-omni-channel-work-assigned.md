---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 713ea049067ffb7859318a718b3bfa4c4dfe95fe164472f492419b4da97cec0e
title: Omni Channel Work Assigned
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/omniChannelWorkAssigned/aura-omni-channel-work-assigned.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-omni-channel-work-assigned.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85a9f27db7506113af3b12132cc3528fb12fa0a80aa2eb4175f238569ce303b3
products:
  - Salesforce Platform
---
# Omni Channel Work Assigned

**`lightning:omniChannelWorkAssigned`**

Indicates that a user is assigned a new work item.

**For Use In**

Lightning Experience


**Develop**


`lightning:omniChannelWorkAssigned` is an application event that indicates a user is assigned a new work item. This event is supported in Lightning console apps only.

For more information, see [Events for Omni-Channel](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lightning_omnichannel_events.htm) in the Salesforce Console Developer Guide.



**Specifications**

## Attributes

| Name         | Description                                              | Type   | Default | Required                                     |
| ------------ | -------------------------------------------------------- | ------ | ------- | -------------------------------------------- |
| `workId`     | The ID of a work assignment that’s routed to an agent.   | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `workItemId` | The ID of the object that’s routed through Omni-Channel. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


