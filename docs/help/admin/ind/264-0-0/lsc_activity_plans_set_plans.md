---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aee3a4a17bc00a0bc2a0107d26561c436fc4675db66738ac64f70dd9fd3e07f9
title: Create Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_set_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25a73d8cd05a95294bfb4fa380f19f9ffdf9cff848f6eef3231deb262c2e24b5
description: Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed.
products:
  - Life Sciences
release: "264"
---
# Create Activity Plans

Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244366e68">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244366e68 ">To create activity plans:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244366e68 ">Life Sciences Commercial Admin permission set</td>

            </tr>
          </tbody>
        </table>

To help you get started, this video shows how to create an activity plan for an account goal.

This video shows how to create an activity plan for a weighted account goal.

If you aren’t able to watch the videos in full screen mode, open them in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Create an Activity Plan for an Account Goal](https://salesforce.vidyard.com/watch/hkP3d8aPQLdU828Wxq5QXn) and [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Create an Activity Plan for a Weighted Account Goal](https://salesforce.vidyard.com/watch/EKiQYNfgCEnjnRJHJ1t59r)

To set up account goal type activity plans for product-based activities, see [Set Product Goal Measures for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measure_products.htm&release=264.0.0&type=5 "Create a highly targeted activity plan that measures performance not just on the activity, but on the specific product being promoted. Link products to individual sales activities that you've defined for each account. Assign a unique weight to each product to strategically prioritize certain items within a weighted goal plan.").

Prerequisites:

- [Create a Provider Activity Measure Type record](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_measure_type.htm&type=5&language=en_US).
- [Create a time period record](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_time_period.htm&release=264.0.0&type=5 "To help define the duration of an activity plan, configure a Time Period record.") with the start and end date of the activity plan

Use [Salesforce Data Import](https://help.salesforce.com/s/articleView?id=xcloud.importing.htm&type=5&language=en_US) to import all activity plan data in bulk from external sources to Salesforce. To create an activity plan from a previous plan, see [Create Activity Plans by Cloning a Previous Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_clone_plans.htm&release=264.0.0&type=5 "Instead of building activity plans manually at the start of every time period, reuse an existing plan. Copy the source plan's goals, goal measures, and goal measure products into new plans for your chosen territories."). However, if you must manually set up records for activity plans, follow these steps.

1. From the App Launcher, find and select **Activity Plans**.
2. Click **New**, and enter a name for the plan.
3. Select the status.
    
    To let sales representatives review the plan before it’s finalized, select In Progress.
    
    To find out more about each Activity Plan status, see [Activity Plans Setup](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_setup.htm&release=264.0.0&type=5 "To configure an activity plan, define the time period, activity types, goals, and metrics. But before you start setting up records, learn about the activity plan statuses and activity plan types.").
4. Select the required time period for the activity plan.
5. For Usage Type, select **Provider Plan Cycle**.
6. Select an activity plan type.
    - To set singular goals for an account for each activity type, select **Account Goal**.
    - To set different weights for an account for each activity type, select **Weighted Territory Goals**.
    - To set singular goals for an account that’s shared across multiple territories, select **Account Goal Shared**.
7. If you're not using the working days calculation to populate this field, optionally enter the number of working days for the activity plan.
8. Under the Review Details section, set up the review conditions.
    1. For Assignee Due Date and Reviewer Due Date, enter the dates by when the sales representatives and managers must review the plan.
    2. For Total Activity Change Review Threshold Percentage, enter the maximum percentage that a sales representative and manager can change the combined goals of all accounts.
    3. For Total Account Change Review Threshold Percentage, enter the maximum percentage that a sales representative and manager can change the total number of accounts in the plan.
    4. For Activity Change Review Threshold Percentage, enter the maximum percentage that a sales representative and manager can change an account’s activity goal.
9. If you want to enable users to raise adjustment requests, under the Adjustment Details section, set up the limits within which an adjustment request must be raised.
    1. For Assignee Plan Adjustment Start Date and Assignee Plan Adjustment End Date, select the date range within which the sales representative can raise an adjustment request.
    2. For Reviewer Plan Adjustment Start Date and Reviewer Plan Adjustment End Date, select the date range within which the manager can review the adjustment request.
    3. For Total Account Adjustment Threshold Percentage, enter the maximum percentage by which a goal measure can be adjusted.
    4. For Total Allowed Adjustment Request Count, enter the maximum number of approved plan adjustment requests allowed for an active activity plan.
10. Complete the remaining fields, as required.
11. Save your changes to activate the plan.
    
    The Validate Activity Plans batch job activates the activity plan based on the associated time period.

- **[Account Goal Type Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5)**  
    Activity plans of type Account Goal are the basic omnichannel plan type.
- **[Weighted Territory Goal Type Activity Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5)**  
    Learn more about activity plans of type Weighted Territory Goal, their calculation logic and prerequisites for setting them up.
- **[Set Up Weighted Goal Type Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5)**  
    To assign different priorities to activities, set up weighted territory goal type activity plans.
- **[Account Goal Shared Type Activity Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5)**  
    To help sales reps collaborate seamlessly and share activities in a territory, create account goal shared type activity plans.
- **[Set Up Account Goal Shared Type Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5)**  
    To enable sales reps to share activities across a territory, define account goal type activity plans.

## Account Goal Type Activity Plans

Activity plans of type Account Goal are the basic omnichannel plan type.

For this activity plan type, each activity or activity-product combination counts towards a single increment in points for goal attainment.

To associate activity plans of the type Account Goal with a product, do the following.

- Create [Product](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_products_product_types.htm&release=264.0.0&type=5 "Help users to use the Product Hierarchy and the Product Territory Alignment settings by defining products and product types.") records.
- Create a [Provider Activity Goal Measure Product](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measure_products.htm&release=264.0.0&type=5 "Create a highly targeted activity plan that measures performance not just on the activity, but on the specific product being promoted. Link products to individual sales activities that you've defined for each account. Assign a unique weight to each product to strategically prioritize certain items within a weighted goal plan.") record.

## Weighted Territory Goal Type Activity Plan

Learn more about activity plans of type Weighted Territory Goal, their calculation logic and prerequisites for setting them up.

Activity plans of type Weighted Territory Goals helps admins set higher priorities for certain activities so that they carry more weightage and count more towards achieving the sales reps’ goals. Admins can assign weightage in the range of 0.01 to 9.99, to specific activity types or to channel-product combinations. Assigning weightage to activities helps sales reps achieve their goals through a diverse set of activities.

### Calculation Logic for Weighted Goals

With weighted territory goals, the total goal to be attained can be distributed among activities of different weights, with lesser values assigned to activities of greater weights. Weighted territory goals follow this equation to assign weights to activities: (w1 x Activity) + (w2 x Activity) + … = Total Goal

Here's an example of a scenario where the total goal to be attained is 10, which can be attained through three activities: face-to-face meeting, remote meeting, and email. The admin assigns 1.0 to the face-to-face meeting, 0.5 to the remote meeting, and 0.5 to the email meeting. Sales reps can achieve the total goal by any one of the following ways:

- 10 face-to-face meetings (10 x 1.0)
- 20 emails (20 x 0.5)
- 5 face-to-face meetings + 10 remote sessions (5 x 1.0) + (10 x 0.5)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Activity Plan Adjustment Requests are not available for the weighted territory goal type activity plans’ current cycle.

### Prerequisite Configurations

To track weighted goals, make sure the following fields are visible.

- Provider Activity Goal’s Overall Goal, Total Actual Activity Weighted Value, and Total Scheduled Activity Weighted Value fields.
- Provider Activity Goal Measure’s Activity Weight Value, Actual Activity Weighted Value, and Scheduled Activity Weighted Value fields.

For goals associated with products, make sure the following fields are visible.

- Provider Activity Goal Measure Product's Products Weightage.
- Provider Activity Goal Measure’s Scheduled Total Product Activity Weighted Value and Total Actual Product Activity Weighted Value.

In the admin console, make sure the following are enabled.

- In the admin console, in the Activity Plans tile, under Activity Plan settings, make sure the List weighted activity plans in filters checkbox is selected.
- The Activity Plan By Product component is added to the home page or the healthcare professional’s profile page (Account record page), and in the component’s properties, the plan cycle type is set as WeightedTerritoryGoals.

## Set Up Weighted Goal Type Activity Plans

To assign different priorities to activities, set up weighted territory goal type activity plans.

1. Verify that you've created [provider activity measure types](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_measure_type.htm&release=264.0.0&type=5 "Provider activity measure type helps you track activities at a more granular level, down to the specific activity that a field representative performs. Define measure types for various kinds of interactions, such as face-to-face visits, product-related meetings, emails, and any other customer touchpoint that you want to track. These measure types help organizations establish the activities that count towards a representative's goal and monitor their progress.") to track provider engagement activities.
2. [Create a Time Period record](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_time_period.htm&release=264.0.0&type=5 "To help define the duration of an activity plan, configure a Time Period record.") to define the activity plan’s duration.
3. Create [the activity plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5 "Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed.").
4. Create an [Activity Plan Territory record](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_territories.htm&release=264.0.0&type=5 "Connect your strategic activity plans to the territories where sales representatives perform the required activities. Define objectives for a specific territory, cascade performance goals down to the field level, and help provide clear direction to your sales teams. Create Activity Plan Territory records for associating activity plans with territories.") to link the activity plan with a territory.
    
    Make sure that there’s only one weighted territory goal type activity plan in a territory.
5. Create [Provider Activity Goal records](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goals.htm&release=264.0.0&type=5 "Associate an activity plan with individual healthcare accounts and set their high-level performance goals. Define the required targets by breaking down the overall goal into product-specific and non-product-related activities. Establish a baseline to track and populate goal attainment as sales representatives complete their interactions and activities.") and define the overall goal.
6. Create [Provider Activity Goal Measure records](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5 "Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.") to define weights. In Type, select Weighted Goal. Assign a number in Activity Weight Value (for example, 1.0).
7. Optionally, [create Provider Activity Goal Measure Product records](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measure_products.htm&release=264.0.0&type=5 "Create a highly targeted activity plan that measures performance not just on the activity, but on the specific product being promoted. Link products to individual sales activities that you've defined for each account. Assign a unique weight to each product to strategically prioritize certain items within a weighted goal plan.") to define the weightage for specific product and channel combinations.

## Account Goal Shared Type Activity Plan

To help sales reps collaborate seamlessly and share activities in a territory, create account goal shared type activity plans.

Activity plans of type Account Goal Shared enable sales representatives to share and contribute towards a common account goal for multiple territories, boosting team-based provider engagement efforts. For example, if the attainment goal for a healthcare professional’s account is 10, any of the sales representatives from any of the linked territories can be assigned activities that add up to the shared target of 10 goals.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Activity Plan Adjustment Requests are not available for the account goal shared type activity plans’ current cycle.

Where Account Goal Shared Activity Plans Appear

- As a visual progress indicator on the healthcare professional (Account) record.
- In the integrated view for scheduling upcoming activities on the Planner.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Activity Plan By Product component is only available for activity plans of type Account Goal and Weighted Territory Goal. It's not available for activity plans of the type Account Goal Shared.

Web versus Mobile

- Web: Users can see all shared activities across all participating territories.
- Mobile: Users see only activities in the context of their assigned territories.

Prerequisite Configurations

- Verify that sales reps are assigned to territories.

To ensure workload balance and to prevent overattainment of goals, include capped values in your Provider Activity Goal and Provider Activity Goal Measure records.

## Set Up Account Goal Shared Type Activity Plans

To enable sales reps to share activities across a territory, define account goal type activity plans.

1. Verify that you've [created a provider activity measure type](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_measure_type.htm&release=264.0.0&type=5 "Provider activity measure type helps you track activities at a more granular level, down to the specific activity that a field representative performs. Define measure types for various kinds of interactions, such as face-to-face visits, product-related meetings, emails, and any other customer touchpoint that you want to track. These measure types help organizations establish the activities that count towards a representative's goal and monitor their progress.") to track provider engagement activities.
2. Create a [Time Period record](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_time_period.htm&release=264.0.0&type=5 "To help define the duration of an activity plan, configure a Time Period record.") to define the activity plan’s duration.
3. [Create an activity plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5 "Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed."). Set the plan type to Account Goal Shared.
4. Assign [multiple territories to the activity plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_territories.htm&release=264.0.0&type=5 "Connect your strategic activity plans to the territories where sales representatives perform the required activities. Define objectives for a specific territory, cascade performance goals down to the field level, and help provide clear direction to your sales teams. Create Activity Plan Territory records for associating activity plans with territories.").
5. Create the [Provider Activity Goal](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goals.htm&release=264.0.0&type=5 "Associate an activity plan with individual healthcare accounts and set their high-level performance goals. Define the required targets by breaking down the overall goal into product-specific and non-product-related activities. Establish a baseline to track and populate goal attainment as sales representatives complete their interactions and activities.") records for the shared accounts.
6. Create [Provider Activity Goal Measure records](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5 "Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.").