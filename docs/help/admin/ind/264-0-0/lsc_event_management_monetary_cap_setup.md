---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f9a8da7467f3794963d767ec6cb3df64d21c48538b8bbd32d41ccd75da82e48
title: Prepare to Configure Monetary Caps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_monetary_cap_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3ca46b355bcf1b60562752c983407fd00bcc9780d26781d56c698477874d4c6
description: Set up the records and configurations required to activate monetary caps, including activity plans, provider activity goals, and measure types with block and warn criteria.
products:
  - Life Sciences
release: "264"
---
# Prepare to Configure Monetary Caps

Set up the records and configurations required to activate monetary caps, including activity plans, provider activity goals, and measure types with block and warn criteria.

## Prerequisites

- In the Concluded Event Status configuration in the Event Management org-level settings, add every status value that your process treats as concluded. All other values indicate that the event is not concluded. The setting determines when the cap calculation uses actual expenses alone; the label Closed or Completed doesn't independently select this calculation. See [Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.").
- Create a territory in the territory hierarchy. Add a user (sales rep) to the territory, and assign an account, representing the participant, to the territory. For more information, see [Set Up Sales Territories for Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Turn on the Sales Territories feature. Create a territory type, create a territory model,and create a hierarchy of territories as you build the territory model. Activate the territory model, and then assign users to territories. Territory assignment determines which records field users can access in the Life Sciences Cloud mobile app.")
- Create an Expense Type record. Make sure the Expense Availability Type is Managed Event, and the start date and the end date of the expense type fall within the time period of the activity plan. Select the Included in Cap checkbox. For more information, see [Expense Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_expense_management.htm&release=264.0.0&type=5 "Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.").
- Create a parent Estimated Expense record, and child Estimated Expense Participant Allocation records. For more information, see [Post-Approval Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_approval_tasks.htm&release=264.0.0&type=5 "After your manager approves your plan, add the estimated expense for the event and finalize the logistics provider. Then, send out invites to attendees. Monitor their responses and update their record statuses accordingly.").

## Criteria Configuration Structure for Monetary Limit

Provide real-time validations of an account's expenses versus its defined limits by configuring provider activity measure types. Specify when an expense (expense participant or estimated expense participant allocation) counts towards the actual or estimated buckets. Use the specified JSON structure to define high-level record filtering conditions, and then classify the record into expense types. Choose how you want the system to respond to limit breaches by configuring the alert type as Warning (allow the action but flag the discrepancy) or Error (block the action).

You can configure the Provider Activity Measure Type’s criteria configuration in two formats: the older format for the Expense Participant object (version 1) and the enhanced format for Event Management Expense enum (version 2), which includes Expense Participant, Estimated Expense Participant Allocation and Managed Event Participant objects. The context condition's relationship path can reference up to 5 levels from the root object.

**Older Criteria JSON Configuration**

- The older JSON format is applicable only for monetary cap calculation of actual expenses.
- The provider activity measure type's activity object is Expense Participant.
- The provider activity measure type's criteria uses a JSON structure that has two sections—context criteria, which contains high-level filter conditions, and utilization types, which categorizes the expense into buckets.
- The utilization conditions you add for the estimated and committed buckets are not taken into account, and the system only categorizes the expense into the actual bucket.
- Operators must be in Pascal case (Equals, In, NotEquals, NotIn)
- There are no versions in the older format.
- In version 1, the JSON checks only for expenses. But the system must verify whether a participant has hit the monetary cap when the sales rep tries to add them to an event. The system carries out the evaluation via internal checks. In version 2, the configuration supports an explicit contextCondition evaluation on a participant block.

```json

{
    "contextCondition": {
      "conditions": [
        {"field": "MngEvent.Status", "operator": "In", "value": "Draft;Approved;Closed"}
      ]
    },
    "utilizationTypes": {
      "estimated": {
        "conditions": [{"field": "MngEvent.Status", "operator": "Equals", "value": "Draft"}]
      },
      "committed": {
        "conditions": [{"field": "MngEvent.Status", "operator": "Equals", "value": "Approved"}]
      },
      "actual": {
        "conditions": [{"field": "MngEvent.Status", "operator": "Equals", "value": "Closed"}]
      }
    }
  }
```

**Enhanced Criteria JSON Configuration**

- The enhanced JSON format helps calculate monetary caps for both actual expenses and estimated and committed expenses.
- In the newer format, the Activity Object is Event Management Expenses, which is a categorization, rather than a Salesforce object.
- Since there is no object in the newer format, users have to specify the version (version 2).
- The JSON structure has three nodes for the Expense Participant, Estimated Expense Participant Allocation, and Managed Event Participant objects.
- Within the Expense Participant and the Estimated Expense Participant Allocation nodes, the structure has two sections—the context condition and the expense bucket. The context condition sets the filter criteria, while the expense bucket determines whether the expense falls into the estimated bucket, the committed bucket, or the actual bucket.
- The JSON structure for the Managed Event Participant node contains the context condition section that decides whether the monetary cap check runs when the event organizer tries to add a participant as an attendee or an expert to an event. If the condition matches and the account is already over the limit, the action is blocked or allowed with a warning. If the condition doesn’t match, the cap check doesn’t apply for that action.

```json

{
    "version": 2,
    "ExpenseParticipant": {
      "contextCondition": {
        "conditions": [
          {"field": "MngEvent.Status", "operator": "In", "value": "Draft;Approved;Closed"}
        ]
      },
      "expenseBuckets": {
        "actual": {
          "conditions": [{"field": "MngEvent.Status", "operator": "In", "value": "Closed"}]
        },
        "committed": {
          "conditions": [{"field": "MngEvent.Status", "operator": "Equals", "value": "Approved"}]
        }
      }
    },
    "EstimatedExpensePtcpAlloc": {
      "contextCondition": {
        "conditions": [
          {"field": "MngEvent.Status", "operator": "In", "value": "Draft;Approved"}
        ]
      },
      "expenseBuckets": {
        "estimated": {
          "conditions": [{"field": "MngEvent.Status", "operator": "Equals", "value": "Draft"}]
        },
        "committed": {
          "conditions": [{"field": "MngEvent.Status", "operator": "Equals", "value": "Approved"}]
        }
      }
    },
    "MngEventParticipant": {
      "contextCondition": {
        "conditions": [
          {"field": "MngEvent.Status", "operator": "In", "value": "Draft;Approved"}
        ]
      }
    }
  }
```

**Criteria JSON Validations**

- If you select Expense Participant as the activity object, you must specify the older structure. Similarly, if you select Event Management Expenses as the activity object, you must specify the newer structure.
- If you select Expense Participant as the activity object and specify version 2 in the JSON structure or use the newer JSON structure, the record will not be saved.
- You can use the older format to calculate actual expenses, without adding a version.
- In version 1, you must add a section for context condition, utilization types, and at least one bucket for actual. The field in the context condition must be valid.
- If you select Event Management Expenses as the Activity Object, you must specify version 2.
- Operators must be in Pascal case (Equals, In, NotEquals, NotIn). Lowercase or other forms fail silently or throw errors.
- In both version 1 and version 2, you must specify the Provider Activity Measure Type's Category as MonetaryCapLimit.
- In both version 1 and version 2, the field in the field path must be in the object whose section it is in.
- In version 1, the field in the field path must be valid and must be in the Expense Participant object.
- In version 2, the field in the field path must be valid and must be in the object whose section it is in (Expense Participant, Estimated Expense Participant Allocation, and Managed Event Participant).

## Monetary Cap Enforcement Behavior

- (Version 1 and 2) Actual expense operations aren’t blocked when they’re over the cap; the amounts still update and a discrepancy is stamped.
- (Version 2) Estimated allocations are blocked when over the cap (Error); the record is not created.
- (Version 1 and 2) If context conditions don’t match, the expense is not counted toward the cap.
- (Version 1 and 2) For the participant cap, Error blocks insert; Warning allows create and stamps a warn discrepancy.
- (Version 1 and 2) Actual expenses and estimated expense allocations with IsIncludedInCap = false are not considered for monetary cap calculation.
- (Version 2) If the configuration has no Managed Event Participant node, participants are not blocked even when over the limit.
- (Version 1 and 2) If multiple provider activity measure types apply (block and warning), block takes precedence.
- (Version 1 and 2) A closed event drops estimates from the total calculation.
- (Version 2) If the event’s date and time changes or if the event's status changes , the MngEventMonetaryCapsHandler trigger handler recalculates the monetary caps. The Concluded Event Status setting determines whether the updated status is concluded and which total expense calculation applies.
- (Version 2) Deleting an Expense Participant record or an Estimated Expense Participant Allocation record triggers recalculation and reduces the related amounts.

## Setup Tasks (Sales Rep)

For monetary caps to work, the sales rep must set up the basic event management records.

- Create a managed event. Make sure the start date and the end date of the managed event fall within the activity plan’s time period.
- Create a managed event participant for the account aligned to the territory.