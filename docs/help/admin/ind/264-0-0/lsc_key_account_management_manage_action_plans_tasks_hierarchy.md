---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8237510d7bcb5d52a05952d51c0a46184e8f605db8c7e03196acc658d853b8d0
title: Manage Action Plans and Tasks in the Account Plan Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_manage_action_plans_tasks_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_manage_action_plans_tasks_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85ff43b87e9e09bece10d6c8f086ee6d436cdb5ad6386b8fa97ee17d8c31f50a
description: Configure ad hoc tasks and actions directly in the account plan hierarchy. Monitor the progress of each element of the hierarchy, search for individual action plans, and filter records by status. To mark an action plan or assessment task as complete, update the status of the record.
products:
  - Life Sciences
release: "264"
---
# Manage Action Plans and Tasks in the Account Plan Hierarchy

Configure ad hoc tasks and actions directly in the account plan hierarchy. Monitor the progress of each element of the hierarchy, search for individual action plans, and filter records by status. To mark an action plan or assessment task as complete, update the status of the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d185596e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d185596e68 ">To edit records in the account plan hierarchy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d185596e68 ">Life Sciences Key Account Management permission set</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create Goals, Tasks, and Measures for Plan Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_design_time_goal_plan_task_objects.htm&release=264.0.0&type=5 "Help key account managers meet business targets for the accounts and territories by creating design-time records for template goals, plans, and tasks. Define goals at global, affiliate, and territory levels. Devise measures for achieving the goals, and break down each measure into actionable, executable tasks by using action plan template items.")

## Create and Update Action Plans in an Account Plan

Add action plans to the Account Plan Objectives framework, update the status of your action plans, and edit the records as needed.

1. From the App Launcher, find the Account Plan record that you want to add an action plan to.
2. On the Account Plan Objective tab, next to the account plan objective that you want to update, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) and select **New Action Plan**.
3. Name the action plan and enter the start date.
4. Select an action plan template.
    
    You can only add templates that have a target object of Account Plan Objective.
5. Click **Next**.
6. Review the assessment tasks, and save your changes.

## Create and Update Assessment Tasks in an Account Plan

Execute assessment tasks and record your progress in the Account Plan Objective framework. When you accomplish a task, the progress is rolled up in to the top of the account plan objective hierarchy. Trigger handlers working behind the scenes keep the completion percentages of all related records up-to-date at all times. You can also create assessment tasks on the go.

1. From the App Launcher, find the Account Plan record whose objective you want to execute.
2. On the Account Plan Objective tab, next to the action plan you want to add the assessment task to, and click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png).
3. Click **New Assessment Task**.
4. In New Assessment Task, make the following changes.
    1. Enter a name for the assessment task.
    2. Select a task type.
    3. In Reference Record, select the action plan you added to your account plan objective.
    4. Save your changes.
5. To assign the task, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png), and in AssignedTo ID, select a user or group.
    
    On the mobile app, edit the task and set its status to Completed instead of using Mark as Completed. Without a validation rule, Mark as Completed completes the task even if required fields are empty.

## Import an Assessment Task into an Account Plan

Reuse tasks that have been successful in the past by importing them into the account plan.

1. From the App Launcher, find the Account Plan record that you want to update.
2. On the Account Plan Objective tab, next to the action plan you want to import the task to, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) and select **Import Assessment Task**.
3. In the Import Assessment Task window, search for and select an existing task.
4. Click **Import**.

## Assign a Sprint to an Action Plan

Monitor the progress of an account plan by assigning a sprint to an action plan associated to the objective.

1. From the App Launcher, find the Account Plan record.
2. On the Account Plan Objective tab, next to the action plan that you want to track, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) and select **Assign or Unassign Sprints**.
3. Select the sprint to assign.
4. Save your changes.