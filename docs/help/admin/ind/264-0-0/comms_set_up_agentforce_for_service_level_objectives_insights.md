---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb505efd5f1f21dffa591cc4de9c16744fea01ded62b44808f57b5b112f9cf79
title: Set Up Agentforce for Service Level Objectives Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_agentforce_for_service_level_objectives_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_service_level_objectives_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38fca1fff0775a3e7a38cabc6c4a3d7db3d8e23ce38d20de2b706d9916ed3b6c
description: To give service reps and other users access to powerful AI features for analyzing service level objective data, admins must set up Einstein, Data 360, and Agentforce. Service reps work with the standard Agentforce subagents provided in Communications Cloud. You can also control user access to individual Agentforce Employee Agents (AEA) using permission sets.
products:
  - Communications
release: "264"
---
# Set Up Agentforce for Service Level Objectives Insights

To give service reps and other users access to powerful AI features for analyzing service level objective data, admins must set up Einstein, Data 360, and Agentforce. Service reps work with the standard Agentforce subagents provided in Communications Cloud. You can also control user access to individual Agentforce Employee Agents (AEA) using permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Communications add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114256e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114256e74 ">To set up Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114256e74 ">
              <p>Manage AI Agents AND the admin user permission for the agent type that you want to
                create</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Assign Permission Set to Users](https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_set_to_users_for_getting_slo_insights_with_agentforce.htm&release=264.0.0&type=5 "Give your users access to the Agentforce for Service Level Objective Insights for Asset features by assigning them ‌permission sets. With these permission sets, users can enable Agentforce and use ‌this feature.").
2. [Set Up Data 360 for Communications Cloud](https://help.salesforce.com/s/articleView?id=ind.comms_get_started_with_data_cloud_for_communications_cloud.htm&release=264.0.0&type=5 "Unify, transform, and analyze your communications data by setting up Data 360 for Communications Cloud. Data 360 for Communications Cloud helps communication service providers (CSPs) leverage their data to deliver personalized customer experiences, streamline operations, and drive business growth. By integrating these two platforms, businesses can achieve a more streamlined and efficient communication strategy. You can ingest data from different sources into Data 360 by using data model objects and enable real-time data streaming, efficient monitoring, and comprehensive reporting. This ensures high-quality communications data and operational efficiency.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Make sure to populate Asset Service Level Objective DMO and Network Usage Data DMO.
3. [Create and Set Up Calculated Insight Object to Trigger Service Level Objective Notification Flow](https://help.salesforce.com/s/articleView?id=ind.comms_create_and_set_up_calculated_insight_object_to_trigger_slo_notification_flow.htm&release=264.0.0&type=5 "To get real-time insights based on your business data, create a calculated insight object and use them to trigger service level objective notifications flow.").
4. [Customize Service Level Objective and Network Usage Data Fields](https://help.salesforce.com/s/articleView?id=ind.comms_customize_service_level_objective_and_network_usage_data_fields.htm&release=264.0.0&type=5 "To ensure that you prompt includes all the fields required for analysis, customize service level objective (SLO) data fields and network usage data fields.").
5. [Configure the Assets Tab](https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_assets_tab.htm&release=264.0.0&type=5 "To display relevant information on the Assets tab, add preconfigured Flexcards.").
6. [Enable Einstein for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_enable_einstein_for_communications_and_service_console.htm&language=en_US).
7. [Create an agent with Agentforce Employee Agent type](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US).
8. [Add the Service Level Objective Insights for Asset subagent to your Agent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_standard.htm&language=en_US).
9. Activate your agent.
10. Assign the Agentforce Employee Agent to the user.
    
    See [Give Users Agent Access Using Permission Sets](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US).