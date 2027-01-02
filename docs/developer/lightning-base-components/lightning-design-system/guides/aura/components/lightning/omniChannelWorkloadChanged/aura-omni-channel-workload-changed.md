---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39221499e34d73812d70617984739a52fdf0dbb4f4de06bf42998012a5e5a139
title: Omni Channel Workload Changed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/omniChannelWorkloadChanged/aura-omni-channel-workload-changed.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-omni-channel-workload-changed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 454cd10d4b9a2db7ffaf22c49bc3aa8e39fcdc58fb64338cfb26fd0ff4dcafc5
products:
  - Salesforce Platform
---
# Omni Channel Workload Changed

**`lightning:omniChannelWorkloadChanged`**

Indicates that an agent’s workload has changed.

**For Use In**

Lightning Experience


**Develop**


`lightning:omniChannelWorkloadChanged` is an application event that indicates an agent’s workload has changed. This event is supported in Lightning console apps only.

For more information, see [Events for Omni-Channel](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lightning_omnichannel_events.htm) in the Salesforce Console Developer Guide.



**Specifications**

## Attributes

| Name                              | Description                                              | Type   | Default | Required                                     |
| --------------------------------- | -------------------------------------------------------- | ------ | ------- | -------------------------------------------- |
| `configuredCapacity`              | The configured primary capacity for the agent.           | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `configuredInterruptibleCapacity` | The configured interruptible capacity for the agent.     | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `newInterruptibleWorkload`        | The agent’s new interruptible workload after the change. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `newWorkload`                     | The agent’s new primary workload after the change.       | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `previousInterruptibleWorkload`   | The agent’s interruptible workload before the change.    | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `previousWorkload`                | The agent’s primary workload before the change.          | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


