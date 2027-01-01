---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c4b6ced0f1ddea729dd19d95aec0aa584addcf3634dbca5542af266fdae6919
title: Account Utilization Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_account_utilization_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_account_utilization_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 847fca044f92cf1d67aaac27440258eadeb742958e433b0ba5b1ccdaecd39224
description: Help sales reps check in real time whether an account meets the eligibility criteria for event attendance. Configure account-based participation limits to cap the number of events an account can attend in a specific time period. Provide instant notifications based on configurable alert types that block or warn the organizer when the account exceeds their limit. To support fair reporting, the system maintains a log of exceptions by automatically creating Managed Event Participant Discrepancy records.
products:
  - Life Sciences
release: "264"
---
# Account Utilization Limits

Help sales reps check in real time whether an account meets the eligibility criteria for event attendance. Configure account-based participation limits to cap the number of events an account can attend in a specific time period. Provide instant notifications based on configurable alert types that block or warn the organizer when the account exceeds their limit. To support fair reporting, the system maintains a log of exceptions by automatically creating Managed Event Participant Discrepancy records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

When a Managed Event Participant is created, updated, or deleted, Utilization Limit recalculates the utilization of the account and logs discrepancies if needed. Updating a Managed Event recalculates utilization only when a field in the criteria changes, or when the event’s start date and time changes, even if that field is not in the criteria. Moving the event into a different plan period updates the counts on both the old and new plans. Deleting a Managed Event also recalculates utilization, but creating a Managed Event by itself does not.

## How Account Utilization Works

To track the number of events a healthcare professional account has attended versus the total number of events the account is allowed to attend, you must create an activity plan, a provider activity goal, provider activity goal limit, and provider activity goal measures for the account.

Activity plans track interactions between sales reps and healthcare professionals for a specific time period. Admins set activity targets for the sales reps to fulfill through Provider Activity Goal records. The total number of activities that a healthcare professional account can attend in a time period is established through the Provider Activity Goal Limit record’s Activity Limit field. The Provider Activity Goal Measure records store the utilization count via the Total Activity Value field, which represents the total number of events an account has attended, and the Additional Information field, which stores the Managed Event Participant’s IDs.

Configure the criteria for checking the account’s utilization by creating a Provider Activity Measure Type record from the Developer Console. The criteria configuration follows a JSON format that first filters the record, and then puts the participant into a utilization type bucket (actual, committed, and estimated). For more information, see [Considerations for Using Utilization Limits](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_utilization_limits.htm&release=264.0.0&type=5 "Before you get started with utilization limits, find out more about the criteria configuration structure and additional considerations.").

When an account is added to an event, removed from an event, or when the Managed Event Participant record is updated, the system recalculates the account’s utilization count.

If the account’s utilization count is exactly at limit, the account is added to the event as a participant without a warning message.

If the account’s utilization count exceeds the limit, and the Provider Activity Measure Type’s Alert Type is set as Warning, the account is added to the event as a participant but with a warning message, and a Managed Event Participant Discrepancy record is created.

If the account’s utilization count exceeds the limit, and the Provider Activity Measure Type’s Alert Type is set as Error, the account is not added to the event as a participant.

## Batch Jobs

- Share Provider Activity Goals Based on Activity Plan Type: Shares the participant account's provider activity goals with the territories aligned with the account. The goals that are shared must be associated with activity plans of type Event Management Limit. For goals that are associated with other types of activity plans, the job shares the goals in accordance with the sharing setting of the activity plan.

## Prerequisites

As a prerequisite, make sure the following records and configurations are in place.

- To define the time range of the activity plan, first create a [time period](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_time_period.htm&release=264.0.0&type=5 "To help define the duration of an activity plan, configure a Time Period record.") (start and end dates).
- [Create an activity plan](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_plans.htm&release=264.0.0&type=5 "Establish a strategic activity plan to define activity goals for your sales representatives over a specific period. Tailor the plan's structure with flexible goal types, whether for individual accounts, weighted activities, or shared territories. Implement a formal review process with deadlines and thresholds to govern how sales representatives and managers can modify the plan. Give users the flexibility to adjust their goals as needed."), and associate it with the Time Period record. Make sure the activity plan’s type is EventManagementLimit, and the plan is active.
- [Create a provider activity goal](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goals.htm&release=264.0.0&type=5 "Associate an activity plan with individual healthcare accounts and set their high-level performance goals. Define the required targets by breaking down the overall goal into product-specific and non-product-related activities. Establish a baseline to track and populate goal attainment as sales representatives complete their interactions and activities.") to link the account to the activity plan.
- Create [event management participant type role mappings](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_setup.htm&release=264.0.0&type=5 "Set up the foundations of event participation by defining managed event types and custom participant types and roles aligned to your organization’s needs. To control which roles are available for each participant type within a specific event type, map the participant type to the participant role.").
- Make sure the following trigger handlers are active. See [Manage Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_manage.htm&release=264.0.0&type=5 "View all Life Sciences Customer Engagement trigger handlers in one place, and turn them on or off.").
    - MngEventAcctUtilLmtsHandler
    - MngEventPartAcctUtilLmtsHandler

## Next Steps

After creating the [provider activity measure type](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_check_account_utilization_provider_activity_measure_types.htm&release=264.0.0&type=5 "To evaluate an account's utilization count, configure a provider activity measure type for the Managed Event Participant activity object. Use the criteria JSON to set the filter criteria and sort records into different utilization buckets. Choose how you want the system to handle accounts that are at limit or exceed limit by specifying the alert type. You must follow the JSON structure in the sample code."), make sure you create provider activity goal measures and provider activity goal limits.

- [Create a provider activity goal measure](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5 "Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.") for the account. This record stores the current utilization count.
- [Create a provider activity goal limit](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_create_provider_activity_goal_limit.htm&release=264.0.0&type=5 "Create the provider activity goal limit, associated with the goal measure. Set the monetary limit that is used by the account across all the events an account is associated with.") for the account. This record stores the numeric cap for the account.

- **[Considerations for Using Utilization Limits](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_utilization_limits.htm&release=264.0.0&type=5)**  
    Before you get started with utilization limits, find out more about the criteria configuration structure and additional considerations.
- **[Check Account Utilization by Configuring Provider Activity Measure Types](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_check_account_utilization_provider_activity_measure_types.htm&release=264.0.0&type=5)**  
    To evaluate an account's utilization count, configure a provider activity measure type for the Managed Event Participant activity object. Use the criteria JSON to set the filter criteria and sort records into different utilization buckets. Choose how you want the system to handle accounts that are at limit or exceed limit by specifying the alert type. You must follow the JSON structure in the sample code.
- **[Check Account Utilization By Running a Batch Job](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_check_account_utilization_running_batch_job.htm&release=264.0.0&type=5)**  
    To calculate the utilization count of a large number of accounts in one go, run the Recalculate Account Utilization Count batch job.