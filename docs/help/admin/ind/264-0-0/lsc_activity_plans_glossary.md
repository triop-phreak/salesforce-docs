---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac16ea66c16c9e97df148ccdc7be79ef35c62c88743a92138fed2c7737025bfd
title: Activity Plan Glossary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91bfff710d25c41657cf4508f58063b7b0c4dcc12c3fc88faf96c77692a775ec
description: Before you dive into the configurations for activity plans, familiarize yourself with the feature's nomenclature. Learn about the terms that are commonly used to describe activity plans, including the terminology used throughout the feature's lifecycle, from the initial setup and goal definition to the final execution.
products:
  - Life Sciences
release: "264"
---
# Activity Plan Glossary

Before you dive into the configurations for activity plans, familiarize yourself with the feature's nomenclature. Learn about the terms that are commonly used to describe activity plans, including the terminology used throughout the feature's lifecycle, from the initial setup and goal definition to the final execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Generic Terms

- Activity: Any form of engagement with a provider, such as a visit to a healthcare professional’s office to discuss a product.
- Activity type: The classification of an engagement, such as a face-to-face visit, remote visit, meeting, or email.
- Channel: The medium used to implement an interaction or activity, such as a phone call, email, or in-person meeting.
- Interaction: Any specific engagement with a healthcare professional (HCP), such as a visit. The term is used interchangeably with activity.
- Interaction type: The specific medium in which an interaction occurs, such as face-to-face, remote, email type activities. This term is used interchangeably with activity type.

## Plan Definition Phase

- [Activity plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5 "Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed."): A strategic blueprint for the field representatives' interactions with healthcare professionals, including actionable tasks, goals, and targets over a specific period of time. Activity plans are of three types: account goal, account goal shared, and weighted territory goals.
    - Account goal: The standard activity plan type that defines the number of interactions that the field reps target for a specific account.
    - Account goal shared: An activity plan in which the field rep’s targeted goals are shared across multiple territories. See [Account Goal Shared Type Activity Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5 "Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed.").
    - Weighted territory goals: A specific activity plan type where different weights or priorities are assigned to different activity types within a territory, with higher weights counting more towards a goal. See [Weighted Territory Goal Type Activity Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5 "Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed.").
- Activity weight value: A numerical value assigned to an activity type (ranging from 0.01 to 9.99) that determines how much it contributes toward a total goal compared to other activities. See [Set Up Weighted Goal Type Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5 "Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed.").
    - Weights: The numerical priority assigned to an activity to signify that high-impact interactions contribute more towards attainment of a total goal.
    - Weighted activity plans: A type of activity plan that allows admins to prioritize specific activity types by assigning them higher weightages that contribute more towards achieving a goal. A weighted activity plan is any activity plan of type Weighted Territory Goal.
- Plan cycle type: A type of activity plan, such as Account Goal or Weighted Territory Goal.
- Shared territories: An activity plan type where multiple territories are linked to a single plan. This helps sales representatives contribute collectively to the same account-level goal.

## Goal Definition Phase

- Goals: High-level targets such as the overall number of activities that a sales representative is expected to implement for an account as part of an activity plan. Goals can be product-based or non-product-based. See [Set Goals for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goals.htm&release=264.0.0&type=5 "Associate an activity plan with individual healthcare accounts and set their high-level performance goals. Define the required targets by breaking down the overall goal into product-specific and non-product-related activities. Establish a baseline to track and populate goal attainment as sales representatives complete their interactions and activities.").
- Goal measures: Quantifiable targets for specific activity types that break down the high-level goals to granular, actionable tasks performed by sales representatives. See [Set Goal Measures for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5 "Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.").
- Measure type: Activity goal metrics that track sales representatives' performance, while they implement a particular activity type. The metrics are calculated based on standard objects such as Visit, Provider Visit, Provider Visit Detailing, or Life Science Email object, and any custom object. See [Set Up Provider Activity Measure Types for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_measure_type.htm&release=264.0.0&type=5 "Provider activity measure type helps you track activities at a more granular level, down to the specific activity that a field representative performs. Define measure types for various kinds of interactions, such as face-to-face visits, product-related meetings, emails, and any other customer touchpoint that you want to track. These measure types help organizations establish the activities that count towards a representative's goal and monitor their progress.").

## Execution Phase

- Activity plan review cycle: A structured workflow where sales representatives, managers, and administrators review and finalize plan targets and modifications before activation. See [Activity Plan Review](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_review.htm&release=264.0.0&type=5 "Activity plans offer extended capabilities, such as Activity Plan Review. Find out more about the Activity Plan Review lifecycle conducted by employees (field reps), managers, and admins.").
    - Employee review: A stage where sales representatives review assigned targets, propose modifications, and submit them for manager approval. See [Review and Submit Activity Goals for Manager Approval](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_submit_manager_approval.htm&release=264.0.0&type=5 "As a sales representative, review the activity plans and provider activity goals that are assigned to you by your organization’s activity plan administrator. You can view the account details for your assigned territory and propose adjustments to the goals.").
    - Manager review: A stage where managers validate changes requested by representatives and make additional adjustments before final submission to the admin. See [Review and Submit Activity Goals for Final Administrator Approval](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_submit_manager_approval.htm&release=264.0.0&type=5 "As a sales representative, review the activity plans and provider activity goals that are assigned to you by your organization’s activity plan administrator. You can view the account details for your assigned territory and propose adjustments to the goals.").
    - Admin review: The final review stage in which the administrator reviews the changes proposed by the employee and the manager, and approves or rejects the activity plan. If the admin approves the plan, the plan becomes active. See [Approve and Activate Provider Activity Goals.](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_approve_goals.htm&release=264.0.0&type=5 "As an activity plan administrator, you have the final say on the provider activity goals defined for your sales representatives. Review the goals proposed by your representatives and managers, make modifications as required, and then approve and activate the plan. Make sure that you activate only one activity plan of type Account Goal for each territory at a time.")
- Today's pace: A calculation of a representative's current progress toward goals, which can be based on actual working days or the total time length of the activity plan.
- Working days: The number of days that are available for sales representatives to attain their goals, excluding weekends, holidays, and logged time-off.
- Scheduled count: The total number of activities that have been planned or are in progress but aren’t yet completed.
- Submitted count: The total count of activities that have been performed and submitted, contributing toward the actual attainment of a goal.