---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b600eec2ca0aa489a5a8054f051e128c40c0d13cd67183a8a58f6772079baa9
title: Offer Live Customer Support with Chat and Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/essentials_chat_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.essentials_chat_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5661481be9b9f6498828b0bd0c2b9c7649a7f0d35ce321aa8c00f12d3bebbc9b
description: Offer your customers instant conversation with web chat and Facebook Messenger for Essentials. Chats and messages are delivered to team members alongside their other work in Salesforce, so they can handle cases, chats, messages, and everything else side by side.
products:
  - Cross Cloud
release: "264"
---
# Offer Live Customer Support with Chat and Messaging

Offer your customers instant conversation with web chat and Facebook Messenger for Essentials. Chats and messages are delivered to team members alongside their other work in Salesforce, so they can handle cases, chats, messages, and everything else side by side.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Essentials is available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Web Chat

Embed web chat into your website or help center with the option to let customers log a case when your team’s away. You can display the chat button for customers in your website and help center.

![Waiting for a chat using Salesforce Essentials](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-essentials-264-0-0-production-enus/f9b97e2b-6d09-4132-976f-7358e2a80593/essentials/images/esw-chat-window-essentials.png)

Your team can accept chats in the Service Console. The first 100 characters of the customer's message appear in the chat header, so you can easily differentiate between all your in-progress chats (1). The Past Chats tab lets you quickly refer to previous chats with the customer (2).The handy toolbar gives you what you need to provide speedy service (3).

![The chat window in the service console.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-essentials-264-0-0-production-enus/f9b97e2b-6d09-4132-976f-7358e2a80593/essentials/images/essentials_web_chat_team.png)

## Facebook Messenger for Essentials

Facebook Messenger for Essentials connects your business’s Facebook page to Salesforce, so messages to your page don’t go unseen. Make sure that you have a business page ready to go before setting up Messaging.

You can respond to messages in the same place as your chats: right in the Service console. Your chats, messages, cases, and everything else open in tabs so you can take on multiple conversations at a time. Easily create related records so you don't lose important information, and your customers always get what they need.

![Create a related case while you talk with customers using Facebook Messenger.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-essentials-264-0-0-production-enus/f9b97e2b-6d09-4132-976f-7358e2a80593/essentials/images/messaging_conversation_related_case.png)

## How to Get Started

Essentials comes with 1 license of Web Chat and 1 license of Facebook Messenger for Essentials, so you can start right away. When you're ready, you can purchase more licenses for your team from the **Manage Subscription** page.

Want to see it in action? Our 1-mnute feature tour will show you how it all works. Watch the tour: [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-essentials-264-0-0-production-enus/f9b97e2b-6d09-4132-976f-7358e2a80593/resources-global/_corporate/images/play_btn.png)Talk to Customers in Real Time with Chat and Messaging](https://salesforce.vidyard.com/watch/KuTEux2wTYQN4FpzM6bMQK) (1 minute)

The Chat and Messaging setup pages are where you can dive in using simple guided setup flows. If you’re adding your team, the users you select during each flow can immediately start receiving chat and message requests. All they have to do is use the App Launcher to switch to the Service Console app, open Omni-Channel from the utility bar, and change their status to **Available - Chat** or **Available - Messaging**.

To add web chat to your website, paste the provided code snippet into your website before the closing body tag (`</body>`) on the pages where you want the chat button to be displayed.

To add web chat to your help center, drag the Embedded Service Chat component into your help center using the Experience Builder. Then open the security settings in the Experience Builder and add your chat endpoint URL as a trusted site. The chat endpoint is in your embedded chat code snippet as the `baseLiveAgentContentURL`. (If you lost your code snippet, you can find it in **Setup** | **Embedded Service**.)

#### See Also

- [Set Up Chat](https://help.salesforce.com/articleView?id=live_agent_lightning_experience_setup_flow.htm&language=en_US)
- [Set Up Messaging](https://help.salesforce.com/articleView?id=live_message_setup_flow.htm&language=en_US)
- [Manage Trusted URLs](https://help.salesforce.com/articleView?id=security_trusted_urls_manage.htm&language=en_US)