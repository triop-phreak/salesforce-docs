---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f14471433a6190057a2fb9349f0020df0e1e48cc8a64eafd123e233da9837004
title: Replace Legacy Chat with Enhanced Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/miaw_replacing_chat_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd5c100d034147c6aa215b06395328f45ffb8c252c82e8321062c22759c498c6
description: Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to Enhanced Chat (formerly known as Messaging for In-App and Web). Assess your readiness for transition with Chat Transition Readiness Report. Enhanced Chat offers many of the chat features that you love plus asynchronous conversations that can be picked back up at any time. Learn more about product improvements, feature comparisons, and setup considerations to prepare for your move to Enhanced Chat.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Replace Legacy Chat with Enhanced Chat

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to Enhanced Chat (formerly known as Messaging for In-App and Web). Assess your readiness for transition with Chat Transition Readiness Report. Enhanced Chat offers many of the chat features that you love plus asynchronous conversations that can be picked back up at any time. Learn more about product improvements, feature comparisons, and setup considerations to prepare for your move to Enhanced Chat.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:6.666666666666667%">
        <col style="width:93.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions for Enhanced Chat.
            </a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.live_agent_intro.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions for Legacy
              Chat.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="miaw_replacing_chat_considerations__d1079e242"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="miaw_replacing_chat_considerations__d1079e242" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>This article applies to:</strong> Enhanced Chat and Legacy Chat channels.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_x.png" alt="X icon"></span>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>This article doesn’t apply to:</strong> Enhanced WhatsApp, Enhanced Facebook
            Messenger, Enhanced SMS, Enhanced Apple Messages for Business, and Bring Your Own
            Channel.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Beginning in June 2025, Messaging for In-App and Web is changing its name to Enhanced Chat. During this transition, you can possibly see references to both names in our documentation. We wish we could magically update the name everywhere at once, and we thank you for your patience as we evolve.

## The Conversation Is Now Asynchronous and Persistent

Legacy Chat was session-based, which meant that conversations ended when your customer closed the conversation window or lost connection with a service rep. Enhanced Chat conversation history remains in the window beyond a single interaction. With Enhanced Chat, service reps and customers can start and stop the conversation, then pick it back up at a later time. Customers can also message across tabs and devices without disconnecting the conversation.

If you prefer to stick with the synchronous workflow you used in chat, review [Create a Synchronous Messaging Experience in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_synchronous.htm&type=5&language=en_US).

## Enhanced Chat Is Part of the New Conversation Platform

Enhanced Chat is one of many channels built on our new conversation platform. The conversation platform also houses Salesforce Voice, Enhanced Messaging channels such as WhatsApp, and Partner Messaging Channels. This shared platform has several benefits.

- When we roll out a new feature, it’s often shared across all channels on the conversation platform. Service reps get a consistent experience, regardless of channel.
- We built these channels to scale beyond the customer support use case. For example, we built business-initiated outbound messaging with lead generation for sales teams in mind.

## The Legacy Chat Features That You Love Are Now in Enhanced Chat

[Enhanced Chat offers the same features that you enjoyed in Legacy Chat](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&release=264.0.0&type=5 "Review the benefits of Enhanced Chat, and compare the modernized channel to our Legacy Chat product."), plus some key improvements:

- Asynchronous and persistent conversations can happen across devices and be picked back up at any time.
- An API lets you delete data.
- Individual-Object Linking (which replaced Channel-Object Linking by moving the functionality to flows) offers a flow template for messaging sessions.
- Admins can create a library of messaging components that service reps use to send structured content to customers in messaging sessions. Components can include links, questions with options, secure forms, and time selectors.
- Conversation intelligence rules automatically notify supervisors or service reps in real time when a customer uses a flagged keyword in a messaging session.
- Omni-Channel flow-based routing provides more flexibility, such as routing directly to a service rep.
- Route conversations to and from enhanced bots that allow rich text and attachments.
- Business Hours let you hide the messaging window when your service reps aren’t working.
- Customers see an Estimated Wait Time letting them know how long before they’re connected to a service rep.
- Customers see auto-responses letting them know when a conversation starts or ends, when a service rep has joined, and more.
- Customers can see read and delivery receipts.
- Service reps can send outbound file attachments.
- Customers can send emoji.
- Customers can search messaging history.
- Enhanced Chat for Web can be added to Build Your Own (LWR) and Microsite (LWR) Experience Site templates, and to B2B and B2B2C Commerce templates.
- Enhanced Chat for In-App can send push notifications to customers.

## Enhanced Chat Includes AI Agent Support

Enhanced Chat is compatible with both AI agents, such as Agentforce Service Agent, and enhanced bots, so you can incorporate them into your support strategy to let your support reps focus on more complex inquiries. Legacy Chat supports standard bots only, and can't be used with AI agents. If you're migrating from Legacy Chat, you can clone your standard bots to turn them into enhanced bots.

## The Setup Experience Changed to Ensure Better Results

We offer a [Chat Transition Readiness Report](https://help.salesforce.com/s/articleView?id=service.miaw_chat_readiness_report.htm&release=264.0.0&type=5 "Preparing to move from Legacy Chat to Enhanced Chat? Use the Chat Transition Readiness Report to understand the complexity of your current chat setup and plan a smooth transition. This report highlights active deployments, configurations, and customizations, making it easier to assess the scale of your chat environment as you prepare for the transition.") to understand the complexity of your current chat setup and plan a smooth transition. This report highlights active deployments, configurations, and customizations, making it easier to assess the scale of your chat environment as you prepare for the transition.

We offer a Legacy Web Chat Migration (Beta) tool to quickly migrate to Enhanced Chat for Web. [Learn more](https://help.salesforce.com/s/articleView?id=service.legacy_chat_migration_tool.htm&release=264.0.0&type=5 "Migrate from Legacy Chat to Enhanced Chat in just a few clicks. Then take important steps to complete setup.").

Enhanced Chat for In-App is an SDK that requires manual configuration. To add Enhanced Chat for In-App to your mobile app:

- Similar to chat, configure an SDK to communicate with your Enhanced In-App Chat deployment. Install it with Gradle for Android. Install it with Swift Package Manager, CocoaPods, or manually for iOS.
- Enhanced Chat for In-App provides two production-quality layers of SDKs for each platform: A UI SDK that offers a ready-made but configurable UI and a Core App SDK that you can use to create your own UI from scratch. Chat’s Embedded Service SDK only offers a ready-made UI or some lower-level APIs for building your own UI.
- Similar to Chat’s Embedded Service SDK, the Enhanced Chat for In-App SDK requires you to create a configuration object to start a conversation. These objects have a different syntax, but the concept is the same. However, with Enhanced Chat for In-App, you can download a configuration file directly from your deployment in Setup and supply that file as the configuration information. You can still manually specify configuration values.
- Sending and receiving messages and the other elements of a chat conversation require you to use a different API than previously.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Migrating to Enhanced Chat requires Lightning Experience. If you're still using Salesforce Classic, now's the time to [get started with Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.lex_welcome_to_lex.htm&language=en_US).

## Learn More

- **[Compare Enhanced Chat Capabilities to Legacy Chat Capabilities](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&release=264.0.0&type=5)**  
    Review the benefits of Enhanced Chat, and compare the modernized channel to our Legacy Chat product.
- **[Assess Your Readiness to Transition to Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_chat_readiness_report.htm&release=264.0.0&type=5)**  
    Preparing to move from Legacy Chat to Enhanced Chat? Use the Chat Transition Readiness Report to understand the complexity of your current chat setup and plan a smooth transition. This report highlights active deployments, configurations, and customizations, making it easier to assess the scale of your chat environment as you prepare for the transition.
- **[Transitioning Your Reporting from Legacy Chat to Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_from_chat_reporting.htm&release=264.0.0&type=5)**  
    Move your metrics from Legacy Chat to Enhanced Chat.
- **[Use the Migration Tool to Move from Legacy Chat to Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.legacy_chat_migration_tool.htm&release=264.0.0&type=5)**  
    Migrate from Legacy Chat to Enhanced Chat in just a few clicks. Then take important steps to complete setup.
- **[Alternative Solutions for Legacy Chat Features That Aren’t Available in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_chat_feature_alternatives.htm&release=264.0.0&type=5)**  
    Planning to replace Legacy Chat with Enhanced Chat, but don’t see a Legacy Chat feature available in Enhanced Chat? Review this list of alternative solutions.

#### See Also

- [_Trailhead_: Migrating from Legacy Chat to Enhanced Chat](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat)
- [Enhanced Chat FAQ](https://help.salesforce.com/s/articleView?id=service.miaw_faq.htm&release=264.0.0&type=5 "Review answers to commonly asked questions about Enhanced Chat, formerly Messaging for In-App and Web.")