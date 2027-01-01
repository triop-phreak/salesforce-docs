---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6943c7faf6305352e4979a0c86c67e4ff872971a6e0e85e871b3f22178aa4a13
title: Optimize Enhanced Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_optimize_miaw.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_optimize_miaw.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 519eef71aa17873e6fcf4d9253eae71b02a070425a612fdb7ec680653e9c24ee
description: After you complete the basic setup of your Enhanced Chat channel, you can add additional features to customize the service rep and customer messaging experience. For example, set business hours for your channel, show customers an estimated wait time in the messaging window, or control the actions that customers can take in a messaging session.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Optimize Enhanced Chat

After you complete the basic setup of your Enhanced Chat channel, you can add additional features to customize the service rep and customer messaging experience. For example, set business hours for your channel, show customers an estimated wait time in the messaging window, or control the actions that customers can take in a messaging session.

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
              <a name="messaging_optimize_miaw__d1243e335"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_optimize_miaw__d1243e335" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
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

- **[Set Up Session-Based Chat](https://help.salesforce.com/s/articleView?id=service.miaw_session_based_chat.htm&release=264.0.0&type=5)**  
    Enable Session-Based Chat to automatically end conversations when a chat session ends to provide a synchronous chat experience and help reps manage active sessions efficiently.
- **[Set Up and Customize an Automated Invitation](https://help.salesforce.com/s/articleView?id=service.miaw_chat_invitations.htm&release=264.0.0&type=5)**  
    Proactively invite customers to start a chat with a service rep or AI agent in Enhanced Chat with automated chat invitations. You can set rules, conditions, and implement a custom invitation. Automated invitations appear after a customer visits your site. If the customer refreshes the page or closes the browser, the invitation is resent. You can also resend invitations after they're accepted or rejected.
- **[Set Up Abandoned Chat Timeouts](https://help.salesforce.com/s/articleView?id=service.miaw_enable_abandoned_chat_timeouts.htm&release=264.0.0&type=5)**  
    Configure a timeout that moves abandoned messaging sessions to an inactive state when customers leave a conversation by closing their browser or tab, navigating away from the page, or losing their connection.
- **[Show Customers an Estimated Wait Time in the Chat Conversation Window](https://help.salesforce.com/s/articleView?id=service.miaw_estimated_wait_time.htm&release=264.0.0&type=5)**  
    Automatically tell customers how many minutes they have to wait before being connected to a service rep. Build customer trust by setting expectations.
- **[Show Customers Their Queue Position in the Messaging Window](https://help.salesforce.com/s/articleView?id=service.miaw_show_queue_position.htm&release=264.0.0&type=5)**  
    Keep customers informed by showing them their real-time position in the queue while they wait to connect with a service rep. Build customer trust by setting expectations and reduce abandoned sessions.
- **[Customize the File Sharing Experience in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_customer_file_types.htm&release=264.0.0&type=5)**  
    Choose which file types your users can send in Enhanced Chat and specify the maximum file size limit. The file sharing settings on the Messaging Settings Setup page apply to the files that end users send to service reps and AI agents.
- **[Allow End Users to Download a Transcript of a Messaging Session](https://help.salesforce.com/s/articleView?id=service.miaw_download_transcript.htm&release=264.0.0&type=5)**  
    While Enhanced Chat shows messaging history in the conversation window to verified end users, unverified end users want to review messaging history. Now, unverified and verified end users can download a PDF conversation transcript after the session ends.
- **[Use Fallback Message to Help Customers During an Enhanced Chat Downtime](https://help.salesforce.com/s/articleView?id=service.messaging_fallback_message.htm&release=264.0.0&type=5)**  
    Write a fallback message to send customers in the messaging conversation window in the event of a service downtime.
- **[Control Chat Button Visibility in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_chat_button_visibility.htm&release=264.0.0&type=5)**  
    Improve support efficiency by showing the chat button only when service reps are available. Set fallback queue limits per rep or across all reps, so your team manages demand effectively and customers connect only when support is ready to respond. When you turn on Chat Button Visibility in Enhanced Chat v1 or Agent Availability in Enhanced Chat v2, the chat button appears only when at least one rep is online and within the defined queue limits, and it automatically updates as availability changes.
- **[Set Business Hours in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_business_hours.htm&release=264.0.0&type=5)**  
    Don’t leave your customers waiting. Prevent customers from starting new messaging sessions outside of your business hours. After setting business hours, the Enhanced Web Chat button disappears when you’re not working, and Enhanced In-App Chat customers see a banner letting them know that your business hours are over. Use the API to prevent incoming Enhanced In-App Chat conversations outside of business hours.
- **[Add Terms and Conditions Acceptance to your Pre-Chat Form](https://help.salesforce.com/s/articleView?id=service.messaging_terms_and_conditions.htm&release=264.0.0&type=5)**  
    Inform your customers that you track or record conversation data, or share other important information, by presenting your Terms and Conditions automatically through your pre-chat form.
- **[Show Visitor Names in the Conversation Window](https://help.salesforce.com/s/articleView?id=service.miaw_show_visitors_name.htm&release=264.0.0&type=5)**  
    Help your service reps identify who they’re assisting by showing visitor names in the conversation window. Choose up to three pre-chat fields to define how each visitor’s name appears, with Guest used when no name is available.
- **[Show the Emoji Keyboard in Enhanced Web Chat](https://help.salesforce.com/s/articleView?id=service.miaw_emoji.htm&release=264.0.0&type=5)**  
    Choose to allow Enhanced Web Chat customers to send emoji to service reps in messaging conversations. On the Embedded Service Deployment Settings page, turn on the keyboard.
- **[Customize the Enter or Return Key in Enhanced Chat for Web](https://help.salesforce.com/s/articleView?id=service.miaw_enter_or_return.htm&release=264.0.0&type=5)**  
    By default, Enhanced Chat for Web is configured so that the Enter or Return key sends a message. To make it start a new line of text instead, change the deployment settings.
- **[Customize Your UI with Lightning Web Components](https://help.salesforce.com/s/articleView?id=service.messaging_lightning_web_components.htm&release=264.0.0&type=5)**  
    To update the look and feel of your customer-facing messaging interface, create and add Lightning Web Components.
- **[Clone Your Enhanced In-App Chat Deployment](https://help.salesforce.com/s/articleView?id=service.messaging_clone.htm&release=264.0.0&type=5)**  
    To prevent outages for customers who haven’t yet upgraded to the latest version of your mobile app, clone your Enhanced In-App Chat deployment before releasing a new feature. Roll out the new feature on the cloned version of the deployment while allowing customers who haven’t yet upgraded to keep using the older version.