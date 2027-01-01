---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eddff28b7e754d58d39e0d403f2b416d0bf7f8f7d87dd66ddad5c7dfc7865986
title: Manage Action Plans and Tasks in the Territory Plan Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_manage_action_plans_tasks_territory_plan_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_manage_action_plans_tasks_territory_plan_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8647d5f122fdc41c9b3454c5eb534c453961faf63db0ac3e788c689f75927294
description: Configure action plans, assessment tasks, and sprints in the territory plan hierarchy. Drill down to individual tasks with search and filter actions. Edit the records and update statuses to mark the tasks and action plans as complete. To mark an action plan or assessment task as complete, update the status of the record.
products:
  - Life Sciences
release: "264"
---
# Manage Action Plans and Tasks in the Territory Plan Hierarchy

Configure action plans, assessment tasks, and sprints in the territory plan hierarchy. Drill down to individual tasks with search and filter actions. Edit the records and update statuses to mark the tasks and action plans as complete. To mark an action plan or assessment task as complete, update the status of the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d227882e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227882e68 ">To edit records in the territory plan hierarchy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227882e68 ">Life Sciences Key Account Management</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create Goals, Tasks, and Measures for Plan Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_design_time_goal_plan_task_objects.htm&release=264.0.0&type=5 "Help key account managers meet business targets for the accounts and territories by creating design-time records for template goals, plans, and tasks. Define goals at global, affiliate, and territory levels. Devise measures for achieving the goals, and break down each measure into actionable, executable tasks by using action plan template items.")

## Create and Update Action Plans in a Territory Plan

Territory business plans give you the flexibility to add action plans on the go, without having to switch screens. You can also update the status of the action plans and remove the ones that aren’t needed.

1. From the App Launcher, find and select Territory Business Plans and select a record.
2. Go to the Goal Assignment tab.
3. To create an action plan, do the following.
    1. To add an action plan, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png)next to the goal assignment, and click **New Action Plan**.
    2. Make sure the goal assignment selected in the Target Record field is the goal assignment you're creating the action plan for.
    3. Add a name for your action plan and enter a start date.
    4. Select an action plan template with which you associate the action plan.
    5. Save your changes.

## Create and Update Assessment Tasks in a Territory Plan

Update the statuses of the assessment tasks directly from the territory business plan hierarchy. The trigger handlers working behind the scenes dynamically update the progress bars of all the related action plans and goal assignments, so that you can check the status of the entire territory plan at a glance. You can also create ad hoc assessment tasks when needed, and remove the assessment tasks you don’t need.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To configure ad hoc tasks, make sure your admin enables the Let users add items to action plans checkbox in the Action Plan Template record.

1. From the App Launcher, find and select **Territory Business Plans**, and then select a record.
2. Select the Goal Assignment tab.
3. To add assessment tasks on the go, do the following.
    1. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) next to the action plan the assessment task is a part of.
    2. Click **New Assessment Task**, and add the following details.
    3. Add a name for your assessment task and select a status.
    4. Make sure the action plan selected in the Reference Record field is the action plan you’re adding a new assessment task to.
    5. Save your changes.
4. To assign the task, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png), and in AssignedTo ID, select a user or group.
    
    On the mobile app, edit the task and set its status to Completed instead of using Mark as Completed. Without a validation rule, Mark as Completed completes the task even if required fields are empty.

## Assign a Sprint to an Action Plan in a Territory Plan

Stay informed about the accomplishment of your target goals in a territory plan. Track the progress of action plans assigned to each goal with the help of sprints.

1. From the App Launcher, find the Territory Business Plan record whose action plans you want to track.
2. On the Goal Assignments tab, next to the action plan you want to track, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png), and then click **Assign or Unassign Sprints**.
3. Select a sprint to assign to the action plan.
4. Save your changes.