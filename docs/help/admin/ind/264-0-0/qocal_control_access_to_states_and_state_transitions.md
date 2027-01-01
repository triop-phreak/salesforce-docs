---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbad32e06cd861a0b8606e4015826351e1aeff1744900c1b5a63d0f30ffcce7c
title: Control Access to States and State Transitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_control_access_to_states_and_state_transitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_control_access_to_states_and_state_transitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f37ad97e4352bf4c735111361e947c64d2a5943babd14afd03c916b49383ce28
description: Create custom permissions to restrict or grant access to order states and transitions for specific user groups. Assigning these permissions ensures that only authorized agents move an order to its next supported stage in the fulfillment process.
products:
  - Revenue Cloud
release: "264"
---
# Control Access to States and State Transitions

Create custom permissions to restrict or grant access to order states and transitions for specific user groups. Assigning these permissions ensures that only authorized agents move an order to its next supported stage in the fulfillment process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

1. Add the Custom Permission field to the Object State Value and the Object State Transition page layouts. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).
2. Create custom permissions. See [Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_create.htm&type=5&language=en_US).
3. Edit object state values or object state transition records, and in the Custom Permission field, select a custom permission. See [Create Object State Values](https://help.salesforce.com/s/articleView?id=ind.qocal_create_object_state_values.htm&type=5&language=en_US) and [Create Object State Transitions](https://help.salesforce.com/s/articleView?id=ind.qocal_create_object_state_transitions.htm&type=5&language=en_US).
4. Assign custom permissions to users. See [Enable Custom Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_custom_perms.htm&type=5&language=en_US).