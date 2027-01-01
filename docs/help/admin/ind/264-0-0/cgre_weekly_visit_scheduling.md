---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 600fa8c80f3d9e52a7724a249990a63f0f481a747bbdd09b1934d91ea8b34d7a
title: Weekly Visit Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_weekly_visit_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_weekly_visit_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d74e74453acd662c9d6dd0543bbac6a93c8c5b87a9a9c73ce2b7490236c9d4f3
description: Automatic visit planning turns a schedule into a week of visits for each merchandiser. See how a fictional company decides who visits which store, when, and how often.
products:
  - Consumer Goods
release: "264"
---
# Weekly Visit Scheduling

Automatic visit planning turns a schedule into a week of visits for each merchandiser. See how a fictional company decides who visits which store, when, and how often.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

This help topic is part of an example that sets up weekly shelf-compliance visits for Alpine Group, a fictional consumer goods company. Alpine has a visit specification that carries its in-store activities.

In this step, Alpine defines who visits which Northern Trail Outfitters (NTO) store and when, so that Salesforce generates each week's visits automatically.

An account visit schedule plan defines the pattern for one store. When Alpine's sales manager generates visits, Salesforce reads the plans, finds the correct merchandiser for each store, and creates the visits.

## Who Visits Which Store

An internal organization unit user record links each merchandiser to Alpine Group US. Alpine assigns merchandisers to territories, and each territory includes the stores that the merchandiser covers. The territory assignments produce account team member periods, which tell Salesforce who covers each store, and when.

Salesforce creates a visit for a merchandiser only if that person's account team role matches the business function on the schedule plan and the period includes the visit date. Alpine gives the team role and the schedule plans the same value, Sales.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note Whenever territory assignments change, Alpine materializes the account team member periods again. Alpine schedules the materializeAccountTeamMemberPeriods operation to run regularly, so that the periods reflect the changes.

Alpine selects the value Sales for both Business Function and Role in Territory. This choice is separate from the Mobility User Guidance Type on the visit specification, which Alpine sets to Merchandizing.

## When and How Often

To define the visit week, Alpine sets the Calendar Week Start Day and the Calendar Year Start Week on the Alpine Group US unit. A merchandiser's operating hours decide the working days. If the planned day isn't a working day, Salesforce creates the visit as Unscheduled.

Alpine creates one schedule plan for each store:

NTO Riverside

Mondays at 9:00 AM, for 90 minutes, weekly

NTO Elm Street

Wednesdays at 10:00 AM, for 60 minutes, weekly

Both plans use a Visit Interval of 1 and a Visit Interval Unit of Weeks. The Scheduling Mode field has three values: Start Week, Start Week Year, and Last Visit and Frequency. Alpine uses Start Week with a Schedule Start Week of 1, so the first visit falls in the first week of the plan.

If a specification has no active schedule plan on the selected date, Salesforce doesn't generate any visits.

## Generate the Visits

Alpine's sales manager generates visits each week by using the Plan for Accounts option. The manager selects the visit specification and a date, and Salesforce plans visits for the week that includes that date. The manager then reviews the assignments of merchandisers to stores before saving. Merchandisers can use Plan for Self to plan their own visits.

Plan the week ahead of time. Visit planning is available for the current week, the next week, or any future week. A single run creates up to 200 visits. If the selection results in more than 200 visits, Salesforce doesn't create any. To avoid duplicates, Salesforce skips a visit that exists for the same day, user, specification, and store.

![Review User-Account Assignments step of Generate Visits, with NTO Riverside and NTO Elm Street both assigned to the same merchandiser before saving](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/store_visit_05_review_user_account_assignments.png)

## Visits That Aren't on the Schedule

Alpine uses the weekly schedule for regular visits. Other methods cover everything else:

Manual visits

Create a one-off visit for a specific store and merchandiser.

Assessment-based planning

Plan visits for accounts that have non-standard assessment tasks assigned to them. The mobile app calls these job lists.

Trip list planning

Plan visits in the sequence that a daily or weekly trip list defines.

## Required Records

Alpine needs these records before it generates visits.

  
| Record | Alpine's Values | Why It's Required |
| --- | --- | --- |
| Trade Internal Organization Unit | Alpine Group US, with the Calendar Week Start Day and the Calendar Year Start Week set to match Alpine's calendar | Defines the visit week |
| Internal Organization Unit User | One for each merchandiser, with the Retail User role, a default unit, and operating hours for working days | Links each merchandiser to the unit and defines working days |
| Account Internal Organization Unit and Account Role | NTO Riverside and NTO Elm Street, each linked to Alpine Group US, with the Retail Store role | Includes the store in visit planning |
| Account Team Member Period | One for each merchandiser and store, with the Sales role and dates that cover the visit date | Tells Salesforce who covers each store |
| Account Visit Schedule Plan | One for each store: the store, the Weekly Shelf Check specification, the Sales business function, the planned day and start time, the duration, a weekly interval, the Start Week scheduling mode, and 2027 dates | Defines when each store is visited, and by whom |
| Location | One location named Default Location, with no internal organization unit | Every visit needs a place. Automatic visit planning uses this placeholder location for each visit it generates. |

## Steps in the Example

Previous: [Visit Specification Design](https://help.salesforce.com/s/articleView?id=ind.cgre_visit_specification_design.htm&release=264.0.0&type=5 "A visit specification decides which checks appear at a visit and when it applies. See how a fictional company sets up one specification for all its Northern Trail Outfitters visits.")

Next: [Visit Execution and Exception Review](https://help.salesforce.com/s/articleView?id=ind.cgre_visit_execution_and_exception_review.htm&release=264.0.0&type=5 "The shelf check that Alpine designed now appears at planned visits. See how a merchandiser answers it, and how the visit summary counts the answers that differ from their targets.")

## Learn More

- [Automatic Visit Planning](https://help.salesforce.com/s/articleView?id=ind.cgre_automatic_visit_planning.htm&release=264.0.0&type=5 "A planning algorithm generates visits from the Account Visit Schedule Plan (AVSP) of a visit specification.")
- [Create Visits](https://help.salesforce.com/s/articleView?id=ind.cgre_create_visits.htm&release=264.0.0&type=5 "A visit is an act where a field rep goes to a retail store and performs certain tasks. You can also plan your visits in the mobile app.")
- [Set Up Territories and Account Team Assignments](https://help.salesforce.com/s/articleView?id=ind.cgre_set_up_territories_and_account_team_assignments.htm&release=264.0.0&type=5 "Use Enterprise Territory Management to organize sales coverage and assign users and accounts to territories.")