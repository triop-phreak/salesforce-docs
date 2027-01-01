---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51b40ce2d7bef40d0aa7b6984aba84908956719b2043be50af3dbc6c9b498e2c
title: Enable Generative AI Assessment Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_enable_assessment_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_enable_assessment_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3710cc6a12b46ac147bd59ed55f215bd59c54265dffa11fc85c7789713e6ebab
description: Turn on the required org preference and select the prompt template used to generate assessment summaries. These settings enable the feature for users who have the required access. The selected prompt template determines the instructions and context used to generate an assessment summary.
products:
  - Health
release: "264"
---
# Enable Generative AI Assessment Summaries

Turn on the required org preference and select the prompt template used to generate assessment summaries. These settings enable the feature for users who have the required access. The selected prompt template determines the instructions and context used to generate an assessment summary.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94236e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94236e66 ">To enable assessment summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94236e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Before you configure assessment summaries:

- [Complete the common configuration steps for Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management.htm&type=5&language=en_US).
- As an admin, make sure that you have these permission sets:
    - Action plans
    - Assessment Envelope
    - Care Plans Access
    - Context Service Admin
    - Context Service Runtime
    - Health Cloud Foundation
    - Prompt Template Manager
    - Prompt Template User
    - Suggested assessment responses
    - Unmetered User Based AI permission set
    - Omnistudio Admin
    - Omnistudio User (If you see two OmniStudio User permission sets, assign both to users)
    - Rules Engine Designer
    - Rules Engine Runtime
- [Configure Unmetered User Based AI Permissions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US&type=5) and assign the permission set to administrators and users.
- [Configure Field-Level Security for Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_configure_field_level_security.htm&language=en_US&type=5). Make sure that the field-level security is set up for the Assessment Summary field on the Assessment object for users.

1. From Setup, in the Quick Find box, enter Health Cloud, and then select Health Cloud.
2. Turn on **Einstein for Health Cloud**.
3. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
4. [Turn on Context Services](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US&type=5).
5. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
6. If it isn't already enabled, turn on **Discovery Framework**.
7. Turn on **Generative AI Assessment Summary**.
8. In Assessment Summary Prompt Template, click **Edit** and select **Generate Assessment Summary** prompt template to use for assessment summaries.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note To customize the Generate Assessment Summary prompt template for your unique business needs, clone the template, make the required changes, activate it, and then select the cloned template from this field. For more information, see [Update Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_review_revise.htm&type=5&language=en_US). For example, you can add extra sections, update instructions, rename the default sections, and so on.
9. Save your changes.