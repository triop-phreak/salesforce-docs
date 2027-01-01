---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fceb93f75175be2bc4846a51033b5f11603ad880d4b6fc43fb195f27dbc79d4
title: Set Up Agentforce Pipeline Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_mgmt_setup_new.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_setup_new.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dddefbed266aab62e3dac50ac4222a9e658899d48afb0c74ea46c9cf1b475a2b
description: Set up Agentforce Pipeline Management to save your sales team time and effort. Pipeline Management provides your sales reps timely, data-informed suggestions to keep moving deals forward.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Set Up Agentforce Pipeline Management

Set up Agentforce Pipeline Management to save your sales team time and effort. Pipeline Management provides your sales reps timely, data-informed suggestions to keep moving deals forward.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_important.png)

Important If you turned on Pipeline Management before September 2026, see [Set Up Agentforce Pipeline Management (for versions prior to Winter '27)](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_setup_parent.htm&release=264.0.0&type=5 "Save your sales team time and effort by setting up Agentforce Pipeline Management.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12782e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12782e84 ">To set up Agentforce Pipeline Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12782e84 ">
              <p>View Setup</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12782e84 ">To configure a Sales agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12782e84 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p>Manage Agentforce Employee
                Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12782e84 ">To manage permission set assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12782e84 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

## Turn On Agentforce Pipeline Management

After you turn on Pipeline Management, you can get update suggestions for the Next Step and Stage fields based on your configured data sources.

1. From the gear icon, select **Salesforce Go**.
2. On the Salesforce Go Home page, search for and select **Agentforce for Sales**.
3. Turn on Agentforce.
4. Turn on Pipeline Management.
    
    When you turn on Pipeline Management, you're assigned the Sales Management User permission set group. The Sales agent is also created and assigned the Sales Management Agent User permission set group.

To get updates and recommendations for other opportunity fields, complete the steps to add features to Agentforce Pipeline Management.

## Add Features to Agentforce Pipeline Management

Add features, customizations, and capabilities to enhance your Pipeline Management experience.

1. Customize the provided Pipeline Management flows.
    
    For example, to integrate other data sources, modify the Get Opportunity Grounding Data for Pipeline flow.
    
    See [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US).
2. Set up Autopilot automated field updates.
    
    Select the opportunity text fields that you want to keep up to date, and choose whether each field is updated automatically or gets suggestions that sales reps review and accept. Then write output instructions that describe what each update includes, along with its format and length.
    
    To give sales managers and users above them in the role hierarchy visibility into field updates and suggestions, turn on **Show Field Updates to Leaders**.
    
    See [Best Practices for Writing Field Update Instructions](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_field_update_instructions.htm&language=en_US) and [Set Up Autopilot for Agentforce Sales Management](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_autopilot_setup.htm&release=264.0.0&type=5 "Turn on Autopilot to keep your opportunity and account data current.").
3. Set up Momentum (Recommended), or alternatively, Einstein Conservation Insights and Einstein Activity Capture.
    
    Momentum records your video calls, analyzes data, and captures key insights that inform your suggestions. Momentum ensures the relevance and quality of your Autopilot field update suggestions. See [Set Up and Manage Momentum for Your Team](https://help.salesforce.com/s/articleView?id=sales.mci_setup_parent.htm&language=en_US).
    
    Einstein Conversation Insights adds voice and video calls as data sources for suggestions, and is required for post-meeting suggestions. Einstein Activity Capture adds captured emails as a data source for suggestions. Access to this data improves their relevance and quality. See [Set Up Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.call_coaching_setup.htm&language=en_US) and [Set Up Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&language=en_US).
4. Set up Inbox.
    
    With Inbox, the agent can draft follow-up emails and meeting requests for sales reps to review and send.
    
    See [Set Up Inbox](https://help.salesforce.com/s/articleView?id=sales.inbox_setup.htm&language=en_US).
5. Configure the Slack connection.
    
    To see Pipeline Management suggestions in Slack, complete the agent's setup in Slack.
    
    See [Set up and manage Agentforce in Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack).

## Grant Users Access to Agentforce Pipeline Management

Give your sales reps the permissions they need to use Agentforce Pipeline Management and the Sales agent.

1. In Salesforce Go, on the Agentforce for Sales page, locate the Pipeline Management section.
2. Go to the Manage User Access step, and then click **Manage**.
3. Assign the Sales Management User permission set group to the users who need access to Agentforce Pipeline Management.
4. Review your agent's settings in Agentforce Studio.

Here are a few suggestions for what to do next.

- To improve the agent's responsiveness, [configure a data library](https://help.salesforce.com/s/articleView?id=ai.data_library_create.htm&type=5&language=en_US).
- To track Pipeline Management metrics, [define a custom report type](https://help.salesforce.com/s/articleView?id=xcloud.reports_enhanced_defining_report_types.htm&language=en_US) based on the AiGenActionItemInfo object.

#### See Also

- [Create a Custom Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
- [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US)
- [Review and Test Your Agent's Configuration](https://help.salesforce.com/s/articleView?id=ai.agent_parent_test.htm&language=en_US)
- [Best Practices for Writing Field Update Instructions](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_field_update_instructions.htm&release=264.0.0&type=5 "Pipeline Management and Account Management can keep opportunity or account text fields updated based on data sources, such as notes, voice and video call transcripts, and emails. You can choose to apply the updates autonomously or require a sales rep to approve the suggestions. You control what each update includes, along with its tone and length, by writing output instructions. These suggestions help you write more precise instructions.")