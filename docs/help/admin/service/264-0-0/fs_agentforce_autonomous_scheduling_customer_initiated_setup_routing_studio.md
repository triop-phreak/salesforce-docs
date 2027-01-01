---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3b7b79f712b1ce0a55ea164d51306045b02420d7eda2ff4ec3b8965f686cdf2
title: Route Your Customer-Initiated Scheduling Conversations in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_customer_initiated_setup_routing_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_initiated_setup_routing_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26db7d9648a94fe3e8aaf4c718d1dfd932280006b6930834f7762f6656456a2e
description: Set up flows to route conversations to and from your agent.
products:
  - Field Service
release: "264"
---
# Route Your Customer-Initiated Scheduling Conversations in the New Agentforce Builder

Set up flows to route conversations to and from your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39975e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39975e84 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39975e84 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note This task isn’t completed in the Salesforce Go setup and must be done manually.

## Set Up the Escalations Flow and Connect it to Your Agent

This flow routes conversations from the agent to an escalation queue, rep, or other destination you specify.

1. Set up the flow.
    1. In Setup, find and select **Flows**.
    2. Open the **Route Conversations to Agentforce Service Agents** flow.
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

## Set Up the Inbound Routing Flow and Connect it to Your Messaging Channel (Optional)

In the initial setup, you connected the agent directly to your messaging channel. If you want to add additional logic to the routing of incoming conversations, you can set up a flow and then connect that flow to your messaging channel.

1. Set up the flow.
    1. In Setup, find and select **Flows**.
    2. Open the **Route Conversations to Agentforce Service Agents** flow.
    3. Click **Save As New Flow**.
    4. Enter a label. The API name is populated for you.
    5. Open the Route to Service Agent element.
    6. For Route To, select **Agentforce Service Agent**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note If you can’t see this field, remove the selected Service Channel and add it again.
    7. For Agentforce Service Agent, find and select the agent that you created.
    8. Find and select your Fallback Queue.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note The fallback queue helps you move around between the agent and the service reps when escalation is required. If you don’t already have a queue, see [Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US).
    9. Add additional elements as required.
    10. Save and activate the flow.
2. Connect the flow to your messaging channel.
    1. In Setup, find and select **Messaging Settings**.
    2. Open the required messaging channel.
    3. In Omni-Channel Routing, click **Edit**.
    4. For Routing Type, select **Omni-Flow**.
    5. For Flow Definition, select the inbound flow that you created.
    6. For Fallback Queue, select the same queue that you selected when you created your Omni-Channel flow.
    7. Save your changes.

Now that you’ve finished setting up Customer-Initiated Scheduling, you can move on to setting up [Customer Outreach](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_outreach_setup_studio.htm&release=264.0.0&type=5 "Create agents, messaging components, and flows. Then, route your conversations to the appropriate agent.").