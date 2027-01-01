---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ec642b0fef84f2edb787abe5b73adc72843977410afb664e1308c84d6d87d8c
title: Configure Work Items as Primary or Interruptible
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_configure_work_items_as_primary_or_interruptible.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_configure_work_items_as_primary_or_interruptible.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e744e56593e7f805361d69ea75fa24aa1a09b46b60470cf87116feae4f3f14b
description: Make sure that uninterruptible work like a chat goes only to service reps with the capacity to handle it. Define uninterruptible work as primary, and long-standing or less-urgent work, like cases or leads, as interruptible.
products:
  - Service Cloud
release: "264"
---
# Configure Work Items as Primary or Interruptible

Make sure that uninterruptible work like a chat goes only to service reps with the capacity to handle it. Define uninterruptible work as primary, and long-standing or less-urgent work, like cases or leads, as interruptible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When service reps handle both time-sensitive and long-running work, Omni-Channel can route time-critical work items so that customers receive faster response times. You can define less pressing work items as interruptible so that Omni-Channel can route more urgent work to service reps right away.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note LiveChatTranscript records are uninterruptible and always use primary capacity.

A field on the work item—the Is Interruptible field on a Pending Service Routing or Agent Work record—determines whether a work item is interruptible.

You can set work items as interruptible in any of these ways: from the service channel, from routing settings, or in Apex.

- Use service channel settings to set work items as interruptible.
    
    In Setup, under Omni-Channel Service Channels, select **Is Interruptible**. For example, configure work in the Case service channel as interruptible and work from the Chat service channel as primary.
    
    ![Set channels as uninterruptible](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_set_channel_interruptible_01.png)
- Use routing configurations to set work items as interruptible.
    
    In Setup, under Omni-Channel Routing Configurations, set Capacity Type for routed work items. You can set this field as interruptible, primary, or inherited from the service channel.
    
    ![Set capacity type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_set_capacity_type_01.png)
- Use Apex to set the capacity type.
    
    In Apex, set the `IsInterruptible` field explicitly on a Pending Service Routing record or Agent Work record for a work item.

If you define an Omni-Channel flow that uses the Route Work action, specify a service channel or routing configuration in the flow. Configure interruptibility in the service channel or routing configuration. Omni-Channel can then set the Is Interruptible field on Pending Service Routing records accordingly.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example Tier 1 service reps handle mostly high-priority cases. When they have time, they take cases with lower priorities, too. Define a queue and create a routing configuration for each type of case. In each routing configuration, set the capacity type as Not Interruptible for high-priority cases and Interruptible for lower-priority cases. An Omni-Channel flow looks at an incoming case’s priority and routes the case to the appropriate queue. Omni-Channel then checks the Interruptible field on the Pending Service Routing record and routes the work to a service rep who meets the capacity rules.

## Configure Capacity Weight for Work Items

Omni-Channel routes according to both interruptibility and work item size. After you’ve set work items as primary or interruptible, configure their capacity weights.

You can set the capacity weight for work items in two ways: in the routing configuration, and in Apex.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important When you define the size of a work item, make sure that it’s smaller than the value that’s set for the primary and interruptible capacities. Otherwise, Omni-Channel can never route that work item.

- Set the capacity weight for work items in the routing configuration.
    
    In Setup, under Omni-Channel Routing Configurations, specify the work item size. Define the size as work units or as a percentage of a service rep’s capacity. For example, if a service rep has a capacity of six work units and all cases have a capacity weight of two, an agent can handle up to three cases. Alternatively, specify the work item’s required capacity as a percentage.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note A voice call requires 100% of a service rep’s capacity, whether it’s specified through Units of Capacity or Percentage of Capacity.
    
    ![Work item size](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_work_item_size_01.png)
    
    When Omni-Channel makes routing decisions, it checks percentages of available primary and interruptible capacity. If you specify work item size using work units, it converts available capacities to percentages to check if the service rep has availability that meets the rules.
- Alternatively, in Apex, set the Capacity Weight or Capacity Percentage field explicitly on these records: `PendingServiceRouting`, `AgentWork`, and `QueueRoutingConfig`.

Now you’re ready for Omni-Channel to make routing decisions using primary and interruptible capacity.

#### See Also

- [Prioritize with Interruptible Capacity](https://help.salesforce.com/s/articleView?id=service.omnichannel_interruptible_capacity.htm&release=264.0.0&type=5 "When service reps handle both time-sensitive and long-running work, Omni-Channel can route time-critical work items so that customers receive faster response times. Define less pressing work items as interruptible so that Omni-Channel can route more urgent work to service reps right away.")
- [Set Up Support Reps’ Capacities](https://help.salesforce.com/s/articleView?id=service.omnichannel_setup_interruptible_capacity.htm&release=264.0.0&type=5 "Give support reps flexibility in working on multiple tasks. Set their capacities for primary and interruptible work.")
- [Routing Configuration Settings](https://help.salesforce.com/s/articleView?id=service.service_presence_routing_configuration_settings.htm&type=5&language=en_US)