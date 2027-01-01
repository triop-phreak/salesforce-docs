---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59489d86c1ff21e4d443110114dadab584520ff24f703956264afd8dc6a369a8
title: What’s Messaging?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_introduction.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_introduction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9126b61219e08149ca1cfc1162c98208fbf2cb99d8aeeafe79711e409c108fc6
description: Seventy-five percent of adults want to communicate with brands the same way they do friends and family—through messaging. Messaging in Service Cloud provides a rich, efficient conversation experience for customers, service reps, and supervisors.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# What’s Messaging?

Seventy-five percent of adults want to communicate with brands the same way they do friends and family—through messaging. Messaging in Service Cloud provides a rich, efficient conversation experience for customers, service reps, and supervisors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="messaging_introduction__d618e297"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_introduction__d618e297" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for
            Business, Enhanced LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

![Service console showing a messaging session](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_console.png)

Salesforce supports multiple types of Messaging channels. With Enhanced Chat, you can add messaging to your website or mobile app. With a WhatsApp, Facebook Messenger, LINE, Apple Messages for Business, SMS, or RCS channel, you can support customers in a familiar setting—all from one browser tab. And with Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS, you can add a partner integration with an external messaging service.

![Graphic showing four stages: Customer sends message, Omni-Channel routes, AI agent or reps assist, and Supervisor monitors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_conceptual_graphic.png)

## Multi-Channel Support

With Salesforce Messaging, your support team helps customers over their preferred messaging channel without leaving the Service Console. When customers need help from your business, they can message you on any channel you’ve set up and get help from a service rep, AI agent, or bot. You choose the channels where you communicate with your customers—for example, you may prefer to set up only a WhatsApp channel.

Reps in most Messaging channels can also proactively start conversations with customers, or your business can add automation to send notification messages to customers. If a customer responds to a notification, their response is routed back to your support team.

## Routing by Omni-Channel

Salesforce's routing tool assigns incoming messages to queues, flows, or service reps. Queue-based routing is ideal for simple routing scenarios. Alternatively, use Flow Builder to set up an Omni-Channel flow, which supports more complex routing logic.

## Service Console

Incoming messages appear in the Omni-Channel utility or sidebar in the Service Console, just like phone calls. Service reps can accept a message and start chatting.

The Enhanced Conversation component in the console shows current and past messages exchanged with the customer. Messaging user records, created for anyone who has exchanged messages with your company, show the user's related Salesforce records and all of their messaging sessions in a particular channel.

To let service reps gather and share information in familiar formats, create a library of interactive components. Messaging components are available in several formats, including rich links, questions with options, forms, and time selectors. Reps use the messaging component action or a custom flow to send a messaging component to a customer during a session. Depending on the channel capabilities, your team can also send and receive familiar content types such as images, videos, audio messages, and PDFs.

Sometimes, a service rep isn't able to resolve a customer's issue on their own. When this happens, they have options: they can exchange private messages with a supervisor to troubleshoot, transfer the session to another member of their team, or if the customer stops responding, mark the session inactive.

## AI Solutions

To reduce the load on your support reps, create an enhanced bot or an AI agent, such as Agentforce Service Agent. An AI agent functions as an autonomous member of your support team: with the help of the Salesforce AI reasoning engine, it can carry on realistic conversations with customers, complete a range of actions in Salesforce, and proactively advance your customer service goals. Best of all, setting one up takes just a few minutes, and you can [try it yourself in Trailhead](https://trailhead.salesforce.com/content/learn/trails/get-ready-for-agentforce). Alternatively, add an enhanced bot to your Messaging channels to field common questions. Unlike AI agents, bots rely on scripted conversations and require some human involvement.

AI agents and bots benefit you and your support team in several key ways: They help you resolve cases faster, and shorten messaging sessions by letting customers self-direct. While these tools are an optional part of Messaging, they can help you scale your business's customer service strategy, boosting your efficiency without increasing the number of reps.

- **[Messaging Limits and Considerations](https://help.salesforce.com/s/articleView?id=service.livemessage_limitations.htm&release=264.0.0&type=5)**  
    Before you get started with Messaging, review key limits and considerations.
- **[Compare Messaging Channel Capabilities](https://help.salesforce.com/s/articleView?id=service.livemessage_managed_package_lex_differences.htm&release=264.0.0&type=5)**  
    Explore the capabilities of Messaging channels in Service Cloud.
- **[Enhanced Chat and Messaging Glossary](https://help.salesforce.com/s/articleView?id=service.miaw_glossary.htm&release=264.0.0&type=5)**  
    When you’re setting up Enhanced Chat or Messaging, it’s helpful to understand the terms that we use to talk about these services.
- **[Lifecycle of a Messaging Session](https://help.salesforce.com/s/articleView?id=service.messaging_life_cycle.htm&release=264.0.0&type=5)**  
    Learn how Salesforce tracks messaging sessions in Service Cloud, from the first message to the last. Understanding session status transitions helps you route and monitor inquiries effectively.
- **[Considerations for Upgrading to Credits-Based Messaging with Agentforce Contact Center Digital](https://help.salesforce.com/s/articleView?id=service.messaging_accd_considerations.htm&release=264.0.0&type=5)**  
    As of February 23, 2026, you can access Messaging via the existing Digital Engagement add-on, or via the new Agentforce Contact Center Digital add-on. Agentforce Contact Center Digital uses a different billing model based on message credits in Digital Wallet.

#### See Also

- [_Trailhead:_ Salesforce Messaging](https://trailhead.salesforce.com/content/learn/modules/salesforce-messaging)