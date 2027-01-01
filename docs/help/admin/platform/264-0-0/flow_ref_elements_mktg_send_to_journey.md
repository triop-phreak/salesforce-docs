---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 764a59ad9d86dd6437d328ee3dea9bed3bdd3c3b9ccee526a4882f7db7c92803
title: Send to Journey Marketing Flow Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_send_to_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_to_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e731afe42f8f2cd3d7b2f5f4ef30b7de2d063c4c828e504f3433634a23b5fc9f
description: The Send to Journey action element sends individuals to a specific Marketing Cloud Engagement journey. For example, in a segment-triggered flow, you can send customers to specific journeys depending on each individual’s loyalty program status.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send to Journey Marketing Flow Element

The Send to Journey action element sends individuals to a specific Marketing Cloud Engagement journey. For example, in a segment-triggered flow, you can send customers to specific journeys depending on each individual’s loyalty program status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

The available input values are based on the selected journey. If a journey has a status of Paused, records are queued and enter the journey when it's resumed.

## Considerations

The Send to Journey element supports only journeys with a status of Running that use an API event entry source. The Marketing Cloud Engagement business unit that contains the journey must also be linked to the same data space that the flow uses.

The Individual ID from the flow maps to the SubscriberKey in the Marketing Cloud Engagement Data Extension. The contact point email from the flow maps to the default email configured in the journey's specific settings.

Supported flow types:

- Segment-triggered flows
- List-triggered flows
- Campaign member-triggered flows
- Record criteria-triggered flows
- Automation event-triggered flows
- Activation-triggered flows
- On-Demand flows
- Broadcast flows

#### See Also

- [Data Types in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_types.htm&type=5&language=en_US)
- [Data Type Mappings Between Data 360 and Data Extensions](https://help.salesforce.com/s/articleView?id=data.c360_mapping_data_type_dc_mc.htm&type=5&language=en_US)