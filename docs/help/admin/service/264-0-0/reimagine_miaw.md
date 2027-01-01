---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2be30c8826e1526dfcf0bc08ffd83c8a89fec66d236a8f2f6b79bc1545588ccc
title: What’s Enhanced Chat?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/reimagine_miaw.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.reimagine_miaw.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74b49a84f1ea9d4d46000bb0b0215c1470566c367c8ad7eb3628a22b0328fc56
description: Enhanced Chat provides your customers with a personalized messaging experience from your mobile app or website to the Service Console.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# What’s Enhanced Chat?

Enhanced Chat provides your customers with a personalized messaging experience from your mobile app or website to the Service Console.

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
            <a name="reimagine_miaw__d911e335"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="reimagine_miaw__d911e335" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat and Enhanced Web Chat channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple
            Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

Enhanced Chat offers an asynchronous conversation experience where customers can stop and then resume the chat at any time without losing conversation history. Customers can also chat across browser tabs and devices without losing the conversational thread. To review the full range of features, see [Compare Legacy Chat to Enhanced Chat Capabilities](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&release=264.0.0&type=5 "Review the benefits of Enhanced Chat, and compare the modernized channel to our Legacy Chat product.").

## Understand the Flow of Data

Understand how your customer’s information flows from a pre-chat form, to record generation and connection to the right member of your support team.

A customer requests a messaging conversation and provides contact info and other details in a pre-chat form. Their form-field inputs travel in your new messaging channel and are mapped as parameters. The flow you set helps define where the inputs go, such as an email address or an order number. A service rep connects and is ready to help with specific information at their fingertips. Optionally, a new Salesforce record can be created or updated as part of your enhanced flow.

![Diagram with each stage in dataflow process: request conversation, pre-chat form, messaging parameters, flow definition, Salesforce records, and service rep routing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/miaw/miaw_data_flow_diagram.png)

- **[Replace Legacy Chat with Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&release=264.0.0&type=5)**  
    Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to Enhanced Chat (formerly known as Messaging for In-App and Web). Assess your readiness for transition with Chat Transition Readiness Report. Enhanced Chat offers many of the chat features that you love plus asynchronous conversations that can be picked back up at any time. Learn more about product improvements, feature comparisons, and setup considerations to prepare for your move to Enhanced Chat.
- **[What’s Enhanced Chat v2?](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_v2_intro.htm&release=264.0.0&type=5)**  
    Enhanced Chat v2 is a new customer interface for Enhanced Chat that's optimized for modernized features and agentic use cases, including multimodal experiences.
- **[Plan for Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.planning_checklist.htm&release=264.0.0&type=5)**  
    Before configuring an Enhanced Chat experience, consider your business's current support goals. This step helps you select the right Omni-Channel routing approach, pre-chat form fields, and custom parameters to personalize the experience.
- **[Create a Synchronous Chat Experience in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_synchronous.htm&release=264.0.0&type=5)**  
    Enhanced Chat provides an asynchronous chat experience, which allows the end user to start, stop, and resume the same conversation when it’s convenient. However, Enhanced Chat also supports synchronous conversations with a clear beginning and end.
- **[Considerations and Limitations for Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_considerations_and_limitations.htm&release=264.0.0&type=5)**  
    Before starting your setup process, review the considerations and limitations for Enhanced Chat.
- **[Enhanced Chat FAQ](https://help.salesforce.com/s/articleView?id=service.miaw_faq.htm&release=264.0.0&type=5)**  
    Review answers to commonly asked questions about Enhanced Chat, formerly Messaging for In-App and Web.
- **[Rate Limits for Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_rate_limits.htm&release=264.0.0&type=5)**  
    Before starting your setup process, review the rate limits for Enhanced Chat.
- **[Enhanced Chat Preview Default Settings](https://help.salesforce.com/s/articleView?id=service.messaging_miaw_default_settings.htm&release=264.0.0&type=5)**  
    When you turn on Enhanced Chat in Salesforce Go, these settings become active.