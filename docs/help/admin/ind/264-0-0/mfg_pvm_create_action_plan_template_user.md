---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b469d80406077bd4b63748d3f6e87358d51ab338a1956a51d673dcbc83ca5b59
title: Create an Action Plan Template for Distributor Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pvm_create_action_plan_template_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_action_plan_template_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbe3bdb076da7068e9e98dff546672563d9e37e350b5a2ffd7d3de272d1847d8
description: An action plan contains a set of tasks to be performed during a visit. An action plan template is a reusable list of commonly or frequently performed tasks. Sales managers can create an action plan template that contains commonly performed tasks, and can use the template to create action plans for multiple visits. For example, you can create an action plan template for quarterly distributor visits and add a few typical tasks such as conducting a survey, reviewing the last quarter’s finances, and pitching the sale of a new product. Then, you create an action plan for distributor visit using the action plan template.
products:
  - Manufacturing
release: "264"
---
# Create an Action Plan Template for Distributor Visits

An action plan contains a set of tasks to be performed during a visit. An action plan template is a reusable list of commonly or frequently performed tasks. Sales managers can create an action plan template that contains commonly performed tasks, and can use the template to create action plans for multiple visits. For example, you can create an action plan template for quarterly distributor visits and add a few typical tasks such as conducting a survey, reviewing the last quarter’s finances, and pitching the sale of a new product. Then, you create an action plan for distributor visit using the action plan template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91250e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91250e66 ">To create action plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91250e66 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Action Plan Template</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Action Plan Templates**, and then click **New**.
2. Enter a name and a description for the template.
3. For **Target Object**, select **Visit**.
4. For **Action Plan Type**, select **Assessment Execution**.
5. Select the checkbox **Let users add items to action plans** if you want reps to add tasks while on a visit.
6. Click **Save**.
7. Click **New Generic Assessment Task**.
    
    ![An action plan template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pvm_action_plan_template.png)
8. Select **Is Required** if you want to make the task mandatory to perform.
9. Enter a value for Display Order.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note The display order is the sequence to perform tasks in a visit. Each task gets a positive and unique value. When the action plan template is added to a visit, field reps assigned to the visit can see the tasks sequenced according to the display order. If the display order value isn’t entered, the tasks are sorted in alphabetical order. But if the display order is entered for only a few tasks, then the tasks with undefined display order are sorted in alphabetical order and appear at the top of the task list, followed by the defined tasks. If field reps create tasks while on a visit, then the newly created tasks are displayed at the end of the task list.
10. Save your changes.
11. Click **Publish Template** to activate it.

Create an action plan for a visit using the action plan template.