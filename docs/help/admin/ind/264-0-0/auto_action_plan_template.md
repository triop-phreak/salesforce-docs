---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd27b09339eb35059d06ad8e34f08061e1de7e0859186760a6ed153154b54734
title: Create an Action Plan Template for Dealer Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_action_plan_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_action_plan_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 180c146f5d559b2bc3ba7fda44c2c172e173f329634d7c623cb048cb413a1a26
description: Sales managers can create action plan templates to capture frequently performed tasks and to specify mandatory tasks. When you add tasks, the assessment indicator definitions related to a task are automatically added to the template. The template acts as a reusable framework because you can relate a template with multiple Visit records. For example, create an action plan template for quarterly front-office check-ins and add typical tasks, such as conducting a survey, upselling new vehicle accessories, and assessing ongoing promotions.
products:
  - Automotive
release: "264"
---
# Create an Action Plan Template for Dealer Visits

Sales managers can create action plan templates to capture frequently performed tasks and to specify mandatory tasks. When you add tasks, the assessment indicator definitions related to a task are automatically added to the template. The template acts as a reusable framework because you can relate a template with multiple Visit records. For example, create an action plan template for quarterly front-office check-ins and add typical tasks, such as conducting a survey, upselling new vehicle accessories, and assessing ongoing promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29351e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29351e63 ">To create action plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29351e63 ">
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
3. For Target Object, select **Visit**.
4. For Action Plan Type, select **Assessment Execution**.
5. Click **Save**.
6. Click **New Generic Assessment Task**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_important.png)
    
    Important Assessment Task Definitions, Tasks, and Task Flows are not supported for partner visit management in Automotive Cloud. Only add generic assessment tasks to the action plan template.
7. Select **Is Required** if you want to make the task mandatory to perform.
8. Enter a value for Display Order.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note The display order is the sequence to perform tasks in a visit. Each task gets a positive and unique value. When the action plan template is added to a visit, users assigned to the visit can see the tasks sequenced according to the display order. If the display order value isn’t entered, the tasks are sorted in alphabetical order. But if the display order is entered for only a few tasks, then the tasks with undefined display order are sorted in alphabetical order and appear at the top of the task list, followed by the defined tasks. If users create tasks while on a visit, then the newly created tasks are displayed at the end of the task list.
9. To add more tasks, click **New** on the header and click **Generic Assessment Task**.
10. Save your changes.
11. Click **Publish Template** to activate it.
    
    ![An action plan template record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_visits_action_plan_template.png)