---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53c27b6c43ad6dce42cff3f534f37529fd0a574190124e4bcbbff1126410e4c8
title: Create Action Plan Templates for Therapy Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_create_action_plan_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_create_action_plan_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56bb7b19689aa776ccfa4108588cdcc2e7862f6aae5f66f76748efb6238bb3c9
description: Action plan templates are a reusable set of action items or activities used in therapy orchestration to create therapy tasks.
products:
  - Life Sciences
release: "264"
---
# Create Action Plan Templates for Therapy Orchestration

Action plan templates are a reusable set of action items or activities used in therapy orchestration to create therapy tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228397e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228397e66 ">To create action plan templates: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228397e66 ">
              <p>Industries Visit permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Advanced Therapy
                Orchestration permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click **New**.
3. Enter a name for your action plan template. For example, Biosample Collection Action Plan.
4. In Action Plan Type, select **Assessment Execution**.
5. In Target Object, select **Care Program Enrollee Work Order Step**.
    
    ![A new action plan template called Biosample Collection Action Plan, with action plan type as Assessment Execution, and Target Object as Care Program Enrollee Work Order Step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/atm_orchestration_action_plan_templates.png)
6. Save your changes.

#### See Also

- [_Salesforce Help_: Work with Action Plan Template](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_considerations_for_using.htm&type=5&language=en_US)