---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac5bfae0b85b9c7eae1936fe2e839782a5a3fc7aae2b8a4f6de1e95249d22bf4
title: Transfer Bot Conversations to a Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_transfer_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_transfer_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b82dcbff939e7f64e4a51d1a2947700178a6f2919fbd77d139b1d56aada9d111
description: You can route bot conversations to a queue of service reps by using Rule dialog steps. And you can help customers who initiate a transfer when service reps are offline with the No Available Agents dialog.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Transfer Bot Conversations to a Queue

You can route bot conversations to a queue of service reps by using Rule dialog steps. And you can help customers who initiate a transfer when service reps are offline with the No Available Agents dialog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11169e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11169e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11169e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

To transfer a conversation to a queue, create an ID variable to define the destination queue. Then use a Rule dialog step with the same queue ID variable to initiate the transfer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Bot-to-Queue transfers count as two conversations. After the transfer, service reps can’t transfer conversations back to a bot.

1. Create an ID variable to define the destination queue.
    1. In the Bot Builder menu, select **Variables** and click **New**.
    2. For the Data Type, select **ID**. For the SObject Type, select **Queue**.
    3. Click **Save**.
        
        ![Create a variable to set your transfer ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_transfer_queue_variable.png)
2. From the Dialog Component Library, drag the **Set Routing Type** rule step onto the canvas.
3. In the Step Properties panel, in the Route Type field, select **Queue**. In the Route Source field, select the queue that you want to transfer to. In the Destination Variable field, select the ID variable that you created.
4. Click **Add Rule Action**.
5. In the Rule Action field, select **Transfer**. In the Destination Variable field, select the ID variable set in the previous step.
    
    ![Set a rule action to transfer the conversation to a queue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_transfer_queue_rule_action.png)
6. Save the dialog.

Resolving Transfer Issues with the No Available Agents System Dialog

In Chat, if a transfer is started, the bot follows this process to identify the destination of the conversation:

- The bot first checks for service rep capacity. If a service rep is available to take the chat, the bot transfers to the service rep.
- If all service reps are at capacity, the bot reviews the settings of the Chat Button record assigned to the bot to identify the queue size. The bot reviews the queue size only if Enable Queue is checked, and uses the Overall Queue Size or the Queue Size Per Agent to identify the size. You can identify the Chat Button assigned to the bot by visiting the Deployments section of the Bot Overview page.
- If there’s room to wait in the queue defined by the Chat Button, the session gets added to the queue and a message is sent to the customer to let them know they’re on hold.
- If there’s no room to wait in the queue, the bot moves to the No Agent system dialog.

If you don’t see the No Agent dialog by default, you can assign a dialog to the No Agent functionality by selecting Set as No Available Agents in the dialog dropdown.

![An image of the No Agent system dialog in newer bots.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_transfer_no_agent.png)

![Set a No Agent dialog for older bots.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_transfer_set_no_agent.png)

Bot Behavior in Messaging

In Messaging, the bot checks service rep availability by using the business hours in the Messaging Settings. If the transfer is attempted outside of the set business hours, the bot moves to the No Agent dialog. To set business hours, see [Modify Messaging Channel Settings](https://help.salesforce.com/s/articleView?id=service.livemessage_modify_channel_settings.htm&type=5&language=en_US).

Bots using Messaging without a No Available Agents dialog defined attempt to transfer the conversation. If no service reps are available, the bot ends the conversation without notifying the customer. We recommend assigning a No Agent dialog and including a message informing the customer that the conversation has ended.

- **[Track Transfer Status and Agent Availability](https://help.salesforce.com/s/articleView?id=service.bots_service_track_transfer_status_and_agent_availability.htm&release=264.0.0&type=5)**  
    You can monitor transfer routing details — including destination queue names and agent availability — and cancel transfer or conference requests directly from the transfer dialogue box.