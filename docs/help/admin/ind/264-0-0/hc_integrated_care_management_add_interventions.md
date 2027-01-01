---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc9f10fde2da06879a8f342af7d0c9632c23123b1b9f3a6334196e5b5bf88d9d
title: Add Interventions to an Existing Care Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_add_interventions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_interventions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dbd446250da119686bd49eeb1e1efa736353051aeec42f152aa54f01cebb14d
description: You can add interventions to an existing care plan by creating Task records. If you’re adding interventions for problems or goals that already have action plans, you can create action plan tasks. If you’re adding interventions for problems or goals that don’t have action plans or are created manually, you have to create standard tasks.
products:
  - Health
release: "264"
---
# Add Interventions to an Existing Care Plan

You can add interventions to an existing care plan by creating Task records. If you’re adding interventions for problems or goals that already have action plans, you can create action plan tasks. If you’re adding interventions for problems or goals that don’t have action plans or are created manually, you have to create standard tasks.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69458e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d69458e66 ">To add an intervention</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69458e66 ">Create permission on Task and Action Plan Item</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69458e66 ">Edit Permission on Action Plan</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69458e66 ">Read and View All Records permissions on User, Contact, Care Plan, Health
              Condition, and Goal Assignment</td>

          </tr>
        </tbody>
      </table>

When you create care plans, problems, goals, and interventions with the care plan creation work flow, action plans are created for them automatically. However, if you add a care plan, problem, or goal manually, they don’t have action plans.

- If you’re adding interventions to problems or goals that already have action plans, follow these steps:
    1. From the App Launcher, find and select **Action Plans**.
    2. Select the action plan that you’re adding the intervention to.
    3. In the Items tab, click **New** on the Tasks list.
    4. Enter a display name for the intervention in the **Subject** field.
    5. Set the intervention’s priority in the **Priority** field.
    6. In the **Days** field, enter the number of days the intervention needs.
        
        The due date for the intervention is calculated by adding this value to the current date when the task is created.
    7. If the intervention is mandatory, select **Required**.
    8. In the Task assignment section, select the user responsible for the intervention.
    9. If you want to send the assignee a reminder on the due date, select the checkbox in the Reminder section and select a time for the reminder.
    10. Save the intervention.
        
        The intervention is now created and automatically added to the action plan’s target record.
- If you’re adding interventions to problems or goals that don’t have action plans, follow these steps:
    1. Navigate to the patient account, case, or clinical service request record page and go to the care plan interface.
        
        If you can’t find the care plan interface, talk to your Salesforce admin for help.
    2. In the Actions menu of the appropriate care plan, condition, social determinant, or goal, click **Add Intervention**.
    3. Enter a name for the task in the **Subject** field.
    4. Set a due date, status, and priority.
    5. Select the person that the intervention is assigned to.
    6. Click **Add**.

Now that the necessary problems, goals, and interventions are ready, let’s add a care team for the care plan.