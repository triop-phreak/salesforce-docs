---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 897cae030ed604185c94c4c60bb6b8ba996fb0169115130752b207f0b25b7ed0
title: Transfer Bot Conversations to Another Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_transfer_bot.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_transfer_bot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e75a5599af13fbe4117314536b75d4a08d3c848aa4bf68ffb8721d61297ef859
description: Create custom solutions in your org by adopting a multi-bot strategy. Use dialog Rule steps to transfer bot conversations to another bot.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Transfer Bot Conversations to Another Bot

Create custom solutions in your org by adopting a multi-bot strategy. Use dialog Rule steps to transfer bot conversations to another bot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19713e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19713e55 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19713e55 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

Bot-to-bot transfers between standard and enhanced bots aren’t supported. Both bots in a bot-to-bot transfer must be of the same type.

When you create multiple bots, you can transfer conversations from one bot to another. Some businesses build bots based on function. For example, one bot starts the interaction and then transfers the conversation to a sales or service bot based on customer input. Other businesses build bots based on customer location or language. When a bot transfers the conversation to another bot, each conversation is counted as a unique conversation.

To transfer a conversation to another bot, start with two bots: the source bot and the destination bot. Create an ID variable to define the destination bot. Then use a Rule dialog step with the same bot ID variable to initiate the transfer.

1. Create an ID variable to define the destination bot.
    1. In the Bot Builder menu, select **Variables**.
    2. Click **New**.
    3. For the Data Type, select **ID**. For the SObject Type, select **Bot**.
    4. Click **Save**.
2. From the Dialog Component Library, drag the **Set Routing Type** onto the canvas.
3. In the Step Properties panel, in the Route Type field, select **Bot**. In the Route Source field, select the destination bot. In the Destination Variable field, select the ID variable that you created.
4. Click **Add Rule Action**.
5. In the Rule Action field, select **Transfer**. In the Destination Variable field, select the ID variable set in the previous step.
6. Save the dialog.
    
    ![Set a rule action to transfer the conversation to a bot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_transfer_bot_rule_action.png)