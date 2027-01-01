---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97549e7cee71a18187ce82d0171c9971153b15f1adc132349b4b0b126d53ad2b
title: Set Goal Measures for Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_set_provider_activity_goal_measures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c87e947c461889a6b359e117adb4a110a51c5560acfb25ab298bf314f3c0552
description: Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.
products:
  - Life Sciences
release: "264"
---
# Set Goal Measures for Activity Plans

Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175182e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175182e66 ">To set goal measures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175182e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Use [Salesforce Data Import](https://help.salesforce.com/s/articleView?id=xcloud.importing.htm&type=5&language=en_US) to import all activity plan data in bulk from external sources to Salesforce. However, if you must manually set up records for activity plans, refer to these steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Activity plans of the Account Goal Shared type can't have weighted goals.

1. From the App Launcher, search for and select **Provider Activity Goal Measures**.
2. Click **New**.
3. Select the provider activity measure type that you created for the required activity type.
    
    Make sure you choose a product-based provider activity measure type only for a product-based provider activity goal measure.
4. To show activity plan suggestions for accounts without a goal, select **Suggested Activity**.
    
    This setting controls the display of the Show Suggestions toggle on the Activity Plan filter in the iPad. When field representatives select the Show Suggestions toggle, the system shows suggested activity plans to accounts without a goal.
5. Select a provider activity goal that you created for the particular provider and activity plan.
6. Do one of the following based on the activity plan type that you initially selected when you created the activity plan.
    - To set a single overall goal for the activity type, for Type, select **Goal**. Then, under the Overall Attainment section, for Overall Goal, enter the total goal value that the sales representative must achieve for the activity type.
    - To set weighted goals for the activity type, for Type, select **Weighted Goal**. Then, under the Overall Attainment section, for Overall Goal, enter the total goal value that the sales representative must achieve for the activity type. Next, under the Adjusted Values section, for Activity Weight Value, enter the goal value that the sales representative must achieve for each occurrence of the activity type.

Repeat these steps for each activity type tracked in the plan.