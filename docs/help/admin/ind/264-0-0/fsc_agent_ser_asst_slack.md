---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b3e73ae2a55f934dddd77a8efabdfb0f90326a29b21e5d7392e82b8d9da2c45
title: Connect Banking Service Employee Assistance to Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c912e4598e0e261ee339b878e123cb6bb400f64d0374200d2ea1f7870279f57
description: Expand your service capabilities by connecting Banking Service Employee Assistance to Slack. Banking employees can resolve customer issues in Slack with customer context, relevant knowledge, and actions.
products:
  - Financial Services
release: "264"
---
# Connect Banking Service Employee Assistance to Slack

Expand your service capabilities by connecting Banking Service Employee Assistance to Slack. Banking employees can resolve customer issues in Slack with customer context, relevant knowledge, and actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38588e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38588e71 ">To set up Banking Service Employee Assistance subagents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38588e71 ">
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38588e71 ">To use Agentforce Employee Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38588e71 ">
              <p>Manage AI Agents </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Employee Agents</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38588e71 ">To turn on Banking Service Employee Assistance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38588e71 ">
              <p style="margin-bottom:0;">Access Banking Service Assistance</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites

- [Prepare your org for Banking Service Employee Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_permission.htm&language=en_US).

1. Set Up Your Org.
    1. [Setup and Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
    2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).
2. [Connect Your Salesforce Org to Slack so that Slack can access your org’s data](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
3. Map Salesforce and Slack User Accounts.
    1. Map users Salesforce and Slack accounts so they can access Agentforce in Slack. See[Map accounts](https://slack.com/intl/en-in/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack#pro-and-business+-subscriptions-1:~:text=Step%203%3A%20Map%20accounts).
    2. In Salesforce org, go to**Setup**.
    3. In the Quick Find box, enterUsersand then select **Users**.
    4. Create the same users in the org.
    5. Make sure each user's Federation ID matches their Slack email address.
    6. Log in to Slack as the user.
    7. Go to **Manage Salesforce organisation** and click on the **Users tab**. The user's status shows Authenticated.
4. Add the Slack Connection to Your Agent.
    1. Create an Agent. See [Create and configure Banking Service Employee Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_create.htm&language=en_US).
    2. In the sidebar, next to **Connections**, click **+**, and then select **Add Connection**.
    3. Select **Slack**, and then click **Add to Agent**.
    4. Click **Commit Version**.
    5. Review the agent, and then click **Activate**.
5. Give Users Access to the Agent.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Select the profile assigned to your Slack users.
    3. Click **Enabled Agent Access**, and then click **Edit**.
    4. Add **Banking Service Employee Assistance**, and then click **Save**.
6. Install the Agent in Slack.
    1. After you add the Slack connection to your agent, install the agent in Slack. How you install it depends on your Slack subscription. See [Install an Agent](https://slack.com/intl/en-in/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack#:~:text=Step%202%3A%20Install%20an%20agent).
7. Give the Agent Slackbot Access.
    
    1. In Slack, click **Manage Organization**.
    2. In the sidebar, click **Salesforce**, and then click **Agentforce**.
    3. On the Active Agents tab, select your agent, click the three dots icon, and then select **Add Slackbot Access**. The Slackbot access column shows Enabled.
    
    The Create Case action sets Case Origin to Phone. To show Slack as the origin on these cases, see [Customize the Case Origin for Banking Service Employee Assistance in Slack.](https://help.salesforce.com/s/articleView?id=ind.fsc_service_asst_case_origin.htm&language=en_US)