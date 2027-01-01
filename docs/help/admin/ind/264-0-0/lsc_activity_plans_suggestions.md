---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64afba78e26612853a8eaebbd91d9d21ab8b45c8439a02b05625a8070e1d0777
title: Activity Plan Suggestions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3434bda261aafe22de959ba5a9b0f21e96ef7ad1b4adb85832cbc0d94b9347f
description: Highlight growth opportunities by recommending potential accounts for inclusion in an activity plan. Provide field representatives with the flexibility to evaluate the recommendations based on their territory knowledge, and accept or decline them as needed.
products:
  - Life Sciences
release: "264"
---
# Activity Plan Suggestions

Highlight growth opportunities by recommending potential accounts for inclusion in an activity plan. Provide field representatives with the flexibility to evaluate the recommendations based on their territory knowledge, and accept or decline them as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Suggested activities are recommendations in the Activity Plan filter view that propose soft goals for accounts that don't have an overall goal defined. Field representatives have the autonomy of viewing or hiding suggestions as well as of accepting or rejecting them.

To show suggested activity plans in the Activity Plan filter, see [Set Goal Measures for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5 "Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.").

Account Sorting

When the Show Suggestions toggle is turned on, accounts are listed in the following order.

- The accounts with the lowest attainment goals are listed first.
- Suggested accounts with no attainment goals are listed next.
- In case of multiple suggested accounts with no attainment goals, accounts are sorted in alphabetical order.

Admin Configurations

- Add the Suggested Activity field to the Provider Activity Goal Measure Page Layout.
- In the Provider Activity Goal record, leave the Overall Goal field blank.
- To create a suggested activity, in the Provider Activity Goal Measure record, select the Suggested Activity checkbox.

Field representatives can view the suggestions by turning on the Show Suggestions toggle in the Activity Plan filter, and incorporating the suggestions. See [Adjust the Goals for Your Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_adjust_goals.htm&release=264.0.0&type=5 "Prepare for unexpected changes and real-world challenges in reaching your activity goals. Modify the goal measures for existing activity types, set goal measures for additional activity types, and remove accounts from activity plans, based on your requirements.").

For future plan cycles, account goals are labeled dynamically based on their statuses.

- Is Suggested: The account currently has no goals in your plan, but a recommendation is available.
- Has Suggestions: The account already has goals in your plan, but additional recommendations are available.