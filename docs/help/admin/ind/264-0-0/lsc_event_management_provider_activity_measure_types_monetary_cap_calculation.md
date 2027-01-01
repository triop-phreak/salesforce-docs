---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b3b4f697465ae1ac1fb053597aacf281370439e0718eb45bc0d280dde280e7e
title: Monetary Cap Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_provider_activity_measure_types_monetary_cap_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_provider_activity_measure_types_monetary_cap_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d203dee21b0aba658d9b7a6bc16add1beeb78a5a1096ed6e77628a89b52ab78
description: Set up provider activity measure types to track monetary cap calculations.
products:
  - Life Sciences
release: "264"
---
# Monetary Cap Setup

Set up provider activity measure types to track monetary cap calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Calculate Caps for Actual Expenses by Using the Original JSON Structure

Configure Provider Activity Measure Type records to calculate the monetary cap for actual expenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d88720e95">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88720e95 ">To create Provider Activity Measure Type records:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88720e95 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

Prerequisites

- [Create an activity plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5 "Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed.") of type Event Management Limit, with a defined [time period](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_time_period.htm&release=264.0.0&type=5 "To help define the duration of an activity plan, configure a Time Period record."). The plan should be active.
- [Create a provider activity goal](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goals.htm&release=264.0.0&type=5 "Associate an activity plan with individual healthcare accounts and set their high-level performance goals. Define the required targets by breaking down the overall goal into product-specific and non-product-related activities. Establish a baseline to track and populate goal attainment as sales representatives complete their interactions and activities.") for an account added to the territory model. Associate the goal with the activity plan.

1. From the top-right corner of the page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png) and then select **Developer Console**.
2. Select **Debug**, and then select **Open Execute Anonymous Window**.
3. In the Enter Apex Code window, enter the sample code to create Provider Activity Measure Type records for Actual Expenses. Use the following code as an example to add your configuration.
    
    ```json
    ProviderActivityMeasureType pamt = new ProviderActivityMeasureType(
    DeveloperName='PAMTMonetaryCaps',
    MasterLabel='PAMTMonetaryCaps',
    Category='MonetaryCapLimit',
    IsActive=true,
    ActivityObject='ExpenseParticipant',
    Criteria='{"contextCondition":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Draft;Completed"}]},"utilizationTypes":{"estimated":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Draft;Completed"}]},"committed":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Draft;Completed"}]},"actual":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Draft;Completed"}]}}}',
    AlertType='Warning'
    );
    
    insert pamt;
    ```
4. Click **Execute**.
5. Similarly, create metadata configurations for the block scenario, with the same details and JSON structure. Add a unique developer name and master label, and select the alert type as Error.

Next, [create provider activity goal measures](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5 "Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform."), associated with the provider activity goal, of type Event Management Limit. Add the provider activity measure type created for the monetary cap block scenario.

## Calculate Caps by Using the Enhanced JSON Structure

Set up monetary caps for actual, estimated, committed, and total expenses. Configure provider activity measure types by using the enhanced JSON format.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d88720e254">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88720e254 ">To create Provider Activity Measure Type records:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88720e254 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

Prerequisites

- [Create an activity plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5 "Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed.") of type Event Management Limit, with a defined [time period](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_time_period.htm&release=264.0.0&type=5 "To help define the duration of an activity plan, configure a Time Period record."). The plan should be active.
- [Create a provider activity goal](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goals.htm&release=264.0.0&type=5 "Associate an activity plan with individual healthcare accounts and set their high-level performance goals. Define the required targets by breaking down the overall goal into product-specific and non-product-related activities. Establish a baseline to track and populate goal attainment as sales representatives complete their interactions and activities.") for an account added to the territory model. Associate the goal with the activity plan.

1. From the top-right corner of the page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png) and then select **Developer Console**.
2. Select **Debug**, and then select **Open Execute Anonymous Window**.
3. In the Enter Apex Code window, enter the sample code to create Provider Activity Measure Type records for Actual Expenses. Use the following code as an example to add your configuration.
    
    ```json
    ProviderActivityMeasureType pamt = new ProviderActivityMeasureType(
    DeveloperName='PAMTMonetaryCaps2',
    MasterLabel='PAMTMonetaryCaps2',
    Category='MonetaryCapLimit',
    IsActive=true,
    ActivityObject='EventManagementExpenses',
    Criteria='{"version":2,"ExpenseParticipant":{"contextCondition":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Draft;Approved;Closed"}]},"expenseBuckets":{"actual":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Closed"}]},"committed":{"conditions":[{"field":"MngEvent.Status","operator":"Equals","value":"Approved"}]}}},"EstimatedExpensePtcpAlloc":{"contextCondition":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Draft;Approved"}]},"expenseBuckets":{"estimated":{"conditions":[{"field":"MngEvent.Status","operator":"Equals","value":"Draft"}]},"committed":{"conditions":[{"field":"MngEvent.Status","operator":"Equals","value":"Approved"}]}}},"MngEventParticipant":{"contextCondition":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Draft;Approved"}]}}}',
    AlertType='Warning'
    );
    
    insert pamt;
    ```
4. Click **Execute**.
5. Similarly, create metadata configurations for the block scenario, with the same details and JSON structure. Add a unique developer name and and master label, and select the alert type as Error.

Next, [create provider activity goal measures](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5 "Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform."), associated with the provider activity goal, of type Event Management Limit. Add the provider activity measure type created for the monetary cap block scenario.