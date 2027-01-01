---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c7d6135478bbc66e0999334a40e70d26660eaa9d1e8f20b2b9b5a66f5602635
title: Route Work with Omni-Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 416c8589403bae44aff8ea454d88ae580e872b6cd3252b54b075f0a8cfab369d
description: Omni-Channel is a flexible, customizable feature, and you can configure it declaratively—that is, without writing code. Use Omni-Channel to manage the priority of work items, which makes it a cinch to route important work items to agents quickly. Manage your support reps’ capacity to take on work items so that they’re given only the number of assignments that they can handle. You can also define which reps can work on different types of assignments. For example, create one group of reps to respond to leads and sales inquiries, and another group that helps customers with support questions.
products:
  - Service Cloud
release: "264"
---
# Route Work with Omni-Channel

Omni-Channel is a flexible, customizable feature, and you can configure it declaratively—that is, without writing code. Use Omni-Channel to manage the priority of work items, which makes it a cinch to route important work items to agents quickly. Manage your support reps’ capacity to take on work items so that they’re given only the number of assignments that they can handle. You can also define which reps can work on different types of assignments. For example, create one group of reps to respond to leads and sales inquiries, and another group that helps customers with support questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important Standard Omni-Channel is retired with the Summer ’26 release. To make sure that your users maintain their routing workflows and gain access to the latest features, Salesforce automatically upgrades your org to Enhanced Omni-Channel during the Summer '26 release rollout. Enhanced Omni-Channel provides the latest capabilities for service reps and supervisors. See upgrade [Standard Omni-Channel to Enhanced](https://help.salesforce.com/s/articleView?id=service.omnichannel_upgrade_standard_to_enhanced.htm&language=en_US&type=5).

Omni-Channel is supported in both Lightning Experience (recommended) and Salesforce Classic. You can run Omni-Channel in both standard and console apps.

Omni-Channel routes work requests to the most available and qualified support reps in the app. You can also provide real-time operational intelligence to support supervisors with Command Center for Service. Reps no longer have to pick and choose work assignments manually from a queue, which saves everyone in your call center time, effort, and brainpower. Because it’s easier for reps to work on their assignments, they can assist your customers faster and more effectively and close assignments more quickly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

Routing logic is applied when work is assigned to an owner. If field values on the work item are changed after the item is routed, the routing logic isn’t reapplied.

Review these recommendations:

- Use Omni-Channel to route and assign work. Omni-Channel finds the best assignee based on your Omni-Channel configuration and service rep capacity. You can also use Omni-Channel flows and route work based on skills. Also, reps can use the Omni-Channel widget to see and manage work assigned to them.
- Use Enhanced instead of Standard Omni-Channel. Enhanced Omni-Channel features better and more extensive experiences for reps and supervisors than Standard Omni-Channel. Also, future Omni-Channel features are developed on Enhanced Omni-Channel. See [Comparison of Standard and Enhanced Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_std_vs_enhanced.htm&release=264.0.0&type=5 "Review the differences between Standard Omni-Channel and Enhanced Omni-Channel. Enhanced Omni-Channel is the recommended version.") and [Enable and Configure Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&release=264.0.0&type=5 "Enable Omni-Channel to let service reps manage their work in different service channels from the same app. Then turn on Omni-Channel features based on your business needs.").

- **[Route Work with Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_work.htm&release=264.0.0&type=5)**  
    Use Omni-Channel to route work items to queues, support reps, skills, and even Einstein Bots (on supported channels). Depending on your business needs, you can use different ways to route work, including Omni-Channel flows.
- **[Set Up Omni-Channel](https://help.salesforce.com/s/articleView?id=service.service_presence_intro.htm&release=264.0.0&type=5)**  
    Set up Omni-Channel to route any type of incoming work item to the most qualified, available support reps in your call center. Omni-Channel integrates seamlessly into both console and standard apps.
- **[Upgrade Standard Omni-Channel to Enhanced](https://help.salesforce.com/s/articleView?id=service.omnichannel_upgrade_standard_to_enhanced.htm&release=264.0.0&type=5)**  
    If you’re using Standard Omni-Channel, upgrade to Enhanced Omni-Channel to unlock all the advanced Omni-Channel features and capabilities. Enhanced Omni-Channel supports a wider range of service channels, including Voice, Case, and Enhanced Messaging. All of the latest Omni-Channel features are developed for Enhanced Omni-Channel only. For example, unlike Standard Omni-Channel, Enhanced Omni-Channel supports Agentforce agents, Omni Mobile, Omni Wallboard, one inbox for all channels, custom tabs and actions in Command Center for Service for supervisors, and Omni Sidebar for reps.
- **[Test Your Omni-Channel Implementation](https://help.salesforce.com/s/articleView?id=service.service_presence_test_your_implementation.htm&release=264.0.0&type=5)**  
    Now that you’ve got Omni-Channel set up and enabled, test your implementation to make sure it’s working correctly.
- **[Manage Support Reps, Queues, and Skills](https://help.salesforce.com/s/articleView?id=service.omnichannel_manage_with_omni_supervisor.htm&release=264.0.0&type=5)**  
    Manage support reps, queues, and skills in your organization.
- **[Provide Customer Support for Real-Time Channels with Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_agent_support.htm&release=264.0.0&type=5)**  
    Service customers using their preferred means of real-time communication, including phone, messaging, or chat in standard and enhanced channels. You can accept and manage these types of support requests in Omni-Channel. If needed, while helping a customer, you can reach out to your supervisor to get support.
- **[Prioritize Work By Acceptance Due Date](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_work_by_due_date.htm&release=264.0.0&type=5)**  
    Omni-Channel enables you to consider future dates while prioritizing work. This helps enhance routing prioritization and improves overall efficiency and SLA management. As a result, supervisors can more effectively monitor and manage their team's workload in relation to their SLA commitments. You can include an Acceptance Due Date with route work actions in Omni-Channel flows, allowing supervisors to see the due date for rep work. While submitting a work item, the admin can assign a target date to the work item. This is the date by which the admin expects the work to be accepted. Based on the target date, an admin can select the due date by which a service rep needs to accept the work item.
- **[Schedule Work Items for Future Routing](https://help.salesforce.com/s/articleView?id=service.omnichannel_schedule_work_items_for_future_routing.htm&release=264.0.0&type=5)**  
    Use Schedule work item routing to set a specific date and time in the future for a work item to be routed, rather than adding it to the backlog immediately.
- **[Prioritize Work Items with Custom Request Date](https://help.salesforce.com/s/articleView?id=service.omnichannel_prioritize_work_items_with_custom_request_date.htm&release=264.0.0&type=5)**  
    Maintain the original priority of a work item even if it's rerouted or reassigned.
- **[Optimized Routing for Agentforce Agents and Enhanced Bots](https://help.salesforce.com/s/articleView?id=service.omnichannel_optimized_routing_for_ai_agents.htm&release=264.0.0&type=5)**  
    Agentforce agents and enhanced bots use optimized routing to connect users to support faster.