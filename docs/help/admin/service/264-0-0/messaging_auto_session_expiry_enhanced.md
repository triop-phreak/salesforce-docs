---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c94c395248a7bde6b337b965fa50ccb37c690219b17f7474ab798023f96184ff
title: Automated Session Expiry and Inactivity Handling for Enhanced Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_auto_session_expiry_enhanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_auto_session_expiry_enhanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fce136b38e184fd56fe01e6ed56b186efb86c3e194d94e0c9b3a65dc838bfe7a
description: Inactivity in Enhanced Chat is handled differently depending on certain timeout settings and whether a service representative, bot, or Agentforce Service agent is involved in the conversation.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Automated Session Expiry and Inactivity Handling for Enhanced Chat

Inactivity in Enhanced Chat is handled differently depending on certain timeout settings and whether a service representative, bot, or Agentforce Service agent is involved in the conversation.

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
            <a name="messaging_auto_session_expiry_enhanced__image_awc_qgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_auto_session_expiry_enhanced__image_awc_qgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Messaging for In-App, Messaging for Web channels, enhanced WhatsApp, enhanced
            Facebook Messenger, enhanced SMS, enhanced Apple Messages for Business, enhanced LINE,
            and Bring Your Own Channel</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Standard WhatsApp, standard Facebook Messenger, and standard SMS channels</td>

        </tr>
      </tbody>
    </table>

There are four settings that influence session expiration:

- **Enhanced Chat Channel Inactivity Timeout**: This setting does not end the session but changes its status to inactive.
- **Enhanced Chat Channel Authorization Token Expiration**: The validity period of the token that authorizes the Enhanced Chat channel.
- **Bot Timeout**: Specific timeout settings for Enhanced Bots.
- **Agent Timeout**: Specific timeout settings for Agentforce Service agents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note There is currently no support for configurable session inactivity for Agentforce agents. The inactivity setting on the Messaging Channel applies only to service reps.

For conversations involving customer service representatives, customer inactivity is [configured](https://help.salesforce.com/s/articleView?id=service.messaging_auto_end.htm&language=en_US) on the messaging channel and determines when the session expires.

For conversations involving an Enhanced Bot, the following timeouts determine when the session expiries:

- **Channel Authorization Token Timeout**: Defaulted to 6 hours for authenticated users and 1 hour for unauthenticated users.
- **Bot Timeout**: Defaulted to 2 hours, but can be configured in Bot Builder (beta) if your org has the `ConfigureInactivityTimeout` permission enabled.

Here's how they work:

- If the channel authorization token timeout is triggered first, nothing happens immediately. However, if the client then tries to communicate with the server, the session and conversations ends. A new conversation will need to be started.
- If the bot timeout is triggered first, both the messaging session and bot session end, and the bot is removed.

For conversations involving an Agentforce Service agent, the following timeouts determine when the session expires:

- **Channel Authorization Token Timeout**: Defaulted to 6 hours for authenticated users and 1 hour for unauthenticated users.
- **Agent Session Timeout**: 2 hours for Agentforce Service agents.

Here's how they work:

- If the channel authorization token timeout is triggered first, nothing happens right away. However, if the client then tries to connect to the server, a new conversation will be needed. The session will still be active, and the agent will remain in the conversation.
- If the agent session expiry is triggered first, both the messaging session and bot session (if there was one) end, and the agent is removed.