---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7bd3751666c2875a84949843f280d28750da24c92b8c8340f8390de278adb8e
title: Block Unwanted Chat Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_block_IPs_enduser.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_block_IPs_enduser.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae3a16941f0c21f6d48e1151102eca050c01d9fe9695ba5f8fe221adfe94c8e7
description: You can block chats from troublesome customers right from the Salesforce console. For example, if a customer is using abusive language or sending spam messages, you can block that user from starting a new chat.
products:
  - Service Cloud
release: "264"
---
# Block Unwanted Chat Customers

You can block chats from troublesome customers right from the Salesforce console. For example, if a customer is using abusive language or sending spam messages, you can block that user from starting a new chat.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6452e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6452e55 ">To chat with visitors in Chat in the Salesforce console: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6452e55 ">Chat is enabled, set up, and included in a Salesforce console app</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

Blocking a chat ends the chat and blocks any new chat requests coming from that user’s IP (Internet Protocol) address.

If your Salesforce org is receiving many spam chats from a particular region, your administrator can block entire ranges of IP addresses.

1. In the interaction pane, click the![Block](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/support_legacy/images/chat/live_agent_block_icon_.png) icon.
2. (Optional) Enter a comment explaining why you’re blocking this visitor.
3. Click **Block**.

When you click **Block** , you immediately end the chat, and the visitor sees a notification that an agent ended the chat. If multiple agents are engaged in a conference, **Block** immediately ends the conference, and the other agents are also notified.

If you don’t see the ![Block](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/support_legacy/images/chat/live_agent_block_icon_.png) icon in your console, contact your Salesforce admin to enable it. Only a Salesforce admin can unblock an IP address.