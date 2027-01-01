---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f2d9821bab6cf9eb3074283b2e693d1ad8250de26b779e275c0beb175b28a03
title: Migrate from Legacy Live Agent to Omni-Channel for Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_and_omni_new_customers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_and_omni_new_customers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9e8f23e69204583cf8454ee793d1a9bd732e694d2720209490fd2ad738b2c4d
description: Are you loving Chat and want to add Omni-Channel to the mix? Here’s what changes for you and your organization (and not for your agents!).
products:
  - Service Cloud
release: "264"
---
# Migrate from Legacy Live Agent to Omni-Channel for Chat

Are you loving Chat and want to add Omni-Channel to the mix? Here’s what changes for you and your organization (and not for your agents!).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

So, you’ve decided to take your customer service to the next level by using Chat and Omni-Channel in tandem. That’s great! Once everything’s set up, you’ll find that the two work together in perfect harmony.

Chat is powered by Chat Configurations, which control the behaviors and settings that are available to Chat users. Similarly, Omni-Channel uses Presence Configurations to control the behaviors and settings that are available to Omni-Channel users. You can integrate Chat with Omni-Channel so chats are routed just like other work items, and you can even use Omni-Channel routing for your chats. Whichever way you use Omni-Channel with Chat, your agents are then able to accept or reject chat requests right from the Omni-Channel widget.

When you integrate Chat and Omni-Channel, your Chat users also become Omni-Channel users, so your chat agents must be associated with both a Chat Configuration and a Presence Configuration. Luckily, Salesforce does some of the heavy lifting for you when you enable Omni-Channel with your current Chat implementation.

For each Chat Configuration that you already have in your org, Salesforce:

- Creates a corresponding Presence Configuration for each of your Chat Configurations
- Sets the chat capacity for each Presence Configuration to what’s set in its corresponding Chat Configuration
- Assigns your chat agents to the new corresponding Presence Configurations

If you have Chat enabled but don’t have an implementation, when you enable Omni-Channel, Salesforce creates a Chat Service Channel.

Salesforce does all this automatically so there’s no disruption to your agents’ workflow. They can start accepting chats through Omni-Channel in the app. The only difference they see is that they now use Omni-Channel in the app to set their status and accept chat notifications. They may also see a change in their status options, as Omni-Channel presence statuses are configurable.

If you want to use Chat and Omni-Channel in Lightning Experience, you must use Omni-Channel routing for your chats. All you have to do is create a chat button with the routing type Omni-Channel and set up Skills-Based Routing Rules or assign your agents to queues. Then, add the Omni-Channel component and Live Chat Transcripts to your Lightning app, and your agents can start accepting chat requests.

- **[Compare Live Agent and Omni-Channel Routing for Chats](https://help.salesforce.com/s/articleView?id=service.live_agent_and_omni_compare_routing.htm&release=264.0.0&type=5)**  
    See the benefits and limitations of using Omni-Channel routing for chats or keeping Live Agent routing for chats. If you want to use Chat in Lightning Experience, you must use Omni-Channel routing.
- **[Manage Chat Capacity with Omni-Channel](https://help.salesforce.com/s/articleView?id=service.live_agent_managing_capacity_with_service_presence.htm&release=264.0.0&type=5)**  
    If your support organization has been using Chat for a while, you know that you can select an agent’s maximum number of chats by using the Chat Capacity field. When Omni-Channel is enabled in your Salesforce org, however, you need to manage your agent’s chat capacity using Omni-Channel configurations instead.