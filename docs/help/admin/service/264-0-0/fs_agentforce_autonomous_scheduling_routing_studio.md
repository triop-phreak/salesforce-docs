---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3436d0aa4ab28774eb483d799ba7fadf6580133b13127ceab9f1ac59ddc1a44
title: Route Your Autonomous Scheduling Conversations in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_routing_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_routing_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ec2668f11743d39726c015c62416675a139803f9d0d6634aead39917871a636
description: Set up flows to route conversations to the required agent and from the agent to an escalation queue, rep, or other destination you specify.
products:
  - Field Service
release: "264"
---
# Route Your Autonomous Scheduling Conversations in the New Agentforce Builder

Set up flows to route conversations to the required agent and from the agent to an escalation queue, rep, or other destination you specify.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note This task isn’t completed in the Salesforce Go setup and must be done manually.

Autonomous Scheduling requires separate agents for Customer-Initiated Scheduling and Customer Outreach.

The Customer-Initiated Scheduling agent requires the customer to verify their identity and includes a welcome message that’s shown at the beginning of the conversation.

The Customer Outreach agent doesn’t ask the customer to verify their identity and it doesn’t include a welcome message. It’s set up this way because you’re reaching out to a specific customer with a predefined outreach message and therefore you don’t need them to verify their identity.

For a smooth customer experience, it’s best practice to have these agents use the same messaging channel, but make sure that your setup can recognize which agent should be triggered at the start of the messaging session. This way, the customer is only asked to verify their identity when needed and the welcome message is only shown when needed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60957e103">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60957e103 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60957e103 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

## Set Up the Inbound Routing Flow and Connect it to Your Messaging Channel

To use a single messaging channel for both the Customer-Initiated Scheduling agent and the Customer Outreach agent, follow these steps.

1. From Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Open the **Route Conversations to Agentforce Service Agents** flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note If you already created an inbound flow when setting up the routing for your Customer-Initiated Scheduling agent, open that flow and skip to Step 5.
3. Click **Save As New Flow**.
4. Enter a label. The API name is populated for you.
5. After the Process Customer’s Locale element, add a Get Records element.
    1. For Label, enter Get Messaging Session.
        
        The API name is populated for you.
    2. For Object, find and select Messaging Session.
    3. Under Filter Messaging Session Records, enter this condition:
        
        Field: Messaging Session ID
        
        Operator: Equals
        
        Value: recordID
6. After the Get Records element, add a Decision element.
    1. For Label, enter Is Messaging Session Outbound or Inbound?
        
        The API name is populated for you.
    2. Add the details of the first outcome.
        
        Outcome Label: Outbound
        
        Resource: Find and select Messaging Session from Get Messaging Session and then find and select Origin. When you click the value, it looks like this {!Get\_Messaging\_Session.Origin}.
        
        Value: Triggered Outbound
    3. In the second outcome, for the Outcome Label, enter Inbound (Default).
7. Remove the Route Work element from the end of the flow.
8. After the Outbound decision outcome, add a Route Work action.
    1. For Label, enter Route to Customer Outreach Agent. The API name is populated for you.
    2. For Record ID Variable, find and select the **recordID** variable.
    3. For Service Channel, select **Messaging**.
    4. For Route To, select **Agentforce Service Agent**.
    5. For Agentforce Service Agent, find and select the agent that you created for Customer Outreach.
    6. Find and select your Fallback Queue.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note The fallback queue helps you move around between the agent and the service reps when escalation is required. If you don’t already have a queue, see [Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US).
9. After the Inbound decision outcome, add a Route Work action.
    1. Copy the Route Work element that you created and paste it under the Inbound decision outcome.
    2. Change the label to Route to Customer-Initiated Scheduling Agent.
        
        Update the API name accordingly.
    3. For Agentforce Service Agent, find and select the agent that you created for Customer-Initiated Scheduling.
10. Save and activate the flow.
11. Connect the flow to your messaging channel.
    1. From Setup, in the Quick Find box, enter Messaging, and then select **Messaging Settings**.
    2. Open the required messaging channel.
    3. In Omni-Channel Routing, click **Edit**.
    4. For Routing Type, select **Omni-Flow**.
    5. For Flow Definition, select the Inbound flow that you created.
    6. For Fallback Queue, select the same queue that you selected when you created your Omni-Channel flows.
    7. Save your changes.

## Set Up the Escalations Flow and Connect it to Your Agent

This flow routes conversations from the agent to an escalation queue, rep, or other destination you specify.

1. Set up the flow.
    1. In Setup, find and select **Flows**.
    2. Open the **Route Conversations to Agentforce Service Agents** flow.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note If you want to use the same flow that you created for Customer-Initiated Scheduling, skip to Step 2.
    3. Click **Save As New Flow**.
    4. Enter a label. The API name is populated for you.
    5. In the Route Work element, change the label, API name, and description to indicate that you’re routing to a queue.
    6. For Route To, select **Queue**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note If you can’t see this field, remove the selected Service Channel and add it again.
    7. Find and select your Queue ID.
    8. Save and activate the flow.
2. Connect the flow to your agent.
    1. From the App Launcher, enter Agent, and then select **Agentforce Studio**.
    2. On the Agents tab, click the name of your agent.
    3. In the Explorer panel, select the Settings of your Messaging connection.
    4. On the canvas, select the flow that you created in the Escalation Flow field. If your flow doesn’t appear in the list, activate the flow and try again.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you have an [inbound flow](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_routing_studio.htm&release=264.0.0&type=5 "To use a single messaging channel for both the Customer-Initiated Scheduling agent and the Customer Outreach agent, follow these steps."), make sure that you can also see the connection to that flow in these settings.