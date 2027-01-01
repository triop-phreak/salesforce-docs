---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5962f05583d13c4c445113b7340e02bc0ca7772739f4e80f80fdfc1165401158
title: Create Activity Plans by Cloning a Previous Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_clone_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_clone_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa91da13fb609117bfc743816fa098c4283b7d6e18e59487d75beabb9043e984
description: Instead of building activity plans manually at the start of every time period, reuse an existing plan. Copy the source plan's goals, goal measures, and goal measure products into new plans for your chosen territories.
products:
  - Life Sciences
release: "264"
---
# Create Activity Plans by Cloning a Previous Plan

Instead of building activity plans manually at the start of every time period, reuse an existing plan. Copy the source plan's goals, goal measures, and goal measure products into new plans for your chosen territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d215871e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215871e66 ">To create activity plans by cloning:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215871e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Cloning copies the source plan's goals, goal measures, and goal measure products into the new plans. Adjustments made during the source plan's review cycle aren't carried forward.

You can clone activity plans of the Account Goal type only. In a cloned plan, Activity Type is automatically set to Account Goal, Usage Type to Provider Plan Cycle, and Build Type to Clone.

Cloning uses two time periods: the period of the plan that you clone from, and the period that your new plans run in. For each territory that you select, cloning looks for a plan in the earlier period. If a plan exists for the territory, an activity plan is created in the new period. Territories without existing plans are left out, so you can get fewer plans than the number of territories you selected.

Prerequisites:

- Make sure an activity plan from a past time period exists for the territories you select. This is the source plan.
- [Create a time period record](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_time_period.htm&release=264.0.0&type=5 "To help define the duration of an activity plan, configure a Time Period record.") with the start and end date of the new activity plans.

1. From the App Launcher, find and select **Activity Plans**.
2. Click **Clone Plan**.
3. On the Create Activity Plan window, for Activity Plan Name Prefix, enter a prefix for the activity plan names.
    
    Each cloned plan is named with the prefix followed by the territory name. For example, the prefix Activity Plan 2026 Q2 with the territory Aurora creates Activity Plan 2026 Q2 Aurora.
    
    You can't change Activity Type, Usage Type, or Build Type.
4. For Plan Time Period, select the time period for your new plans, and click **Next**.
5. Select the territories to create activity plans for, and click **Next**.
    
    Selecting a parent territory doesn't select the territories under it. Select each territory that you want to include.
    
    An activity plan is created for each territory that you select. If a territory has no source plan in the time period that you select in the next step, no plan is created for that territory.
6. Select the time period of the plan that you want to clone.
    
    An overview of the source plan's goals appears. Only the plans that match your selected time period and territories are cloned.
7. Review the goals, and save your changes.
    
    Each activity plan is created and associated with its territory. The Clone Activity Plans batch job then clones the provider activity goals, goal measures, and goal measure products.
8. Click **Go to Activity Plans**.
    
    The cloned activity plans appear in the activity plans list with an In Progress status.