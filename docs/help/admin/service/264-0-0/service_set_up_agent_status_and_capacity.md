---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fe715327343445ec67877932beec360db0b6bc913dfa3d660d71a922eb4bbe3
title: Set Up Service Rep Statuses and Capacity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_set_up_agent_status_and_capacity.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_set_up_agent_status_and_capacity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 230be87f21591df6ee09a7a9548ccbb3afd54b8cc8e588cdc5934e9b4166385f
description: Create presence statuses to indicate whether service reps are online and available for work, and then grant the service reps access to the statuses. Create descriptive statuses for more accurate reporting.
products:
  - Service Cloud
release: "264"
---
# Set Up Service Rep Statuses and Capacity

Create presence statuses to indicate whether service reps are online and available for work, and then grant the service reps access to the statuses. Create descriptive statuses for more accurate reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

For instance, you can create statuses such as Unavailable - On a Break, Unavailable - Missed Call, and Available for Chats and Calls. Set up the presence configurations to set service rep capacity and define the Omni-Channel behavior. Give service reps more flexibility by setting their capacity for both interruptible and uninterruptible work. Your organization can have multiple presence statuses and presence configurations for different groups of service reps and channels.

- **[Create Presence Statuses](https://help.salesforce.com/s/articleView?id=service.service_presence_create_presence_status.htm&release=264.0.0&type=5)**  
    Presence statuses indicate whether a service rep is online and available to receive incoming work items, or whether the service rep is away or offline.
- **[Set Access to Presence Statuses](https://help.salesforce.com/s/articleView?id=service.omnichannel_set_access_presence_statuses.htm&release=264.0.0&type=5)**  
    After you’ve created your presence statuses for Omni-Channel, set up how your users will access them. You can set access through permission sets or profiles.
- **[Add Decline Reasons](https://help.salesforce.com/s/articleView?id=service.service_decline_reasons_add.htm&release=264.0.0&type=5)**  
    Add reasons why a rep can decline work items.
- **[Create Presence Configurations](https://help.salesforce.com/s/articleView?id=service.service_presence_create_presence_configurations.htm&release=264.0.0&type=5)**  
    Presence configurations determine how much work service reps can take on and the Omni-Channel behaviors while they assist customers. In each configuration, define how to handle work requests. Select whether service reps can decline work items and the reasons they can do so. Also, select the Omni-Channel statuses that are assigned to service reps if they miss or decline a work item. Your organization can have multiple configurations for different groups of service reps who support different channels.
- **[Set Up Support Reps’ Capacities](https://help.salesforce.com/s/articleView?id=service.omnichannel_setup_interruptible_capacity.htm&release=264.0.0&type=5)**  
    Give support reps flexibility in working on multiple tasks. Set their capacities for primary and interruptible work.

#### See Also

- [Prevent Reps from Receiving Calls Until SSO Is Complete](https://help.salesforce.com/s/articleView?id=service.voice_connector_readiness.htm&language=en_US)