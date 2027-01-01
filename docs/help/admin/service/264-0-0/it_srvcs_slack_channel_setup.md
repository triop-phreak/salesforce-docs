---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc98805e150b3d959ca75bd9a67b77982350fb5acdc4e1f4f3c696162b2f47e1
title: Configure a Slack Unified Messaging Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_slack_channel_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_channel_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1308ed967e164e4516ea6a0c476be8451221ff05e43dad5b85de7c5449171e92
description: Connect your Slack app through Unified Messaging so your employees can get help from Agentforce and support reps in the same conversation. Use either the Salesforce-managed app or your own Slack app as the messaging channel. Configure conversation routing and human handoff for your support team.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure a Slack Unified Messaging Channel

Connect your Slack app through Unified Messaging so your employees can get help from Agentforce and support reps in the same conversation. Use either the Salesforce-managed app or your own Slack app as the messaging channel. Configure conversation routing and human handoff for your support team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service and the Slack Notifications for Employees Add-On.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d42394e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42394e72 ">To set up Slack channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42394e72 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Complete the setup for one of these app options.
    - For the Salesforce-managed app, follow the setup steps in [Set Up the Paige - Employee Service Agent Slack App for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_cnfgr_employee_slackapp.htm&release=264.0.0&type=5 "The Paige - Employee Service Agent Slack app, formerly, Employee Service, connects employees with IT services directly from their Slack workspace. Employees can create incidents with slash commands and receive notifications about ticket creation and updates. With Agentforce configured, employees can troubleshoot issues with knowledge articles, get ticket status updates, and complete service tasks in a conversation.").
    - For your own app, follow the steps in [Set Up a Custom Slack App for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_custom_app_prepare.htm&release=264.0.0&type=5 "Use your own Slack app to provide IT support with your company's app branding and customizations. Set up and configure the app in Slack and obtain the credentials to connect it to a Salesforce messaging channel."). Have the app ID, bot token, and signing secret available.
- Configure the Agentforce agent that handles incoming Slack requests. For an IT Service Employee agent, follow the steps in [Create and Configure the IT Service Employee Agent](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup_emplye_agent.htm&type=5&language=en_US).
- Create the support queue that receives conversations transferred to a rep. Follow the steps in [Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US) and include **Messaging Session** as a supported object.
- Configure human handoff for the agent you’re using, so employees can continue chatting with a support rep in the same Slack direct-message thread when they need more help. Follow the steps in [Transfer Conversations from an Agent with an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&type=5&language=en_US) to configure the **Escalation** subagent and associate an outbound Omni-Channel flow with your agent. The flow routes escalated conversations to your support team.

When Agentforce transfers a Slack conversation to a support rep, the rep receives the conversation history so the employee doesn’t have to repeat their request.

1. From Setup, in the Quick Find box, enter Unified Messaging and open **Slack** .
2. Click **New Slack Channel**.
3. Enter a name for the channel, select the type of app to connect, and click **Next**. You can select from these options.
    - **Salesforce-managed app**: To use Paige - Employee Service Agent, the app published by Salesforce.
    - **Customer-managed app**: To use the custom Slack app that you set up.
4. Connect the selected app.
    - For a **Salesforce-managed app**, select the workspace where you installed Paige and click **Next**. Confirm the channel details and click **Done**.
    - For a **Customer-managed app**, enter the app ID, bot token, and signing secret. Click **Validate**, confirm the connection details, and click **Next**.
5. To choose who handles incoming Slack conversations, configure **Omni-Channel Routing**. The available routing types for IT Service are:
    
    - Omni-Queue
    - Omni-Flow
    - User
    - Agentforce Employee Agent
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note For IT Service, we recommend **Agentforce Employee Agent**.
6. In **Omni-Channel Routing**, click **Edit**, select a **Routing Type**, and complete the fields for that option.
    
    For example, to route conversations to your IT Employee Assistant agent, select **Agentforce Employee Agent** for **Routing Type**. In **Agentforce Employee Agent**, select **IT Employee Assistant**.
7. To receive conversations that can't be routed to the selected destination, select **Enable Fallback Queue** and choose a **Fallback Queue**. Click **Save**.
    
    To prepare a queue for messaging sessions, follow the steps in [Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US&type=5) and add Messaging Session as a supported object.
8. Click **Activate Channel** to activate the Slack messaging channel.

Test the channel with an employee whose Slack account is connected to Salesforce. Send the app a direct message, confirm that Agentforce responds, and request a transfer to a support rep. Confirm that the rep receives the conversation in Salesforce, can view the conversation history, and can reply in the same Slack direct-message thread.