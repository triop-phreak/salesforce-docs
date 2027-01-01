---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddedcc9788b066b1b56383957ea7c847a3ab9be2511c29396126b052978bfd6f
title: Create an Automated Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_automated_actions_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_automated_actions_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c06b78971c0ab63da869d987a13aed06e248fe152730bb4cc27f6256d64951a1
description: Save time by automating common cadence target-related tasks with processes that manage cadence targets and associated records you own. With simple if-this-then-that logic, you can automatically add, remove, pause, or resume cadence targets and change target assignees based on criteria that you choose. If you’re a manager, you can create automated actions for your subordinates.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create an Automated Action

Save time by automating common cadence target-related tasks with processes that manage cadence targets and associated records you own. With simple if-this-then-that logic, you can automatically add, remove, pause, or resume cadence targets and change target assignees based on criteria that you choose. If you’re a manager, you can create automated actions for your subordinates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73918e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73918e80 ">To create automated actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73918e80 ">
              <p>Sales Engagement User</p>
              <p>OR</p>
              <p>Sales Engagement User
                Included</p>
              <p>OR</p>
              <p>Sales Engagement Cadence Creator</p>
              <p>OR</p>
              <p>Sales
                Engagement Cadence Creator Included</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Automated Action
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

You can trigger your automated actions from changes to records you or your subordinates own. When your automated actions run, they perform their actions on behalf of you or your subordinate, as if they had performed the action manually. For example, if your automated action adds an inbound lead to a cadence, Salesforce shows that the lead was added by you.

Before you begin using any of the included automated actions or ones you create, you must activate them.

Managers can create up to 25 automated actions for their subordinates. Sales Reps can create up to 50 automated actions for themselves. There’s a daily limit of 250 automated action executions per user and 20k executions for all users. When the limit is exceeded, the automated action stops executing until the start of the following day.

1. In the Automated Actions tab of the Sales Engagement app, click **New**.
2. Under Actions, select the action you want to automate.
    
    For example, automatically assign a target to a cadence.
3. Fill in the details of the action that you want to automate.
    
    For example, select which cadence you want to add targets to.
    
    ![The automated action creation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/se_automated_action1.png)
4. Choose whether to perform the action automatically, or remind the record owner to choose whether to run the action.
    
    Reminders appear in the Automated Action Reminders component on a record detail page when the record meets the conditions for the action. The record owner can choose to run the action, ignore it, or snooze it.
5. Select the object that you want to trigger your automated action.
6. Select how often you want the automated action to check whether to perform your action based on the conditions you select in the next step.
7. Select the field values that trigger your automated action.
    
    For example, to add all new leads generated from your website to a cadence, select the Lead Source field and enter a value of Web.
8. Select when to take action.
    
    - All conditions are met (AND)—This option triggers your action only when every one of the field values you specify are present.
    - Any conditions are met (OR)—This option triggers your action when any one or more of the field values you specify are present.
    - Custom logic (AND + OR + NOT)—This option triggers your action when a combination of the field values you specify are present or not present.
9. To use fields on objects related to your primary object, click **Show Advanced Conditions**.
    
    These fields are sometimes called cross-object fields. For example, for leads, you can select the Converted Contact ID field and then the Email Opt Out field.
10. Select when to take action for cross-object fields.
11. Enter a name and description for your automated action.
12. Choose who the automated action is assigned to.
    
    - When you assign the action to yourself, it acts only on records you own.
    - When you assign the action to subordinates, it acts on records they own.
13. Choose who can activate the action.
    
    - Creator—Only you the author can activate or deactivate the action.
    - Assignees (Default On)—The action is active for assignees, but they can choose to deactivate it.
    - Assignees (Default Off)—The action is inactive for assignees, but they can choose to activate it.
14. When you’re finished, click **Save** or **Save & Activate**. Your automated actions must be activated in order to execute. You can activate and deactivate an automated action at any time in the Automated Actions tab in the Sales Engagement app.

You can create automated actions from other locations in the Sales Engagement app.

- When you manually add a target to a cadence, you can automate adding records to that cadence by selecting **Add an Automated Action?**.
- When you create a quick cadence, you can automate adding records to the quick cadence by selecting **Add an Automated Action?**.