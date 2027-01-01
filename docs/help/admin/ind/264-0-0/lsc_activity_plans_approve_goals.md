---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a54703aae64cce83d67198073cfc2a0ab7ef5e2323e808d00cbef0d37a72e5b
title: Approve and Activate Provider Activity Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_approve_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_approve_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 512f286f4607e24072b7b0c30fa7184c94db19a65880cdcb222769018c4d2ebe
description: As an activity plan administrator, you have the final say on the provider activity goals defined for your sales representatives. Review the goals proposed by your representatives and managers, make modifications as required, and then approve and activate the plan. Make sure that you activate only one activity plan of type Account Goal for each territory at a time.
products:
  - Life Sciences
release: "264"
---
# Approve and Activate Provider Activity Goals

As an activity plan administrator, you have the final say on the provider activity goals defined for your sales representatives. Review the goals proposed by your representatives and managers, make modifications as required, and then approve and activate the plan. Make sure that you activate only one activity plan of type Account Goal for each territory at a time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36643e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e66 ">To approve provider activity goals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e66 ">
              <p>Life Sciences Core </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Commercial Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, go to **Life Sciences Commercial**.
    
    The home page of the app appears.
2. Select the **Activity Plan Review** tab.
    
    By default, you see the activity plan details for the first active territory in the Territory Switcher. To view details for a different territory, select it from the Territory Switcher.
    
    The Provider Activity Goal Overall Status page appears.
3. Review the current status and percentage of changes that your sales representatives and managers have proposed.
    
    Make sure the current status is Submitted, indicating that the manager has already reviewed and submitted the plan for your final review.
4. Review the assigned accounts, ratings, specialties, and activity plan details, such as channel, products, and goal metrics.
5. (Optional) Add or remove an account from the activity plan.
6. To update the activity goals for an account, do the following.
    1. Click ![An icon to select an account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/right_arrow_icon.png) next to the account you want to update.
    2. Review the account details and goals proposed by your representative and manager.
    3. Under Admin, enter the final measure for each activity type.
7. Click **Submit**.
    
    The status of the activity plan changes to Admin Review.

Run the Validate Activity Plans batch job to activate the activity plan. The plan is activated only if the plan’s start date is on or before the current date.

#### See Also

- [_Salesforce Help_: Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_intro.htm&language=en_US)