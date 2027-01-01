---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce2401779ded538eb89094356d238d561ae5608872883013c23bec652d6bf839
title: Activity Plans Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b01dcf61cd78ae8755ef112ef167ad3fb4c502cae5fc4509b9aa6ef39b64e63
description: To configure an activity plan, define the time period, activity types, goals, and metrics. But before you start setting up records, learn about the activity plan statuses and activity plan types.
products:
  - Life Sciences
release: "264"
---
# Activity Plans Setup

To configure an activity plan, define the time period, activity types, goals, and metrics. But before you start setting up records, learn about the activity plan statuses and activity plan types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Activity Plan Status Values

An activity plan goes through various stages before it’s approved. The status of an activity plan determines which actions are available to admins.

- In Progress: Refers to the stage in which a cycle plan is being drafted. The plan isn’t active yet, and so it's not visible to managers and employees. Activity plan admins manually select this status. Make sure the Active checkbox remains unselected.
- Employee Review: Refers to the status that's selected by the Activity Plan admin when employees can edit the plan or when the activity plan admin seeks suggestions. The employees can edit the values until the Employee Due Date. Managers and admins have read-only access to the plan. This status is also used when employees provide suggestions for accounts with no goals, where the Is Suggested checkbox is selected and the Overall Goal field is blank. The Update Activity Plan Status batch job automatically updates the plan's status to Manager Review when the employee submits the plan or when the Employee Due Date is reached.
- Manager Review: Refers to the status that's automatically assigned to the plan after the employees submit the plan, or when the employees’ due date is reached. The manager reviews and adjusts the values, while the employees and the activity plan admin have read-only access. The Update Activity Plan Status batch job automatically updates the plan's status to Submitted when the manager submits the plan or when the Manager Due Date is reached.
- Submitted: Refers to the state that’s automatically assigned to the plan when the manager submits the plan or when the Manager Due Date is reached. The plan is now open to the admin for a final round of review, and the employee and manager edits are locked unless the admin overrides the settings. The Activity Plan admin must manually update the status to Admin Review.
- Admin Review: Refers to the last stage of review in which the admin reviews the proposals before providing their approval. Admins must update the status to Approved or Rejected.
- Approved: Refers to the state in which the activity plan is approved and active. Admins manually select this status after reviewing and finalizing the plan. The Active checkbox must be selected for the Approved status. Employees can now execute the activities against their goals.
- Rejected: Admins manually select this status if the plan is not approved during the admin review. The plan does not proceed to execution.

## Activity Plan Types

Activity plans are of three types: account goal, weighted territory goal, and account goal shared.

- Account goals are the standard activity plans, created for a singular account.
- Weighted territory goals help you assign weights to activities so that higher-impact activities count more towards a goal.
- Account goal shared helps sales reps share activities in a territory, boosting team-based selling and collaboration.

- **[Define the Time Period for the Activity Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_time_period.htm&release=264.0.0&type=5)**  
    To help define the duration of an activity plan, configure a Time Period record.
- **[Create Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5)**  
    Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed.
- **[Associate Territories with Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_territories.htm&release=264.0.0&type=5)**  
    Connect your strategic activity plans to the territories where sales representatives perform the required activities. Define objectives for a specific territory, cascade performance goals down to the field level, and help provide clear direction to your sales teams. Create Activity Plan Territory records for associating activity plans with territories.
- **[Set Goals for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goals.htm&release=264.0.0&type=5)**  
    Associate an activity plan with individual healthcare accounts and set their high-level performance goals. Define the required targets by breaking down the overall goal into product-specific and non-product-related activities. Establish a baseline to track and populate goal attainment as sales representatives complete their interactions and activities.
- **[Set Goal Measures for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5)**  
    Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.
- **[Set Product Goal Measures for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measure_products.htm&release=264.0.0&type=5)**  
    Create a highly targeted activity plan that measures performance not just on the activity, but on the specific product being promoted. Link products to individual sales activities that you've defined for each account. Assign a unique weight to each product to strategically prioritize certain items within a weighted goal plan.
- **[Edit Goals for an Activity Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_edit_plan.htm&release=264.0.0&type=5)**  
    Update an activity plan's goals from one place instead of opening each goal measure record separately. Change goal values for multiple accounts at once, delete goals that are no longer needed, and sync associated accounts to match the current territory alignment.
- **[Create Activity Plans by Cloning a Previous Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_clone_plans.htm&release=264.0.0&type=5)**  
    Instead of building activity plans manually at the start of every time period, reuse an existing plan. Copy the source plan's goals, goal measures, and goal measure products into new plans for your chosen territories.