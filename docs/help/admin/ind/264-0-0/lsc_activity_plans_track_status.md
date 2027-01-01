---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46064192b96bda2528347a4fd00d3cd0f7c55f3b7b6df6f1831426e20aa859b5
title: Track Status of Activity Plans by Using List Views and Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_track_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_track_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82a0e6eeb9418aa2898969e29d8cf68fc1da22ee9d29b7b6504ac2e469e7d1c3
description: Stay informed about the activity plans for your territory and track progress toward your goals. Plan your day for effective operation by using a unified snapshot of targeted, actual, and scheduled activity goals. Execute various activities, such as calls and remote calls, on targeted accounts to meet your defined goals.
products:
  - Life Sciences
release: "264"
---
# Track Status of Activity Plans by Using List Views and Charts

Stay informed about the activity plans for your territory and track progress toward your goals. Plan your day for effective operation by using a unified snapshot of targeted, actual, and scheduled activity goals. Execute various activities, such as calls and remote calls, on targeted accounts to meet your defined goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194306e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194306e64 ">To track activity plan status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194306e64 ">
              <p>Life Sciences Core </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Field Sales Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

As you make progress on your activities, the Calculate Provider Activity Goal Measures batch job calculates the progress metrics. These metrics are not in real time but updated at regular intervals depending on when the job is run. Use dedicated list views and charts for activity plans and weighted activity plans, on the Account page, to identify targeted accounts and see the goal completion progress. Use charts on the home page to get a global overview.

1. From the App Launcher, go to **Life Sciences Commercial**.
    
    By default, you see the details for the first active territory in the Territory Switcher. To view details for a different territory, select it from the Territory Switcher.
    
    The home page of the app appears.
2. Review active activity plans by using list views.
    1. Select the **Accounts** tab, and under Lists, select **Activity Plan** or **Weighted Activity Plan**.
        
        The accounts that are associated with the active activity plan for the selected territory appear.
    2. Review the account details, such as the last visit date, actual, scheduled, and total goals, and percentage of goal attainment. If an account has reached the target, the Targeted Activities check box is automatically selected.
    3. To see activity metrics for an account in a weighted activity plan, under the Attainment column, click ![An icon to view activity metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/info_icon.png).
3. Review activity plan details by using charts.
    1. On the home page, find the Activity Plan component.
    2. Select an activity type and product.
    3. Review the goal completion data for the current date and for the entire time period of the activity plan.
    4. To see additional details on the tracked activities, related accounts, and goal attainment, click **View Details**.
        
        The Activity Plan component is also available on the Account record page, and it shows data at the account level.

#### See Also

- [_Salesforce Help_: Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_intro.htm&language=en_US)