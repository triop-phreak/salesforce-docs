---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a384c440428246bb695f77e9f7a16a546c079c523f34c787d9487e2a1d1863b
title: Visit Specification Design
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_visit_specification_design.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_visit_specification_design.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ac0af351ef1b4dbcb88911b2dff519bf36488159cb1571cd20ea9b5b2f518b6
description: A visit specification decides which checks appear at a visit and when it applies. See how a fictional company sets up one specification for all its Northern Trail Outfitters visits.
products:
  - Consumer Goods
release: "264"
---
# Visit Specification Design

A visit specification decides which checks appear at a visit and when it applies. See how a fictional company sets up one specification for all its Northern Trail Outfitters visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note This help topic is part of an example that sets up weekly shelf-compliance visits for Alpine Group, a fictional consumer goods company. Alpine has designed its shelf check and now needs it to appear at Northern Trail Outfitters (NTO) visits. A visit specification makes that connection.

The visit specification is the link between the in-store activities and the visits. Every visit, whether it's generated or created by hand, uses one.

## What a Visit Specification Controls

A visit specification controls three settings:

- Which activities and questions appear
- How the visit is described
- Whether visits can overlap

A specification also has a validity period. A specification applies when the visit date falls between its Valid From and Valid To dates.

![Details tab of the Weekly Shelf Check visit specification, with Valid From 1/1/2027 and Valid To 12/31/2027](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/store_visit_04_visit_specification.png)

## One Specification or Many

Alpine creates one specification, Weekly Shelf Check, for all its NTO visits, because every store gets the same check. With separate specifications, different kinds of visits carry different activities. Some companies have one specification for sales visits and another for delivery visits, or one for large-format stores and another for convenience stores. Each specification has its own activities, default duration, validity period, and overlap rule.

Alpine adds specifications only when a group of stores needs different activities or a different overlap rule.

The link sits on the assessment task definition, so one specification can carry several definitions. When Alpine adds a second check later, it links the new definition to the same specification.

## How the Check Reaches a Visit

When Alpine generates visits, each visit uses the Weekly Shelf Check specification but has no assessment task yet. Salesforce creates the assessment task when the merchandiser saves the first answer. The task is the shelf check for that one visit. It saves the assessment task definition, the specification, the store, and the merchandiser, and it holds the merchandiser's answers.

A visit that's opened but has no saved answers has no assessment task.

## Required Records

  
| Record | Alpine's Values | Why It's Required |
| --- | --- | --- |
| Visit Specification | Weekly Shelf Check, in Alpine Group US. Usage Type Retail, Visit Category Merchandising, Mobility User Guidance Type Merchandizing, Default Duration 60 minutes. Valid January 1 through December 31, 2027 | Every visit uses one. It supplies the visit description and the default duration. |
| Specification link on the Assessment Task Definition | The Weekly Shelf Check definition points to the Weekly Shelf Check specification | Shows the in-store activities at every visit that uses this specification |

A visit specification requires a name, a Usage Type, and a Default Duration. The Visit Category list includes Visit, Delivery Visit, Van Sales, Merchandising, Service, and Phone.

Allow Manual Assessment is a separate setting. The Mobility User Guidance Type identifies who the visit is for: Sales (the default, for sales reps), Merchandizing (for merchandisers), Delivery, or Non Customer. Alpine sets Merchandizing because its visitors are merchandisers.

## Steps in the Example

Previous: [In-Store Activity Design](https://help.salesforce.com/s/articleView?id=ind.cgre_in_store_activity_design.htm&release=264.0.0&type=5 "In-store activities are the questions that merchandisers answer during store visits. See how a fictional company designs a shelf check: which questions to ask, which stores and products the check covers, and when it applies.")

Next: [Weekly Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.cgre_weekly_visit_scheduling.htm&release=264.0.0&type=5 "Automatic visit planning turns a schedule into a week of visits for each merchandiser. See how a fictional company decides who visits which store, when, and how often.")

## Learn More

- [Automatic Visit Planning](https://help.salesforce.com/s/articleView?id=ind.cgre_automatic_visit_planning.htm&release=264.0.0&type=5 "A planning algorithm generates visits from the Account Visit Schedule Plan (AVSP) of a visit specification.")
- [Create an Assessment Task Definition](https://help.salesforce.com/s/articleView?id=ind.cgre_create_an_assessment_task_definition.htm&release=264.0.0&type=5 "You can now create and configure assessment task definitions in the Retail Execution Planner app. The assessment task definitions you create on the desktop can be used in the mobile app as well.")