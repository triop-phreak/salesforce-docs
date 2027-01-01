---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb5eaa16f0daeaa9c40f4adc314b5d82de55d8d2b49e45ffd17a3cdf2b0e1171
title: Set Up Batch Size and Calculations for Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_set_batch_size.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_batch_size.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98e542b78953279134448bea75d6241eb579ec0f2d1d321d6dcdd1273a2fad43
description: Configure operational settings such as the size of batch jobs that govern your entire Activity Plan management. Define the fundamental calculation logic, such as basing performance pace on actual working days. Turn on flexible reporting options so users can view their progress by product or non-product activities.
products:
  - Life Sciences
release: "264"
---
# Set Up Batch Size and Calculations for Activity Plans

Configure operational settings such as the size of batch jobs that govern your entire Activity Plan management. Define the fundamental calculation logic, such as basing performance pace on actual working days. Turn on flexible reporting options so users can view their progress by product or non-product activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172326e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172326e64 ">To set up batch size for Activity Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172326e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

To help you with this task, this video shows how to configure activity plan jobs and general settings in the Admin Console.

If you aren’t able to watch the video in full screen mode, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Configure Activity Plan Jobs and General Settings](https://salesforce.vidyard.com/watch/EzkSjn6USjCxFQRFkTYc19).

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Plan** and then select **Activity Plan Configuration**.
3. Under Batch Size Settings, configure the batch size.
    
    For example, enter 200.
4. Under General Settings, set up how to calculate performance.
    
    1. To exclude field reps' time-offs such as holidays and weekends from the activity plan calculation, select **Enable working days calculations**.
        
        If you don’t select this option, the calculation is based on the time length of the activity plan.
    2. To calculate activity plans only for provider engagements that are associated with a product, select **Use product-based calculations**.
        
        This option also adds a chart option on the account goal plan cycle that shows one aggregated chart of the goal, actual, and prorated attainment values summed across all products for the territory. Because there's no per-product breakdown in this view, the product picker locks to All.
    3. To calculate activity plans for provider engagements that don't involve a product, such as generic visits, select **Use non-product-based calculations**.
        
        This option also adds a chart option on the account goal plan cycle that shows the same kind of aggregated chart, built from the non-product-specific goal fields. The product picker locks to None.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note These aggregated chart options are available for the account goal plan cycle only. They aren't available for Weighted Territory Goals or Account Goal Shared plans, and both options are turned off by default. Each option shows a single total rolled up across all matching account and goal records in the territory's active activity plan. It's a cross-record total for the active plan, not a running total over the plan's time period, and inactive plans aren't included. The options work the same way on the desktop site and the mobile app, and need no extra Provider Activity Measure Type setup to appear. The aggregated view is a display-level total and doesn't change how the Calculate Provider Activity Goal Measures batch job computes individual records.
5. Save your changes.