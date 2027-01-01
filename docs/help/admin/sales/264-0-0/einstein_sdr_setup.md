---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1354e7a07dd39d58278113b853288907e730adf9f4b3c70317ef4f03276f5e50
title: Set Up Agentforce Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/einstein_sdr_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.einstein_sdr_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c4c5db366ea9cba8c203e8aa7ed679976266e5930a1111dee210ecdc8436c49
description: Learn about the configuration steps that turn on your Engagement agent.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Set Up Agentforce Engagement

Learn about the configuration steps that turn on your Engagement agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and Einstein for Sales.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5762e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5762e63 ">To set up Agentforce Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5762e63 ">Configure Engagement Agent</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note The Agentforce Lead Nurturing name has changed to Agentforce Engagement. The new name better describes the work that the agent does to nurture existing prospects and differentiates it from the Agentforce Lead Generation agent template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note Agents created in Salesforce Go with the Engagement template are built with Agent Script. To change these agents, use the guided setup experience in Salesforce Go. For deeper customizations, such as adding specific business rules and logic, use the Agentforce Builder found in the Agentforce Studio app. For new agents, start with this template.

Agents created in Salesforce Go with the earlier Engagement (Legacy) template are built with modular subagents, actions, and prompt templates. For deeper customizations, edit these agents in the earlier version of Agentforce Builder found in Setup.

For a video overview of Agentforce Engagement, see [Scale Your Sales Funnel with Agentforce Engagement](https://salesforce.vidyard.com/watch/K5TArfU5FpkWYUvpBL82cv).

The Agentforce Engagement setup process guides you through these main steps.

1. Turn on Engagement, along with the supporting features the agent uses to do its outreach work.
2. Select your pricing model. For Engagement agents, you can select between billing per lead worked or per action taken (Flex Credits). The more cost-effective option depends on how you set up and use your agents.
3. Manage Access for Managers and Users. Assign permissions so managers and sales reps can work with the agent. These permissions allow managers to configure the Engagement agent and sales reps to assign prospects to the agent.
4. Configure Einstein Activity Capture. These settings allow you to sync your company’s email and calendar events to Salesforce. Syncing makes your agent’s emails and meetings booked appear in the Activity Timeline, Control Center, and reports.
5. Create a user record for your agent. This user record and its permissions allow your agent operate as a user in your organization. The agent user has a special Einstein Agent license that allows it to work autonomously. Agentforce assigns user permissions, sets up Einstein Activity Capture (EAC), and connects an email account so the agent can do its work. Agentforce Engagement requires user-level authentication for EAC rather than org-level authentication.
6. Assign Users for Meeting Scheduling. Assign Inbox permission and verify an active email connection for at least one user who plans to work with the agent. These settings ensure that the agent has the necessary resources to book prospect meetings.
7. Configure data for your agent. Upload files to give the agent specific information about your business, products, and services. The agent uses the files to generate high-quality introductory email and answers to prospect questions.
8. Configure and activate your agent. Set options for how your Engagement agent behaves when it's active.
9. To let sales users see the agent's emails in the Activity Timeline, ensure that each user has connected their email address to Einstein Activity Capture in their user profile.

- **[Turn On Agentforce Engagement](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_enable_sdr.htm&release=264.0.0&type=5)**  
    Agentforce Engagement performs sales outreach tasks automatically in your organization. The first part of setting it up is to turn it on and enabling several supporting features it uses to do its work. Agentforce turns on the additional features automatically.
- **[Select Your Pricing Model for Engagement](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_pay_per_lead_worked.htm&release=264.0.0&type=5)**  
    When you select the Leads Worked pricing model, you consume a flat number of Flex Credits for each lead your agents act on within 30 days. When you select Flex Credits, you consume credits for every individual agent action, in addition to data usage. Paying per lead worked is more cost-effective for most customers, but the total cost depends on how your agents are configured and used.
- **[Assign User Permissions for Agentforce Engagement](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_sales_user_perms.htm&release=264.0.0&type=5)**  
    To configure and use Agentforce Engagement, sales users and administrators need specific permissions. Agentforce Setup lets you assign them quickly.
- **[Configure Einstein Activity Capture for Your Engagement Agent](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_eac.htm&release=264.0.0&type=5)**  
    Einstein Activity Capture (EAC) syncs your Microsoft or Google account with Salesforce, linking email and calendar activities to the relevant contacts, leads, and opportunities. Syncing allows your agent’s emails and meetings booked to appear on the Activity Timeline, the Engagement Monitoring page, and on reports.
- **[Manage Your Agent’s User Record and Email](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_create_agent_user_parent.htm&release=264.0.0&type=5)**  
    An Agentforce Engagement agent operates like a regular user in your organization, but with special permissions. Engagement setup makes it easy to choose or create a user record. Agentforce then assigns it permissions, and sets up Einstein Activity Capture and email for it.
- **[Configure Data for Your Engagement Agent](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_data_cloud.htm&release=264.0.0&type=5)**  
    To manage the data your agent uses to answer questions and complete tasks, select or create a data library in Agentforce Data Library Setup.
- **[Build Your Engagement Agent](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_agent_builder.htm&release=264.0.0&type=5)**  
    Configure the details of your Engagement agent based on when and how often you want the agent to perform outreach. Select the agent’s language and tone, and when to assign prospects to the agent automatically. Then to start working prospects, activate your agent.
- **[Connect User Email Accounts to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_connect_user_email_to_eac.htm&release=264.0.0&type=5)**  
    Users can see the agent’s emails on the Activity Timeline of lead, contact, and person account records. To let sales users view, edit, reschedule, or cancel Engagement agent emails on the Activity Timeline of prospect records, be sure each user has connected their email account in their user profile. Connecting the user email account to EAC lets agent emails include meeting booking links for prospect owners. You make changes to agent emails in the Email Composer.
- **[Use a Flow to Queue Specific Agent Emails for Manual Review (Optional)](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_rbs_flow_example.htm&release=264.0.0&type=5)**  
    To queue agent emails for manual review according to a custom set of criteria, build a flow that the agent can use to know which emails to queue. For example, you could choose to review only emails to leads in a certain geography such as Seattle, Washington USA, or industry such as Financial Services for review.