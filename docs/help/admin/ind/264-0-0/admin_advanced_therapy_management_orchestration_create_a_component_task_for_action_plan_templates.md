---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: beac5ec8c5b7fd9c79ec1006a7560b94082b0205b9ef6befb6aabe4de2b4924b
title: Create a Component Task for Action Plan Templates in Therapy Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_create_a_component_task_for_action_plan_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_create_a_component_task_for_action_plan_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ca0c9a105c3551619fd722cf737511f4e7fc61359086fde7d17bb985e1a9738
description: Create component tasks using Lightning Web components that help users navigate to different screens to complete tasks assigned to them.
products:
  - Life Sciences
release: "264"
---
# Create a Component Task for Action Plan Templates in Therapy Orchestration

Create component tasks using Lightning Web components that help users navigate to different screens to complete tasks assigned to them.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193359e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193359e66 ">To create action plan templates: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193359e66 ">
              <p>Industries Visit permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Advanced Therapy
                Orchestration permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure you create a Lightning Aura component in your org.

1. From the App Launcher, find and select **Action Plan Templates**.
2. Select the appropriate action plan template.
3. In Component Tasks, click **Add Component Task**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Only flow and component tasks are supported in an Action Plan Template when the target is Care Program Enrollee Work Order Step.
4. In the New Component Task window, add the following details.
    1. Enter a name for your component task.
    2. In Fully Qualified Name, add the name of the component with the prefix of the namespace. For example, if the name of your aura component is advanced\_therapy, the fully qualified name is c\_\_advanced\_therapy.
    3. In Responsible Role, select the participant role who is assigned this task.
    4. Add a display order.
    5. If the task is mandatory, select **Required**.
    6. Save your changes.

#### See Also

- [_Salesforce Help_: Work with Action Plan Template](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_considerations_for_using.htm&type=5&language=en_US)