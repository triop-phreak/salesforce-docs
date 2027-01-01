---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a942136b505bcf90be9c692704207ac0736c8457e9768bd54d058e5c339a71
title: Activate RCS Agent Conversational Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_activate_conversational_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_activate_conversational_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8af2ce8d3356654be7ebe54078f8049dfb344ec901f87d0f90d7a450330a2d2f
description: Enable conversational support and define inbound message routing.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Activate RCS Agent Conversational Messaging

Enable conversational support and define inbound message routing.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Enterprise and Unlimited Editions for Service Cloud and Marketing Cloud Next Growth and Advanced Editions with RCS add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

1. In Setup, in the Quick Find box, enter RCS, and then select **RCS Sender Agents**.
2. Select the RCS agent for which you want to enable conversational support.
3. In the Capabilities section, click **Configure** for RCS Agent Conversational Support.
4. To determine how to route inbound messages, select a routing type.
    
     
    | Routing Type | Description |
    | --- | --- |
    | Agentforce Service Agent | Routes the conversation directly to the specific service agent you configured. For more information, see [Set Up your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_setup.htm&type=5&language=en_US). |
    | Omni-Flow | Uses a flow to route the message based on complex business logic. For more information, see [Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=service.how_does_an_omni_channel_flow_work.htm&type=5&language=en_US). |
    | Omni-Queue | Routes the conversation directly to a specific human queue. For more information, see [Omni-Channel Routing](https://help.salesforce.com/s/articleView?id=service.omnichannel_intro.htm&language=en_US&type=5). |
    | User | Routes the conversation to a specific user. For more information, see [Route All Messages to One User](https://help.salesforce.com/s/articleView?id=service.messaging_route_single_user.htm&type=5&language=en_US). |
5. Based on the selected routing type, select the active agent, flow, queue, or user.
6. Select the fallback queue, in case you can’t route to the specified queue.
    
    Queues hold incoming work items until an agent is available. For more information, see [Set Up Queues](https://help.salesforce.com/s/articleView?id=service.queues_overview.htm&language=en_US&type=5).
7. Save your changes and activate this capability.