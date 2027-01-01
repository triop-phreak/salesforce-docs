---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc4b7df00a6e78ca73424e772bcedd872fef5b2ed6eefa933e177bcf76cdfa25
title: Set Up Agentforce Account Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_mgmt_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_mgmt_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea675a81f2cf75dfbddf259ae2cbb426ddf4fd1a10e8e4097089cc0762805353
description: Set up Agentforce Account Management so your sales team can research accounts, plan strategy, and keep account fields up to date.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Set Up Agentforce Account Management

Set up Agentforce Account Management so your sales team can research accounts, plan strategy, and keep account fields up to date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9423e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9423e73 ">To set up Agentforce Account Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9423e73 ">
              <p>View Setup</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9423e73 ">To configure a Sales agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9423e73 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p>Manage Agentforce Employee
                Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

## Turn On Agentforce Account Management

Turn on the features required to use Agentforce Account Management.

Before you begin, set up [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) and turn on [Agentforce](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_setup_enable.htm&type=5).

1. From the gear icon, select **Salesforce Go**.
2. On the Salesforce Go Home page, search for and select **Agentforce for Sales**.
3. Turn on Agentforce.
4. Turn on Account Management.
    
    When you turn on Account Management, you’re assigned the Sales Management User permission set group. The agent is also created and assigned the Sales Management Agent User permission set group.

## Add Features to Agentforce Account Management

Some Account Management capabilities require you to turn on more features or configure settings. To get the most out of Agentforce Account Management, complete these steps.

1. Review your Sales Account Research configuration.
    
    We turn on Sales Account Research for you, but you can turn it off at any time.
    
    See [Sales Account Research](https://help.salesforce.com/s/articleView?id=sales.account_research.htm&type=5&language=en_US).
2. Finish configuring account plans.
    
    Create a permission set that gives users access to more account plan fields, and configure your sharing settings. Then, customize account plan objectives, measures, and calculation definitions.
    
    See [Select Who Can Use Sales Account Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans_setup_assign_users.htm&type=5&language=en_US) and [Sales Account Plan Objectives, Measures, and Calculation Definitions](https://help.salesforce.com/s/articleView?id=sales.account_plans_objective_measures.htm&type=5&language=en_US).
3. Customize the Account Management flows.
    
    For example, to integrate other data sources, modify the Get Account Grounding Data flow.
    
    See [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US).
4. Set up Autopilot field updates.
    
    Select the account text fields that you want to keep up to date, and choose whether each field is updated automatically or gets suggestions that sales reps review and accept. Then write output instructions that describe what each update includes, along with its format and length.
    
    To give sales managers and users above them in the role hierarchy visibility into field updates and suggestions, turn on **Show Field Updates to Leaders**.
    
    See [Best Practices for Writing Field Update Instructions](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_field_update_instructions.htm&type=5&language=en_US).
5. Set up Momentum (Recommended), or alternatively, Einstein Conservation Insights and Einstein Activity Capture.
    
    Momentum records your video calls, analyzes data, and captures key insights that inform your suggestions. Momentum ensures the relevance and quality of your Autopilot field update suggestions. See [Set Up and Manage Momentum for Your Team](https://help.salesforce.com/s/articleView?id=sales.mci_setup_parent.htm&language=en_US).
    
    Einstein Conversation Insights adds voice and video calls as data sources for suggestions, and is required for post-meeting suggestions. Einstein Activity Capture adds captured emails as a data source for suggestions. Access to this data improves their relevance and quality. See [Set Up Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.call_coaching_setup.htm&language=en_US) and [Set Up Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&language=en_US).
6. Configure the Slack connection.
    
    If your Salesforce org is connected to Slack, we create the agent connection for you. Or, you can add a connection to Slack in Agentforce Studio. Then, finish configuring the agent in Slack.
    
    See [Set up and manage Agentforce in Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack).
7. Review your agent’s settings in Agentforce Studio.

## Grant Users Access to Agentforce Account Management

Give your sales reps the permissions that they need to use Agentforce Account Management and the Sales agent.

1. In Salesforce Go, on the Agentforce for Sales page, locate the Account Management section.
2. Go to the Manage User Access step, and click **Manage**.
3. Assign the Sales Management User permission set group to the users who need access to Agentforce Account Management.

#### See Also

- [Agentforce Account Management Permissions](https://help.salesforce.com/s/articleView?id=sales.account_mgmt_perms.htm&release=264.0.0&type=5 "You use permission set groups to assign permissions to an AI agent or to an individual user. The Salesforce access controls that you put in place, such as licenses, permissions, and sharing settings, determine what each type of user can access.")
- [Discover and Set Up Features with Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&language=en_US)
- [Set Up Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_setup.htm&language=en_US)
- [Create a Custom Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
- [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US)
- [Best Practices for Writing Field Update Instructions](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_field_update_instructions.htm&release=264.0.0&type=5 "Pipeline Management and Account Management can keep opportunity or account text fields updated based on data sources, such as notes, voice and video call transcripts, and emails. You can choose to apply the updates autonomously or require a sales rep to approve the suggestions. You control what each update includes, along with its tone and length, by writing output instructions. These suggestions help you write more precise instructions.")