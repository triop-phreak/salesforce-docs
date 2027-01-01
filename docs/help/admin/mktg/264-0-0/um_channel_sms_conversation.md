---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a4070b0579b53541c6168acdbed26fd91e515812b8f5f468c23fd4439788ea2
title: Set Up an SMS Conversation in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_conversation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_conversation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20c23301e0a7d048ed7bb5d16d6d43d84b7f84f429fbf8059e972975ba688d0c
description: When you set up Conversational SMS, recipients can reply to your marketing and service messages. Then, you can route those replies to people or bots that can address them. To set up a conversation, enable settings and create a flow.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up an SMS Conversation in Unified Messaging

When you set up Conversational SMS, recipients can reply to your marketing and service messages. Then, you can route those replies to people or bots that can address them. To set up a conversation, enable settings and create a flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

This feature is available only in countries that are supported by Digital Engagement for Service Cloud.

1. From Service Cloud, set up the bot or agent that you want to handle the conversation.
    
    See [Create a Bot in Your Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_a_bot_in_your_commerce_store.htm&type=5&language=en_US) or [Set Up Agents](https://help.salesforce.com/s/articleView?id=service.voice_set_up_agents.htm&type=5&language=en_US).
2. Create a flow, and configure how you want the bot or agent to direct messages.
    
    See [Route to an Enhanced Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_to.htm&type=5&language=en_US) or [Prepare to Route to an Agent](https://help.salesforce.com/s/articleView?id=service.prepare_to_route_to_agents.htm&type=5&language=en_US).
3. Activate message routing in SMS settings.
    1. From Setup, in the Quick Find box, enter SMS, and then select **SMS Codes**.
    2. Select the code that you want to use for your conversations, and make sure that its consent requirements match your segment.
        
        See [Manage SMS Consent in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_consent_sms.htm&type=5&language=en_US).
    3. From the sender code's Details tab, find the Capabilities section, and activate **Send and Receive Messages via Flow** and **Access to Agent and Bot Conversational Support**.
4. In Data 360, create a segment to target with conversational messaging.
    
    See [Create a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&type=5&language=en_US).
5. In your flow, add two elements that monitor and route responses.
    1. Add a Wait Until Event element.
    2. In the Flow Action to Monitor field, select the original marketing or service SMS message.
    3. Set the Content to Interaction field to **Responded to Message**.
    4. Add a Forward Message to Bot or Agent element.
    5. Configure the element to route messages to the correct place.
6. Update the flow with other elements or settings that you want, and then activate the flow.