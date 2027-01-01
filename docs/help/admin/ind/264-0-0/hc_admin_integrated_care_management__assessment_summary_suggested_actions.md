---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6631d241fa0f25644f5c2d099ecbc03f8cdd0f35149f0e6dc9384fb11b376b08
title: Set up Suggested Actions for Assessment Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management__assessment_summary_suggested_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management__assessment_summary_suggested_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11bd8d4893ae16d66c85bc1087931bb30197257e8bd26c1c71d91f4817fb1583
description: Map your decision tables and MCG integration definitions within the Integrated Care Management settings page to trigger automated suggestions from assessment summaries. By default, all global actions and custom actions for creating and updating care plans are available as suggested actions. In addition, you can create custom global actions and object-specific quick actions to enable seamless updates directly from the summary.
products:
  - Health
release: "264"
---
# Set up Suggested Actions for Assessment Summaries

Map your decision tables and MCG integration definitions within the Integrated Care Management settings page to trigger automated suggestions from assessment summaries. By default, all global actions and custom actions for creating and updating care plans are available as suggested actions. In addition, you can create custom global actions and object-specific quick actions to enable seamless updates directly from the summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d230271e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230271e66 ">To set up suggested actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230271e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. Configure care plan suggested actions for internal assessments.
    1. [Set up a decision table](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_decision_table.htm&type=5&language=en_US) for internal assessments.
    2. From Setup, enter Integrated Care Management in the Quick Find box, and then select **Integrated Care Management Settings**.
    3. In the Decision Table for Suggested Care Plan Actions section, click **Edit**.
    4. Search and select the decision table you configured for suggested care plan actions.
2. Configure care plan suggested actions for MCG assessments.
    1. [Set up an integration definition for MCG assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_setup.htm&type=5&language=en_US).
    2. [Set up your org for MCG assessments and care guidelines](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_setup.htm&type=5&language=en_US).
    3. From Setup, in the Quick Find box, enter Integrated Care Management, and then select **Integrated Care Management Settings**.
    4. In MCG Integration Definition, for Integration Definition Name, click **Edit** and select the integration definition you configured for connecting with the MCG system for accessing assessment guidelines and care plan suggested actions.
3. [Configure global actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview_global.htm&type=5&language=en_US) to use as suggested actions, as required. For example, New Case, New Account. Make sure that you use the standard layout of the object.
4. [Create object-specific quick actions](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&type=5&language=en_US) for objects available in the MemberProfile context definition, as required. For example, New Health Condition Detail.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can enable or disable global actions, or add actions for objects that aren't supported in the default context definition by updating the prompt template. For more information, see [Update Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_review_revise.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note No additional configuration is necessary to set up the custom actions for creating and updating care plans.