---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24f76092d4892db27f794040c285c63926edde8361bafc66cef9b5d83fb112e1
title: Transfer Bot Conversations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_transfer_bot_conversations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_transfer_bot_conversations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db6f6e53718e6627fc6b6062224a92a8fcc30a12e45498ad0724c9cb749750f0
description: Einstein Bots are team players. They’re great at passing conversations to the team member that is most likely to solve a customer issue. Whether you program your bot to transfer to a service rep or to another bot, the following steps show you the best way to set up bot conversation transfers.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Transfer Bot Conversations

Einstein Bots are team players. They’re great at passing conversations to the team member that is most likely to solve a customer issue. Whether you program your bot to transfer to a service rep or to another bot, the following steps show you the best way to set up bot conversation transfers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Starting August 17, 2026, Einstein Bots is in Maintenance Mode. Existing Einstein Bots continue to be supported and can be used after August 17, 2026. However, no new features or enhancements will be added, and we recommend using Agentforce for new AI agent implementations. See [Upgrade Bots to Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_create.htm&type=5&language=en_US) and [Learn about Agentforce](https://trailhead.salesforce.com/content/learn/trails/design-and-implement-ai-agents-with-agentforce).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60484e66">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60484e66 ">To build and manage Einstein Bots:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60484e66 ">
            <p>Customize Application</p>
            <p>OR</p>
            <p>Modify Metadata</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Manage Bots</p>
          </td>

        </tr>
      </tbody>
    </table>

## Use the Transfer to Agent System Dialog to Transfer Conversations

You can transfer conversations to a service rep in the queue attached to the deployment or connection defined on the Overview page by pointing to the Transfer to Agent dialog. Select **Transfer to an agent** in the Next Step section. If you set any other transfer dialog steps, the bot ignores the Next Step and uses the dialog step instructions instead.

![Use Next Step to transfer to a service rep or queue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_next_step_transfer.png)

## Use a Dialog Rule Step to Transfer Conversations

You can also use Rule dialog steps to transfer conversations to a specific queue or to another bot.

- **[Transfer Bot Conversations to a Queue](https://help.salesforce.com/s/articleView?id=service.bots_service_transfer_queue.htm&release=264.0.0&type=5)**  
    You can route bot conversations to a queue of service reps by using Rule dialog steps. And you can help customers who initiate a transfer when service reps are offline with the No Available Agents dialog.
- **[Transfer Bot Conversations to Another Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_transfer_bot.htm&release=264.0.0&type=5)**  
    Create custom solutions in your org by adopting a multi-bot strategy. Use dialog Rule steps to transfer bot conversations to another bot.
- **[Use Skills-Based Routing to Transfer Bot Conversations](https://help.salesforce.com/s/articleView?id=service.bots_service_transfer_skills.htm&release=264.0.0&type=5)**  
    Increase customer satisfaction with skills-based service rep routing and bots. Now you can route work items to service reps that can best serve customer needs based on skills like language or technical expertise. Skills-based routing makes bots the first point of customer contact. The bot identifies the required skills then transfers the customer to the next available service rep that matches their needs. Skills-based routing works the same across all channels.