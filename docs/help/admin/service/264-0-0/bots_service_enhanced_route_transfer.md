---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00fe1c85a8cacc1d08d8a52c7b7cf1227c45f72e4e59d30c05d9fd0b9f92ea3c
title: Transfer Conversations with the Set Routing Type Dialog Step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_enhanced_route_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71d11c3e9a515af443e038275b3920b1b24c976df005b88a05ad5a2ff445098d
description: Use the Set Routing Type dialog step to route enhanced bot conversations to a different outbound Omni-Channel flow than the default outbound Omni-Channel flow. To route conversations from the Transfer to Agent dialog or the Transfer to Agent Next Step, use the Outbound Omni-Channel Flow setting instead.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Transfer Conversations with the Set Routing Type Dialog Step

Use the Set Routing Type dialog step to route enhanced bot conversations to a different outbound Omni-Channel flow than the default outbound Omni-Channel flow. To route conversations from the Transfer to Agent dialog or the Transfer to Agent Next Step, use the Outbound Omni-Channel Flow setting instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a> for Einstein Bots.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions</a> for Messaging.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85281e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85281e64 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85281e64 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note To use direct transfer to another enhanced bot instead of Omni-Channel Flow, follow the [Standard Bot steps for bot-to-bot transfers](https://help.salesforce.com/s/articleView?id=service.bots_service_transfer_bot.htm&release=264.0.0&type=5 "Create custom solutions in your org by adopting a multi-bot strategy. Use dialog Rule steps to transfer bot conversations to another bot."). Direct bot-to-bot transfers from enhanced to standard bots aren’t supported.

Before you begin, in Flow Builder, create an Omni-Channel flow for your transfer use case.

- [Route Conversations to an Enhanced Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_to.htm&release=264.0.0&type=5 "Create an Omni-Channel flow to route conversations to your bot over enhanced Messaging channels, including Enhanced Chat and enhanced third-party channels. You can add powerful business rules to a flow to send a conversation to a bot or a service rep based on your criteria.")
- [Omni-Channel Flow: Route Conversations to Queues](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_to_queues.htm&type=5&language=en_US)
- [Omni-Channel Flow: Route Conversations to a Specific Agent](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_to_specific_agent.htm&type=5&language=en_US)
- [Omni-Channel Flow: Route Conversations Using Skills](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_using_skills.htm&type=5&language=en_US)

After you create your Omni-Channel flow, navigate to the Bot Builder to set up a transfer using your flow.

To transfer conversations, use the Transfer rule action. If you transfer conversations using the End Chat action, then messaging sessions are ended.

1. Create an ID variable to define the destination Omni-Channel flow.
    1. In the Bot Builder menu, select **Variables** and click **New**.
    2. For the Data Type, select **ID**. For the SObject Type, select **Omni-Channel Flow**.
    3. Save your changes.
        
        ![The New Variable form with all fields completed to define a destination Omni-Channel flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_transfer_flow_variable.png)
2. In a dialog, add a Set Routing Type dialog step with the same flow ID variable to initiate the transfer.
    1. In the Bot Builder, navigate to the dialog you want to transfer from. Then from the Dialog Component Library, drag the **Set Routing Type** dialog step onto the canvas.
    2. In the Step Properties panel, complete these fields:
        
         
        | Field | Input |
        | --- | --- |
        | Route Type | Select **Omni-Channel Flow**. |
        | Route Destination | Select the Omni-Channel flow to use to transfer the conversation. |
        | Destination Variable | Select the ID variable that you created. |
    3. Click **Add Rule Action**.
    4. In the Rule Action field, select **Transfer**. In the Destination Variable field, select the ID variable set in the previous step to point to your Omni-Channel flow.
        
        ![A Set Routing Type dialog step configured to transfer to an Omni-Channel flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_transfer_flow_action.png)
    5. Save the dialog.

All conversations that aren’t routed go to the No Agent Available dialog.