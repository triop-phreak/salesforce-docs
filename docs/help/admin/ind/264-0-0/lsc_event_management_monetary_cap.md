---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a89f41c059f743bb9cfe877bad0b448ebeeafc9e3ec334556f752ccfe7572932
title: Monetary Cap
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_monetary_cap.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84c618657d054968c0d616857919c7a72cad73d96284fa607fadf25e171724a0
description: Track event expenses and compare the total against an account's spending limit to determine whether the account can be added to the event. Monetary caps are account-level restrictions that limit the expense amounts that are allocated to a healthcare professional account across the events they're added to, for specific expense categories and for a specific period of time. These restrictions apply when an event organizer allocates actual or estimated costs to a participant, and when they add an attendee or expert to an event.
products:
  - Life Sciences
release: "264"
---
# Monetary Cap

Track event expenses and compare the total against an account's spending limit to determine whether the account can be added to the event. Monetary caps are account-level restrictions that limit the expense amounts that are allocated to a healthcare professional account across the events they're added to, for specific expense categories and for a specific period of time. These restrictions apply when an event organizer allocates actual or estimated costs to a participant, and when they add an attendee or expert to an event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## How Monetary Cap Works

Monetary caps represent the spending ceiling for each participant account. Before event organizers add a participant to an event, the system automatically checks whether the account has already reached its spending limit. Based on the provider activity measure type configured, the system either allows the addition with a warning, or blocks the addition entirely. The account spending limit is stored in the Provider Activity Goal Limit record. Monetary Cap adds up the relevant expenses for an event, and compares the total to the account's limit.

The expense amounts that Monetary Cap calculates are grouped into three buckets:

- Estimated expenses: The amount of money that’s projected to be spent for one or more activities in an event.
- Committed expenses: The amount of money that’s approved for one or more activities in an event.
- Actual expenses: The amount of money that’s already expensed for one or more activities in an event.

For an event that isn't concluded, the running total is the greater of actual expenses and estimated plus committed expenses. For a concluded event, only actual expenses count. The Concluded Event Status setting in Admin Console determines this classification; it isn't tied to a particular label such as Closed.

Whenever an attendee or expert is added to an event, or an allocation for actual or estimated expense is created, updated, or deleted, the system automatically recalculates the cap total and checks it against that limit. Only expenses whose type is marked Included in Cap count toward the limit.

When a limit is breached, the system responds in one of two ways, depending on how the cap is configured:

- Error: The action is blocked, with an error message, preventing the participant from being added or the expense from being recorded.
- Warn: The action is allowed, but a Managed Event Participant Discrepancy record is created with a warning message.

Actual expenses are stored in the parent Expense record, while expenses allocated to individual participants are stored in the child Expense Participant records.

Estimated expenses are stored in the parent Estimated Expenses record, while expenses allocated to individual participants are stored in the child Estimated Expense Participant Allocation records.

## Prerequisites

- Activate the monetary cap trigger handlers.
- Configure Lightning App Builder components. For more information, see [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US).
    - Utilization Tracker Lightning App Builder component: Shows all the active monetary caps related to a participant's account. Add this component to the Account record page.
    - lscRecordUpdateValidationNotifier component: Provides notifications when an account reaches or exceeds the monetary limits. Add this component to the Managed Event and Managed Event Participant record pages.

## Calculation of Total Expense

The total depends on whether the event's status is included in the Concluded Event Status setting.

 
| Classification | Calculation |
| --- | --- |
| Status is included: , that is, the event has concluded | Total = Actual |
| Status isn't included, that is, the event has not concluded | Total = MAX(Actual, Estimated + Committed) |

Every status that's not in the the configured concluded list uses the second calculation, not only the Draft state. Review [Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.") after adding or changing event lifecycle statuses.

The cap data is stored in the provider activity goal measure’s additional information field in JSON format and is rolled up into Committed Expense Amount, Actual Expense Amount, Estimated Expense Amount, and Total Expense Amount fields.

The following code is an example of a monetary cap.

```java

{"1POXJOO0000002L4AU":{"isFinalValue":true,"isFinal":true,"estimatedMap":
{},"estimated":{},"committedMap":{},"committed": {},"actualMap":
{"1Z6XJ0000000iAjOAI":{"rate": 1.0,"amount":200.0},"1Z6XJ00000001970AA":
{"rate":1.0,"amount": 100.0}},"actual":{"1Z6XJ0000000iAjOAI":
{"rate": 1.0,"amount":200.0},"1Z6XJ00000001970AA":
{"rate": 1.0, "amount":100.077}}}}
```

Monetary cap calculations continue throughout the event lifecycle. The Concluded Event Status setting determines which calculation applies. Keep the setting aligned with your configured workflow, including any cancellation or custom completion statuses. The conversion rates are automatically updated based on the currency.

## Trigger Handlers

Make sure the following trigger handlers are active. See [Manage Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_manage.htm&release=264.0.0&type=5 "View all Life Sciences Customer Engagement trigger handlers in one place, and turn them on or off.").

- ExpenseParticipantMonetaryCapsHandler
    - When expense participants are created, the handler recalculates the monetary cap utilization of the associated Provider Activity Goal Measure record. It blocks negative amounts from being allocated.
    - When an expense participant’s amount is updated, the handler recalculates cap totals based on the new amount. If the monetary cap’s Alert Type is set up as Error, the handler blocks amount increases that would push the total over the cap. If the Alert Type is Warn, even if the monetary limit is exceeded, the handler allows the amount to increase. Decreases are always allowed without restriction — even if the current total is already over the cap — because they reduce utilization. Changes to any field other than amount trigger no recalculation at all.
    - When an expense participant is deleted, the handler recalculates cap totals to remove the deleted amount. Deletions are always allowed because removing a participant always reduces the cap total.
- MngEventPartMonetaryCapsHandler
    - When a new participant is being added to an event, the handler checks whether that provider’s spending cap has already been reached. If the monetary cap is set up with Alert Type as Error, the handler restricts the addition. If the monetary cap is set up with Alert Type as Warn, the handler allows it but with a warning.
    - By default, the handler blocks all participant changes. The change is allowed only during an account merge or a write-in a reconciliation scenario, in which case the handler recalculates caps for both the old and new participant. If an account is swapped with a user, the monetary cap is reduced only for the account. During a mobile sync, the handler does not block the addition — instead, it marks a discrepancy for the participant.
- MngEventMonetaryCapsHandler
    - If the managed event status is updated, the trigger handler recalculates the monetary cap limit for all the participants. If the status is not one of the qualifying statuses (such as, draft or closed), the handler removes the expense entry and the event is no longer tracked.
    - If the managed event start date is updated to outside the associated activity plan’s time period, the handler removes the expense entry. If the event dates are within the activity plan time period, the handler recalculates the expense based on the new time period.
    - If the managed event is deleted, the handler removes all the related contributions from the monetary cap limit.
- ExpenseMonetaryCapsHandler
    - If the expense date is updated, the handler recalculates cap totals based on the new date. If the new date falls outside a configured time window, the expense no longer counts toward the cap.
    - If any of the controlling fields defined in the ProviderActivityMeasureType’s Criteria JSON is updated but still meets the criteria, the handler recalculates the cap. If any of the controlling fields defined in the ProviderActivityMeasureType’s Criteria JSON is updated but fails to meet the criteria, the handler removes the contribution from the cap total.
    - If an expense that’s marked as Included in Cap is deleted, the handler recalculates the expense and removes the expense’s entry. Only expenses whose type is marked as Included in Cap are counted.
- EstimatedExpenseMonetaryCapsHandler
    - When an estimated expense is updated, the handler monitors the fields that are referenced in the provider activity goal measure’s criteria configuration. If any of those change, it recalculates monetary cap utilization for all child Estimated Expense Participant Allocation records.
    - When an estimated expense is deleted, it recalculates in delete context so that those child allocations’ contribution is removed from the cap totals.
    - It does not run on insert (no child allocations yet) and does not block or validate — it only recalculates. The EstExpensePtcpAllocMonetaryCapsHandler runs when allocations are added or changed.
- EstExpensePtcpAllocMonetaryCapsHandler
    - When an Estimated Expense Participation Allocation record is inserted or updated, the handler rejects negative amounts, then checks whether the allocation would push the provider past their monetary cap. With Alert Type as Error, it blocks the estimated expense allocation; with Alert Type as Warning, it allows the estimated expense allocation and stamps a discrepancy. It then recalculates the monetary cap on Provider Activity Goal Measure record.
    - When an allocation is deleted, the handler recalculates caps in delete context so that amount is removed from the estimated totals.
    - For mobile sync transactions that would exceed the cap, the handler does not block the record; it creates a discrepancy and still recalculates for all records.

**Immutability Handlers**

Three immutability handlers block users from changing the participant in Expense Participant, Managed Event Participant, and EstimatedExpense Participant Allocation records, thereby preventing monetary caps from being bypassed.

- MngEventParticipantImmutabilityHandler
    - Stops reassigning a participant between accounts after creation.
    - After a managed event participant is created, the Participant field (Account or Expert lookup) can’t be changed on update.
    - The exceptions to this handler are the Account Merge scenarios, where the system re-parents the participant, and write-in conversions, where the write-in attendees are reconciled and converted to attendee or non-profiled attendees.
- ExpenseParticipantImmutabilityHandler
    - Stops moving an expense between accounts after creation.
    - After an expense participant is created, the Participant field (Account or Contact lookup) can’t be changed on update.
    - There are no exceptions to this handler. Account Merge isn’t affected because the account is updated in the Managed Event Participant record, and this change is automatically reflected in the Expense Participant record.
- EstimatedExpPtcpAllocImmutabilityHandler
    - Stops moving an estimated allocation between participants after creation.
    - After an estimated expense allocation is created, the Participant field (lookup to MngEventParticipant) can’t be changed on update.
    - There are no exceptions to this handler. Account Merge re-parents the parent MngEventParticipant, but doesn’t change the Estimated Expense Participant Allocation’s Participant field directly, so the merge is unaffected.

## Batch Jobs

- Calculate Expenses Against Monetary Caps: When data is uploaded in bulk and when the trigger handlers are not active, the batch job recalculates the actual and estimated expenses based on the latest account data. Multicurrency calculation must be enabled for the job to run. If there are no expense participants and estimated expense participant allocations, the monetary cap amounts reset to zero. If only expense participants are missing but estimated expense participant allocations exist, the monetary cap amounts consider the leftover estimated amounts. The Managed Event Participant Discrepancy records are added or deleted based on the data that the job finds at the time of run.
- Share Provider Activity Goals Based on Activity Plan Type: Shares provider activity goals that are associated with activity plans of type Event Management Limit with the territories aligned with an account. For goals that are associated with other types of activity plans, the job shares the goals in accordance with the sharing setting of the activity plan.

## Offline Mobile Sync

Monetary Caps handles offline monetary cap violations in the mobile based on the latest sync configurations.

On the web, when the sales rep attempts to add a participant who has exceeded the monetary cap limit, the system blocks the action.

On the mobile, when the sales rep attempts the same action while offline, the system allows or blocks the action based on the latest configuration synced on the mobile device. When an addition made offline despite an exceeded limit syncs with the web, the system doesn't reject it — the addition is allowed, and a Managed Event Participant Discrepancy record is created.

- **[Prepare to Configure Monetary Caps](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap_setup.htm&release=264.0.0&type=5)**  
    Set up the records and configurations required to activate monetary caps, including activity plans, provider activity goals, and measure types with block and warn criteria.
- **[Monetary Cap Setup](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_provider_activity_measure_types_monetary_cap_calculation.htm&release=264.0.0&type=5)**  
    Set up provider activity measure types to track monetary cap calculations.
- **[Create a Provider Activity Goal Limit](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_create_provider_activity_goal_limit.htm&release=264.0.0&type=5)**  
    Create the provider activity goal limit, associated with the goal measure. Set the monetary limit that is used by the account across all the events an account is associated with.
- **[Activity Plan Record Sharing Rules](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_activity_plan_record_sharing_rules.htm&release=264.0.0&type=5)**  
    Learn more about how activity plans are shared with users, such as the event organizer.
- **[Monetary Cap Account Merge](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap_account_merge.htm&release=264.0.0&type=5)**  
    Account Merge processes duplicate accounts that represent the same healthcare professionals by consolidating data into the winning account, and deleting the loser account. Find out about how Event Management uses the Account Merge functionality to calculate monetary limits for participants with overlapping cap data.