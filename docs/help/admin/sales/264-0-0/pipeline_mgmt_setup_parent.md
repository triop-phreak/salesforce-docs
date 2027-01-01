---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39b632b17b8fcdf5491778a82d163b6e076fb76b091cd604fcfdbd8bf98350ca
title: Set Up Agentforce Pipeline Management (for versions prior to Winter '27)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_mgmt_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8737b685f299fa81e28426a186106ce91c05c7ea19fdb090978aa053422dff70
description: Save your sales team time and effort by setting up Agentforce Pipeline Management.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Set Up Agentforce Pipeline Management (for versions prior to Winter '27)

Save your sales team time and effort by setting up Agentforce Pipeline Management.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_important.png)

Important These steps apply only if you turned on Pipeline Management before September 2026. If you turn on Pipeline Management after September 2026, see [Set Up Agentforce Pipeline Management](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_setup_new.htm&release=264.0.0&type=5 "Set up Agentforce Pipeline Management to save your sales team time and effort. Pipeline Management provides your sales reps timely, data-informed suggestions to keep moving deals forward.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16950e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16950e84 ">To set up Agentforce Pipeline Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16950e84 ">
              <p>View Setup</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16950e84 ">To configure a Sales agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16950e84 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p>Manage Agentforce Employee
                Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16950e84 ">To manage permission set assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16950e84 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

## Turn On Agentforce Pipeline Management

Turn on the features required to use Agentforce Pipeline Management.

Before you begin, set up [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) and enable [Agentforce](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_setup_enable.htm&type=5).

1. From the gear icon, select **Salesforce Go**.
2. On the Salesforce Go Home page, search for and select **Agentforce for Sales**.
3. Turn on Agentforce.
4. Turn on Pipeline Management.
    
    When you turn on Pipeline Management, you're assigned the Sales Management User permission set group. The Sales agent is also created and assigned the Sales Management Agent User permission set group.

Now that Pipeline Management is on, you can get field update suggestions based on your configured data sources. To get richer agent recommendations, configure additional features.

## Add Features to Agentforce Pipeline Management

Certain agent capabilities, such as providing post-meeting suggestions and drafting follow-up emails and meeting requests, require you to turn on more features or configure settings. To get the most out of Agentforce Pipeline Management, complete these steps.

1. Customize the provided Pipeline Management flows.
    
    For example, to integrate custom data sources, modify the Get Opportunity Grounding Data flow.
    
    See [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US).
2. Customize the provided Pipeline Management prompt templates.
    
    For example, to get field update suggestions for more opportunity fields, modify the Recommend Next Step for Opportunity prompt template.
    
    See [Best Practices for Building Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_best_practices.htm&language=en_US).
3. Set up Einstein Conversation Insights.
    
    Einstein Conversation Insights enables the agent to use voice and video calls as data sources for suggestions. Access to this data improves the relevance and quality of the agent's responses. Einstein Conversation Insights is required for post-meeting suggestions.
    
    See [Set Up Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.call_coaching_setup.htm&language=en_US).
4. Set up Einstein Activity Capture.
    
    Einstein Activity Capture enables the agent to use captured emails as a data source for suggestions. Access to this data improves the relevance and quality of the agent's responses.
    
    See [Set Up Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&language=en_US).
5. Set up Inbox.
    
    Inbox enables the agent to draft follow-up emails and meeting requests for sales reps to review and send.
    
    See [Set Up Inbox](https://help.salesforce.com/s/articleView?id=sales.inbox_setup.htm&language=en_US).
6. Define opportunity stages.
    
    The agent uses your opportunity stage descriptions to suggest updates to the Stage field. If you use standard opportunity stages, review the descriptions to confirm that they align with your team's sales processes and definitions. If you use custom opportunity stages, add detailed descriptions to help the agent suggest the correct stage for an opportunity.
    
    See [Customize Opportunity Stages](https://trailhead.salesforce.com/content/learn/projects/customize-a-sales-path-for-your-team/customize-opportunity-stages).
7. To allow the agent to make updates to opportunity fields on a user's behalf, turn on Autopilot. See [Set Up Autopilot for Agentforce Sales Management](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_autopilot_setup.htm&release=264.0.0&type=5 "Turn on Autopilot to keep your opportunity and account data current.")
    
    To get only opportunity field update suggestions for the user to review, turn off this setting.
8. Configure the Slack connection.
    
    To see Pipeline Management suggestions in Slack, complete the agent's setup in Slack.
    
    See [Set up and manage Agentforce in Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack).
9. Set up Sales Methodology.
    
    Sales Methodology enables the agent to provide suggestions for updating methodology criteria and confidence levels based on recent activity. The agent analyzes notes, calls, and emails to recommend updates to sales methodology fields.
    
    See [Set Up Sales Methodology](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_set_up_methodology.htm&language=en_US).

## Grant Users Access to Agentforce Pipeline Management

Give your sales reps the permissions they need to use Agentforce Pipeline Management and the Sales agent.

1. In Salesforce Go, on the Agentforce for Sales page, locate the Pipeline Management section.
2. Go to the Manage User Access step, and then click **Manage**.
3. Assign the Sales Management User permission set group to the users who need access to Agentforce Pipeline Management.
4. To grant users access to the Sales agent, create a custom permission set.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets.**
    2. Click **New**, and then enter your permission set information.
    3. Select the type of users who will use the permission set.
    4. Add the required permissions and settings to the permission set, and then click **Save**.
    5. Assign the permission set to users.
5. Add your custom permission set to the list of permission sets with access to the Sales agent.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets.**
    2. Select the custom permission set that you created, and then go to its Agent Access settings.
    3. Add the agent to the list of enabled agents.

## What’s Next

Now that you’ve set up Pipeline Management, your sales reps can get timely, data-informed suggestions to keep moving deals forward. Here are a few suggestions for what to do next.

- To improve the agent's responsiveness, [configure a data library](https://help.salesforce.com/s/articleView?id=ai.data_library_create.htm&type=5&language=en_US).
- To track Pipeline Management metrics, [define a custom report type](https://help.salesforce.com/s/articleView?id=xcloud.reports_enhanced_defining_report_types.htm&language=en_US) based on the AiGenActionItemInfo object.

#### See Also

- [Agentforce Pipeline Management Permissions](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_perms.htm&language=en_US)
- [Create a Custom Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
- [Discover and Set Up Features with Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&language=en_US)
- [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US)
- [Review and Test Your Agent's Configuration](https://help.salesforce.com/s/articleView?id=ai.agent_parent_test.htm&language=en_US)
- [Set Up Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_setup.htm&language=en_US)
- [Set Up a Sales Methodology](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_set_up_methodology.htm&language=en_US)