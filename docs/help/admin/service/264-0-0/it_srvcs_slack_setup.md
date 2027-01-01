---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 544d59cfcbd5fd4591820a7a9d925d0743f3a076b4973a135b34284070b9db34
title: Set Up Slack for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_slack_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23820bb79d2d591a284cd737e9de15fbfa890fbd193c7bd39d3a807b26b57de1
description: Before you start using the Slack apps for IT Service, complete the basic setup required to connect your Salesforce org to your Slack workspace.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Slack for IT Services

Before you start using the Slack apps for IT Service, complete the basic setup required to connect your Salesforce org to your Slack workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9889e70">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9889e70 ">To use Slack for IT Service</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9889e70 ">Connect Salesforce with Slack</td>

          </tr>
        </tbody>
      </table>

1. Connect your Salesforce org and Slack. See [Connect Salesforce and Slack](https://help.salesforce.com/s/articleView?id=slack.slack_connections.htm&type=5&language=en_US). After successfully connecting your Slack workspace to Salesforce, follow the below steps to map your Employee users.
    1. Go to your Slack Admin and click your workspace name in the sidebar.
    2. From Tools & Settings, click **Manage Salesforce organisations**.
    3. Select the Salesforce org and go to the **User** tab.
    4. Click **Add Individually** and select the Employee users to be mapped.
    5. Click **Grant Access**.
2. Create a workspace and invite users to Slack. See [Get Started with Slack in Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_setup.htm&type=5&language=en_US).
3. Set up and configure Salesforce channels. See [Set Up Salesforce Channels in your Org](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&type=5&language=en_US).
4. Enable Salesforce for Slack integrations. See [Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps.htm&type=5&language=en_US).
5. Enable Service for Slack app. See [Enable Service for Slack](https://help.salesforce.com/s/articleView?id=slack.enable_lex_swarming.htm&type=5&language=en_US).
    
    Make sure you select Slack as your collaboration tool on the Swarming setup page.
6. Set up the Swarm Conversations component for IT records. See [Set Up the Swarm Conversations Component](https://help.salesforce.com/s/articleView?id=slack.service_swarm_slack_set_up_slack_conversations.htm&type=5&language=en_US).
7. Enable Agentforce and create agents in Slack. See [Set Up and Manage Agentforce in Slack](https://slack.com/intl/en-in/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack).
8. Create notifications for Slack app users. See [Notifications for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notifications.htm&release=264.0.0&type=5 "Keep IT teams and employees informed with timely notifications across their preferred communication channels. Admins define message content, timing, recipients, and delivery channels for standard and custom objects, including their related records.")

- **[Set Up the Paige - Employee Service Agent Slack App for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_cnfgr_employee_slackapp.htm&release=264.0.0&type=5)**  
    The Paige - Employee Service Agent Slack app, formerly, Employee Service, connects employees with IT services directly from their Slack workspace. Employees can create incidents with slash commands and receive notifications about ticket creation and updates. With Agentforce configured, employees can troubleshoot issues with knowledge articles, get ticket status updates, and complete service tasks in a conversation.
- **[Set Up a Custom Slack App for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_custom_app_prepare.htm&release=264.0.0&type=5)**  
    Use your own Slack app to provide IT support with your company's app branding and customizations. Set up and configure the app in Slack and obtain the credentials to connect it to a Salesforce messaging channel.
- **[Configure a Slack Unified Messaging Channel](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_channel_setup.htm&release=264.0.0&type=5)**  
    Connect your Slack app through Unified Messaging so your employees can get help from Agentforce and support reps in the same conversation. Use either the Salesforce-managed app or your own Slack app as the messaging channel. Configure conversation routing and human handoff for your support team.
- **[Configure Service for Slack App for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_cnfgr_service_cloud_app.htm&release=264.0.0&type=5)**  
    Help your IT service team solve issues seamlessly, without leaving their conversations in Slack using the Service for Slack app. Agents can access and update records, collaborate in a swarm channel, manage tickets, and more, directly from their primary workspace.