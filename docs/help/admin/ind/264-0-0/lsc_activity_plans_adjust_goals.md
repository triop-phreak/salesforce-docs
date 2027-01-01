---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc7d9d2ce110ca373b53bf19e0732779e85e8daa72ccc79c5f12f3c14ee3af46
title: Adjust the Goals for Your Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_adjust_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_adjust_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: add03043d1702448e3454e9c5dcb60b02bddc36ec2513c386a49a8ab1ec28b95
description: Prepare for unexpected changes and real-world challenges in reaching your activity goals. Modify the goal measures for existing activity types, set goal measures for additional activity types, and remove accounts from activity plans, based on your requirements.
products:
  - Life Sciences
release: "264"
---
# Adjust the Goals for Your Activity Plans

Prepare for unexpected changes and real-world challenges in reaching your activity goals. Modify the goal measures for existing activity types, set goal measures for additional activity types, and remove accounts from activity plans, based on your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81107e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81107e68 ">To adjust goals for an activity plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81107e68 ">
              <p>Life Sciences Core</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Field Sales Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can only adjust activity goals for non-product based measures.

To show suggested activity plans for accounts without a goal, turn on the Show Suggestions toggle in the Activity Plan filter. To incorporate the suggested accounts into your activity plans, go to the suggested account's dropdown menu and select the Activity Plan Adjustment Request option.

The display of the Show Suggestions toggle is configured by the admin. See [Set Goal Measures for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5 "Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.").

1. From the App Launcher, find and select **Life Sciences Commercial**, and then go to the Accounts tab.
2. In the Activity Plans filter, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) next to the account you want to adjust the activity goals for, and then select **Activity Plan Adjustment Request**.
3. In the New Activity Plan Adjustment Request window, select an adjustment type.
    
    Depending upon whether the account for which you're making an adjustment is already included in the activity plan, you can select one of the following.
    
    - Add New Account to Plan: This action lets you track activity types for an account that's not in the activity plan.
    - Set Goal Measure for Additional Activity Types: This action lets you track activity types that are already part of your activity plan.
    
    Alternatively, update the goals for an existing activity type or remove the account from the plan.
4. To add a new account to a plan or set goal measures for additional activity types, do the following.
    1. Select the activity type you want to measure.
    2. In Assignee Goal, enter your target measure for the activity type.
        
        For example, enter the number of times you want to execute a visit activity type.
    3. Select a reason for the adjustment.
    4. Save your changes.
5. To update the goal measures for an activity type, modify the assignee goals.
6. To remove an account, do the following.
    
    1. Turn on Remove Account from All Activity Plans.
    2. Select a reason for the adjustment.
    3. Save your changes.
    
    This step removes all the Provider Activity Goal Measure records associated with the activity plan for the selected account.

#### See Also

- [_Salesforce Help_: Activity Plan Adjustments](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_adjustments.htm&release=264.0.0&type=5 "Provide sales representatives and other users with the flexibility to modify their activity plan goals and goal measures as required. Users can track activity types for accounts that aren't in the plan or track additional activity types for accounts that are already in the plan. Also, users can update goal measures and remove accounts from a plan. You can adjust activity plans from the web and the iPad.")