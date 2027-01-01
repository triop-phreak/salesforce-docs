---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61cd5c4200f6213c5dcc910fcfb4f5b95aa1aa3c34a174fee1ecc343866d4db4
title: Route Conversations to and from Your Enhanced Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_enhanced_route.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89c3108d2eb57af20058fc8bc605318d4e3ae87adda808187a354d3c58cd1886
description: Use Omni-Channel Flow to send conversations to and from your bot over enhanced Messaging channels. Or connect your enhanced bot to Slack or the Einstein Bots API on the Bot Overview page.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Route Conversations to and from Your Enhanced Bot

Use Omni-Channel Flow to send conversations to and from your bot over enhanced Messaging channels. Or connect your enhanced bot to Slack or the Einstein Bots API on the Bot Overview page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a> for Einstein Bots.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions</a> for Messaging.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78922e64">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78922e64 ">To build and manage Einstein Bots:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78922e64 ">
            <p>Customize Application</p>
            <p>OR</p>
            <p>Modify Metadata</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Manage Bots</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note To route a conversation to an enhanced bot from Slack, [connect your bot](https://help.salesforce.com/s/articleView?id=service.bots_service_deploy_to_channels.htm&release=264.0.0&type=5 "Einstein Bots can connect to many different end points, expanding the ways that you can deliver bots to your customers. Use the Connections section to view and add standard channels to your bot, or to connect standard and enhanced bots to the Einstein Bots API. To manage routing for enhanced bots, use Omni-Channel flows.") in the Connections section of the Bot Overview page, and then select your Slack app. To route a conversation to an enhanced bot from the Einstein Bots API, follow the steps in the [Einstein Bots API Get Started Guide](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/prerequisites.html).

Turn on Omni-Channel to allow Salesforce to create Omni-Channel flows to route conversations to and from your bot. Omni-Channel must be enabled to manage Omni-Channel flows. Before routing conversations to and from your enhanced bot with Omni-Channel Flow, set up your enhanced Messaging channel.

## Routing for Standard Versus Enhanced Bots

If you’re familiar with standard bots, you know that standard bots use connections and transfers to route conversations over a channel to and from the bot. These connections are more or less direct connections. For example, when you set up a transfer from a standard bot to a queue, you define a specific queue. Then when a customer reaches the Transfer to Agent dialog, the conversation is sent to that queue.

Enhanced bots use Omni-Channel Flow to route conversations dynamically over an enhanced Messaging channel. When a customer starts a conversation or triggers a transfer, instead of passing directly from one fixed destination to another, the conversation enters an Omni-Channel flow. The flow passes the conversation to a service rep, bot, queue, or skill based on the routing rules defined in the flow. So when you connect your enhanced bot to an inbound Omni-Channel flow, the logic of the flow determines which conversations are routed to your bot. And when your enhanced bot transfers a conversation, it passes the conversation to an outbound Omni-Channel flow that determines the transfer destination.

Depending on your setup and business needs, you can use separate Omni-Channel flows for inbound and outbound routing, or you can use a single flow to handle both.

## What’s in an Omni-Channel Flow?

Omni-Channel Flow combines the functionality of Omni-Channel with the power and flexibility of Flow Builder. An Omni-Channel flow contains at least one Route Work action, which the flow uses to route the conversation. You connect your bot to a channel by adding the Route Work action as the last object in a branch of the flow. It defines the enhanced channel, the routing destination (a service rep, bot, queue, or skill), and a fallback queue.

As with other flows, you can use flow elements to customize the logic of your flow. Use flow elements to create business and routing rules that tell the flow where to send the conversation under what conditions. For example, this Omni-Channel flow uses a Get Records element to get the customer’s Contact ID and determine the customer’s location. Then it uses a Decision element to route the conversation inbound to the appropriate bot.

![An Omni-Channel flow that routes conversations to either an in-state or out-of-state bot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_sample_omni_flow.png)

## Inbound Omni-Channel Flows

When you [create an inbound Omni-Channel flow](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_to.htm&release=264.0.0&type=5 "Create an Omni-Channel flow to route conversations to your bot over enhanced Messaging channels, including Enhanced Chat and enhanced third-party channels. You can add powerful business rules to a flow to send a conversation to a bot or a service rep based on your criteria."), you complete the setup in Flow Builder. In Einstein Bots, a flow is considered “inbound” when you add the Route Work action to the flow and select your enhanced bot as the routing destination. All Omni-Channel flows that route conversations to your bot appear in the Inbound Omni-Channel Flows section of the Bot Overview page. From the dropdown menu for your flow, you can add your flow to an existing Messaging channel.

![The Inbound Omni-Channel Flows section of the Bot Overview page, showing two flows](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_enhanced_inbound_flows.png)

Routing conversations to an enhanced bot from Slack or from the Einstein Bots API works differently. These endpoints use Connections for routing and don’t support routing with Omni-Channel Flow.

## Outbound Omni-Channel Flows

In Einstein Bots, an Omni-Channel flow is considered outbound when you use it to transfer conversations from a bot. There are two ways to route conversations from your enhanced bot to an Omni-Channel flow.

- [Use the Outbound Omni-Channel Flow Setting](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_from_default.htm&release=264.0.0&type=5 "Route conversations from your bot with the default Outbound Omni-Channel Flow setting. Your enhanced bot uses the default outbound flow as the routing destination for the Transfer to Agent system dialog and the Transfer to Agent Next Step. To route conversations to an outbound Omni-Channel flow other than the default, you can set up a custom transfer with the Set Routing Type dialog step.")
    
    On the Bot Overview page, specify a default outbound Omni-Channel flow for the bot to use to transfer conversations with the Transfer to Agent system dialog and the Transfer to Agent Next Step. Depending on the method you use to create your enhanced bot, this setting can be prefilled for you, but you can always edit it to specify a different outbound Omni-Channel Flow.
    
    ![Outbound Omni-Channel Flow setting on the Bot Overview page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_default_outbound_flow.png)
- [Transfer Conversations with the Set Routing Type Dialog Step](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_transfer.htm&release=264.0.0&type=5 "Use the Set Routing Type dialog step to route enhanced bot conversations to a different outbound Omni-Channel flow than the default outbound Omni-Channel flow. To route conversations from the Transfer to Agent dialog or the Transfer to Agent Next Step, use the Outbound Omni-Channel Flow setting instead.")
    
    To route conversations to an outbound Omni-Channel flow other than the flow specified in the Outbound Omni-Channel Flow setting for your bot, you can set up a custom transfer with the Set Routing Type dialog step. This method is the same one you use to set up a transfer in a standard bot, except that you specify an Omni-Channel flow instead of a specific routing destination.
    
    ![A Set Routing Type dialog step configured to transfer to an Omni-Channel flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_transfer_flow_action.png)

For bot-to-bot transfers to other enhanced bots, you can route to an Omni-Channel flow that sends conversations to another enhanced bot, or you can route to another enhanced bot directly.

## Routing Considerations: Creating an Enhanced Bot

You don’t always have to create Omni-Channel flows for your enhanced bot from scratch. Different paths to creating an enhanced bot are available, and you get a different head start on routing with each. To learn more, visit [Create an Enhanced Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_create.htm&release=264.0.0&type=5 "Use the Guided Setup Flow to create an enhanced bot from scratch or from a template. Or you can clone an existing bot.").

- **[Route Conversations from an Enhanced Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_from.htm&release=264.0.0&type=5)**  
    Use an outbound Omni-Channel flow to route conversations from an enhanced bot to a queue, a service rep, a skill, or another bot over enhanced Messaging channels. Specify a default outbound Omni-Channel flow to route from the Transfer to Agent dialog and the Transfer to Agent Next Step. To route conversations to an outbound Omni-Channel flow other than the default, set up a custom transfer with the Set Routing Type dialog step. Enhanced bots also support direct transfers to another enhanced bot.