---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50f75fb18fd0f7126781322a34d286a033e389b43efada1a465cfb183f85eceb
title: Set Up the Paige - Employee Service Agent Slack App for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_slack_cnfgr_employee_slackapp.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_cnfgr_employee_slackapp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b560d05d6e6a927dd10f43bcbadad38abbec46e43dccfde4b8de0f8c10a72833
description: The Paige - Employee Service Agent Slack app, formerly, Employee Service, connects employees with IT services directly from their Slack workspace. Employees can create incidents with slash commands and receive notifications about ticket creation and updates. With Agentforce configured, employees can troubleshoot issues with knowledge articles, get ticket status updates, and complete service tasks in a conversation.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up the Paige - Employee Service Agent Slack App for IT Services

The Paige - Employee Service Agent Slack app, formerly, Employee Service, connects employees with IT services directly from their Slack workspace. Employees can create incidents with slash commands and receive notifications about ticket creation and updates. With Agentforce configured, employees can troubleshoot issues with knowledge articles, get ticket status updates, and complete service tasks in a conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service and the Slack Notifications for Employees Add-On.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78132e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78132e74 ">To use Slack for IT Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78132e74 ">Connect Salesforce with Slack</td>

          </tr>
        </tbody>
      </table>

Before you start, make sure that you have an [Employee Services portal](https://help.salesforce.com/s/articleView?id=service.it_srvcs_portal_creation.htm&release=264.0.0&type=5 "Build and customize the Experience Cloud site that hosts the Employee Services portal. Choose from the Agentforce Employee Center template or the Agentic Center template for IT Services. These templates provide preconfigured pages and components for IT Services to help you set up your site.") configured in your Salesforce org and are connected to Salesforce in Slack. See [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).

For IT support in Slack, Salesforce recommends using Paige - Employee Service Agent, configured as a Unified Messaging channel. Employees can get help from Agentforce and continue chatting with a support rep in the same direct-message thread. Chatting directly with an Agentforce agent deployed in Slack doesn’t support human handoff.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note This app uses Agentforce to generate AI responses. AI-generated responses can be inaccurate.

## Admin Setup

1. From Setup in your Salesforce org, open **Salesforce Go**.
2. Search for and select **Slack for Employee Service**.
3. Turn on Slack for Employee Service.
4. In the **Set Up the Basics** section, click **Set Up Self Service**.
5. Select your Employee Services portal and click **Install**.
    
    This will open the authorization request in a new tab.
6. To allow Paige to access Slack, select **A workspace**, select the correct Slack workspace and click **Allow**.
7. Allow Slack to access your account.
    
    The Paige app is installed in the Slack workspace.
8. Return to the Slack for Employee Service page in Salesforce Go.
9. In the **Set Up the Basics** section, for **Preferred Digital Experience Site Name**, select the site that Slack uses to authenticate employees and unfurl (preview) Salesforce records.
    
    Make sure that employees have access to the selected site. Slack uses the selected site to authenticate employees and correctly preview Salesforce records shared in Slack.

To connect Paige - Employee Service Agent to Agentforce and human support, follow the Salesforce-managed app option in [Configure a Slack Unified Messaging Channel](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_channel_setup.htm&release=264.0.0&type=5 "Connect your Slack app through Unified Messaging so your employees can get help from Agentforce and support reps in the same conversation. Use either the Salesforce-managed app or your own Slack app as the messaging channel. Configure conversation routing and human handoff for your support team.").

## Employee Setup

1. Login to your Slack workspace and reset your Employee Services portal password from the link received in email if User is not already created.
2. Login to your Employee Services portal using your credentials.
3. From the top-right dropdown, select the workspace where your admin has installed the Employee Service for Slack app if you are a part of multiple workspaces.
4. Allow Slack to access your account.
5. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note In Slack’s free plan, the app is not available in the top bar. You can access it from **Agents & tools** in the sidebar.
    
    In Slack, open the **Paige - Employee Service Agent** app and send a message describing your question or issue in natural language.
    
    Agentforce uses your message to troubleshoot issues, suggest knowledge articles, create tickets, or retrieve ticket status updates directly in the conversation.

![Example: Troubleshooting an IT Issue in Slack](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example: Troubleshooting an IT Issue in Slack

Maya is an employee at Cumulus Bank. Her VPN frequently disconnects, preventing her from accessing internal resources. Instead of logging into a separate support portal, she opens the Paige - Employee Service Agent app directly in Slack.

In the app, Maya sends a message: My VPN keeps disconnecting, and I can't access the shared network drive.

Agentforce analyzes her message and asks follow-up questions to narrow down the issue. Drawing from relevant Salesforce Knowledge articles, Agentforce suggests specific troubleshooting steps directly in the chat. Maya replies in the same conversation, allowing Agentforce to retain context as they work toward a fix.

When the initial troubleshooting doesn't resolve the issue, Maya asks to create a ticket.

Agentforce uses its configured ticket-creation action to create the incident in Salesforce and replies in Slack with the incident number. Maya can refer to this number to track progress or ask follow-up questions directly in the conversation, such as: What is the status of my ticket INC-0000002813? Agentforce checks the record in Salesforce and returns the latest ticket status updates in the chat.

To get more help, Maya enters I need to talk to a human. The configured outbound Omni-Channel flow routes the conversation to the IT support team.

John, an IT support rep, accepts the conversation in Salesforce and reviews the conversation history, including the troubleshooting steps Maya already tried. He continues troubleshooting with Maya in the same Slack direct-message thread, so she doesn’t have to repeat the details of her issue.