---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5ff9359177e6df7eb744a82da575c8ba632e8a94919a75334c497f879d01671
title: Test Your Embedded Chat Window
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/snapins_chat_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.snapins_chat_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b82615a237672ed2d65d9b2e04aca61c157028f427a57f11e489342743ba69
description: After adding Embedded Chat to your web pages or Experience Builder site, check the customer’s experience.
products:
  - Service Cloud
release: "264"
---
# Test Your Embedded Chat Window

After adding Embedded Chat to your web pages or Experience Builder site, check the customer’s experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

To test the chat window from the agent’s perspective, log in to Salesforce as a Chat user with all the [Chat support agent permissions](https://help.salesforce.com/s/articleView?id=service.live_agent_support_agent_permissions.htm&release=264.0.0&type=5 "Enable a few specific permissions for Chat support agents so that they have access to the tools that they need to provide help to customers.").

1. Open the Service Console app and use the Omni-Channel utility bar (at the bottom of the console if installed). Go online as the agent assigned to the chat button.
    
    ![Omni-Channel Online utility bar for agent selection for agent to chat.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/support_legacy/images/chat/embedded_chat_omni_utility_bar.png)
2. Test the chat from your customer’s perspective. In another window or tab, navigate to a web page where you’ve placed the code snippet. If the chat button is available, click it to start the chat.
    
    The chat button is available as long as:
    
    - The number of chats doesn’t exceed the button’s queue size.
    - At least one agent has available capacity and the required skills listed in the associated routing configuration.
3. Verify that your pre-chat form and chat window open and appear as expected after initiating a chat session on the customer side.
4. In the console, verify that you receive a chat request when the chat is initiated.

If the chat window checks out, your customers can start using Embedded Chat to communicate with your agents.

#### See Also

- [Permissions for Chat Support Agents](https://help.salesforce.com/s/articleView?id=service.live_agent_support_agent_permissions.htm&release=264.0.0&type=5 "Enable a few specific permissions for Chat support agents so that they have access to the tools that they need to provide help to customers.")
- [Add the Omni-Channel Utility](https://help.salesforce.com/s/articleView?id=service.omnichannel_add_utility_to_console.htm&type=5&language=en_US)