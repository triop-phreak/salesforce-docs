---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e94312e28115d205a33c302be1139154afde94902fc5d18e05d977715cca44e1
title: Add Tasks to Account Plan Objectives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_tasks_account_plan_objectives.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_tasks_account_plan_objectives.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21a12ee7955c85104b014220f510883fade330febf97082d10d14421f5236b57
description: Your relationship teams can create action plans by using the Tasks Flexcard component on the account plan objective record page. View an aggregated count of tasks, whether they're directly associated with objectives or through action plans. Visualize the distribution of tasks based on their progress status through a task distribution pie chart. Receive updates on the overdue tasks associated with action plans, ensuring timely follow-up.
products:
  - Financial Services
release: "264"
---
# Add Tasks to Account Plan Objectives

Your relationship teams can create action plans by using the Tasks Flexcard component on the account plan objective record page. View an aggregated count of tasks, whether they're directly associated with objectives or through action plans. Visualize the distribution of tasks based on their progress status through a task distribution pie chart. Receive updates on the overdue tasks associated with action plans, ensuring timely follow-up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d231471e42">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231471e42 ">To access business relationship plans:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231471e42 ">
              <p style="margin-bottom:0;">FSC Sales permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Commercial Banking**, and then click **Account Plan Objectives**.
2. Open the prebuilt account plan objective record page and navigate to the Tasks Flexcard component.
    
    The Tasks Flexcard component is available by default on the prebuilt Account Plan Objective Lightning page. If you create your own Lightning page, add the FSCAccountPlanObjectiveTasks Flexcard to view the tasks. See
    
    [Add a Flexcard to a Lightning Page](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_flexcard_to_a_lightning_page.htm&type=5&language=en_US).
3. Click the action menu item next to the refresh icon, and then select **New Action Plan**.
    
    If there are overdue tasks associated with action plans, the Tasks Flexcard component lists the names of those action plans, providing direct access to the action plans with overdue tasks.
4. Enter a name for the action plan.
5. Select a start date for the action plan.
6. Select the action plan template.
7. If needed, select **Skip Nonwork Days for Tasks**.
8. Select the action plan status.
9. To review the provided details, click **Next**.
10. Save your changes.
    
    To create tasks for objectives without action plans, go to the Tasks tab from the App Launcher, and create a task. Specify the necessary details and relate the task with an account plan objective record.