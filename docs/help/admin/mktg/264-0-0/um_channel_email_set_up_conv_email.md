---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 297f0b9c3d51afcf0e2b6f9d28fe0ad2f9ebe1bece434bf983106ce3685314f4
title: Set Up Conversational Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_set_up_conv_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_conv_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d42a20f68d4cc07646dc45ea46ea01f1d93e9e694af08d7c506b4e4a6466721
description: After defining your Agentforce Service agent, enable conversational capabilities on the specific From Address used in your marketing campaigns. You must enable each From Address you want to use for conversational email.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Conversational Email

After defining your Agentforce Service agent, enable conversational capabilities on the specific From Address used in your marketing campaigns. You must enable each From Address you want to use for conversational email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

1. From **Setup**, enter Authenticated Domains in the Quick Find box, then select **Authenticated Domains** under Unified Messaging.
    
    For information, see [Authenticated Domains in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_authenticate_and_configure_domains_in_unified_messaging.htm&type=5&language=en_US).
2. Add your email domain and follow the prompts to update your Domain Name System (DNS) records to ensure deliverability and security.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)
    
    Note If you’ve already set up an authenticated domain, you can use it.
3. After the domain status is Active, click **Show Details** next to the domain.
4. Click the **Reply Mail Management** tab.
5. Configure your **Reply Filters** and select the appropriate options.
6. Under **Responses** > **Resolve Remaining Incoming Messages**, configure your inbound routing rules:
    
    |  |  |
    | --- | --- |
    | **Messaging Action** | Select how the system handles the replies. |
    | **Email Address** | If you select Forward to Inbox, enter the appropriate destination email address. |
    | **Default Response** | Set to Active to send a pre-configured auto-acknowledgement email to inbound replies. |
7. From **Setup**, enter Authenticated From Addresses in the Quick Find box, then select **Authenticated From Addresses** under Unified Messaging.
8. Select the From Address used for outbound campaigns. If one doesn’t exist, create a From Address.
    
    The From Display Name and From Address you configure here are used for the entire conversation. The Reply Display Name matches the From Display Name, and the Reply Address is automatically generated.
9. Click **Configure** and set up the **Agent Conversational Messaging** capability.
10. Select your **Routing Type** to determine how to route inbound messages:
    
    |  |  |
    | --- | --- |
    | **Agentforce Service Agent** | Routes the conversation directly to the specific Service agent you configured. |
    | **Omni-Flow** | Uses a flow to route the message based on complex business logic. For more information, see [Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=service.how_does_an_omni_channel_flow_work.htm&type=5&language=en_US) |
    | **Omni-Queue** | Routes the conversation directly to a specific human queue. For more information, see [Omni-Channel Routing](https://help.salesforce.com/s/articleView?id=service.omnichannel_intro.htm&language=en_US&type=5). |
11. Based on the selected routing type, select the active agent, flow, or queue.
12. Select a **Fallback Queue** to handle any messages the agent or flow can’t process, and save your changes.
    
    Queues hold incoming work items until an agent is available. For more information, see [Set Up Queues](https://help.salesforce.com/s/articleView?id=service.queues_overview.htm&type=5&language=en_US).
13. Click **Activate**.
14. Under the **Message Action**, select how to handle inbound replies that aren’t part of an ongoing conversation or active campaigns. For example, a user replied to a seven-day campaign after 14 days.
    
    |  |  |
    | --- | --- |
    | **Use Default Domain Settings** | Applies the existing domain-level Reply Mail Management settings. |
    | **Use Custom Settings** | Overrides domain settings and specifies a route-to-inbox address or auto-response for this From Address. |
    | **Use Agent Conversational Settings** | Route replies using the Agent Conversational Messaging routing logic configured earlier in this procedure. |

- **[Routing Scenarios: Examples](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_routing_scenarios_examples.htm&release=264.0.0&type=5)**  
    These examples show how the system evaluates and routes inbound replies based on campaign state, routing type, and Reply Mail Management (RMM) settings.