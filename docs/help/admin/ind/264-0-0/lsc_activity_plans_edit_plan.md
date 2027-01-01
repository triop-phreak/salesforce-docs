---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 245d2b95895a21fbd6cba057ed54776e767beaa525a209a20d812bc6af28f1f4
title: Edit Goals for an Activity Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_edit_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_edit_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0f5802ade3bfc665382cdb25ba6d4d2e1c897d065173e897ed9e746a94e4a27
description: Update an activity plan's goals from one place instead of opening each goal measure record separately. Change goal values for multiple accounts at once, delete goals that are no longer needed, and sync associated accounts to match the current territory alignment.
products:
  - Life Sciences
release: "264"
---
# Edit Goals for an Activity Plan

Update an activity plan's goals from one place instead of opening each goal measure record separately. Change goal values for multiple accounts at once, delete goals that are no longer needed, and sync associated accounts to match the current territory alignment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80286e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80286e66 ">To edit goals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80286e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you edit goals from an activity plan, add the Activity Plan Edit Screen component to the Activity Plan record page. See [Add the Plan Edit Screen Component to the Activity Plan Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_configure_plan_edit_component.htm&release=264.0.0&type=5 "Embed the plan edit screen into your Activity Plan record page to review and adjust a plan's goals from one place, without opening each goal measure record. Users can also sync associated accounts to match the current territory alignment.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can edit goals for activity plans of the Account Goal type only.

1. From the App Launcher, find and select **Activity Plans**, and then open the activity plan that you want to edit.
    
    The plan edit screen lists the accounts on the activity plan and their goals for each measure type.
2. To change a goal, enter the new value in the grid, and then save your changes.
    
    You can edit up to 50 cells at a time.
3. To add a product or delete an individual row, open the dropdown menu for the row, and then do one of the following.
    - For an account row, select **Add Product** to add a product row below it, or select **Delete** to remove the account row.
    - For a product row, select **Delete** to remove the product row.
4. To delete goals or goal measures, select their checkboxes, click **Delete**, and then confirm.
    
    If you select provider activity goals, the goals and their related goal measures are deleted.
    
    If you select only goal measures, only the selected goal measures are deleted.
5. To sync associated accounts, do the following.
    
    1. Click **Sync Associated Accounts**.
    2. Review the accounts that have exited the plan's territories, and then click **Next**.
    3. Select the accounts to add to the activity plan.
    4. Save your changes.
    
    Goals for accounts that exited the plan's territories are deleted. Goals are created for the accounts that you selected. Both changes are saved together.