---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b157ac90902c52eae3aef0f7a671429222029414783c14f222fa3ffbdb225f1
title: Configure Action Plan Templates for Key Account Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_configure_action_plan_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_configure_action_plan_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4601b99f3fe0206007e3a635a3e718b77befbbd7f767864b84e77f4e3c7ad21a
description: Create an action plan template of commonly used strategies that can be customized and tailored to your goals. Let account managers add assessment tasks on the go, even when they’re not part of the template plan.
products:
  - Life Sciences
release: "264"
---
# Configure Action Plan Templates for Key Account Management

Create an action plan template of commonly used strategies that can be customized and tailored to your goals. Let account managers add assessment tasks on the go, even when they’re not part of the template plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d236122e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236122e68 ">To create action plan templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236122e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

To categorize assessment tasks, first set up picklist values for Assessment Tasks’ Category field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Action plan templates are available for both account plans and territory plans.

Each strategy (action plan template) is made up of trackable, actionable steps (action plan template items) that are tailored to your plan’s specific needs. When the key account manager adds the template to a plan, action plan templates and template items are instantiated to create run-time records of action plans and assessment tasks.

1. Create an action plan template.
    1. From the App Launcher, find and select **Action Plan Template**.
    2. Click **New**.
    3. Enter a name for the template.
    4. For Action Plan Type, select **Key Account Management**.
    5. To enable users to create tasks on the go, select **Let users add items to action plans**.
        
        This configuration displays the New Assessment Task button in the dropdown next to each assessment task in the action plan framework at run-time.
    6. Select the target object for the action plan.
        
        For territory plans, choose Goal Assignment. For account plans, choose Account Plan Objectives.
2. Add an action plan template item to the action plan template.
    1. In the action plan template, click **New Assessment Task**.
    2. Enter a name for the assessment task.
    3. Select a category.
    4. Save your changes.
3. To make the action plan template available, click **Publish Template**.
    
    After you publish an action plan template, you can’t edit it.
4. In the mobile interface, to add an action plan template item, complete these steps.
    1. In the Action Plan Template record, tap **Related**.
    2. Select the action plan template version, and tap **Related**.
    3. Tap **Edit**.
    4. Select **Published** as the status of the version.
    5. Save your changes.

#### See Also

- [Manage Action Plans and Tasks in the Account Plan Hierarchy](https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_manage_action_plans_tasks_hierarchy.htm&release=264.0.0&type=5 "Configure ad hoc tasks and actions directly in the account plan hierarchy. Monitor the progress of each element of the hierarchy, search for individual action plans, and filter records by status. To mark an action plan or assessment task as complete, update the status of the record.")
- [Manage Action Plans and Tasks in the Territory Plan Hierarchy](https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_manage_action_plans_tasks_territory_plan_hierarchy.htm&release=264.0.0&type=5 "Configure action plans, assessment tasks, and sprints in the territory plan hierarchy. Drill down to individual tasks with search and filter actions. Edit the records and update statuses to mark the tasks and action plans as complete. To mark an action plan or assessment task as complete, update the status of the record.")