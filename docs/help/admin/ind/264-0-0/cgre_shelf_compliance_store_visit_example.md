---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bffe06786f45d9905523140354f57e924a0f6f476037cb4e52b6f60c4eab981d
title: Shelf Compliance Store Visit Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_shelf_compliance_store_visit_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_shelf_compliance_store_visit_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c850810f924e04ad6aace7bdd49ec2bcefdc6163011a75f5ca735d39a830dae
description: Follow a fictional company as it sets up weekly store visits that check shelf compliance. This example shows which records each step needs, how they depend on each other, and which business decisions shape them.
products:
  - Consumer Goods
release: "264"
---
# Shelf Compliance Store Visit Example

Follow a fictional company as it sets up weekly store visits that check shelf compliance. This example shows which records each step needs, how they depend on each other, and which business decisions shape them.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

This topic applies to the Consumer Goods Cloud Enhanced Platform Data Model. If you use a different data model, or you aren't sure which one your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

Alpine Group is a fictional consumer goods company that makes beverages and snacks. Alpine sells to large retail chains such as Northern Trail Outfitters (NTO). NTO runs two store formats. Big stores have wide shelf sets, and Medium stores have narrow ones. Alpine's merchandisers visit each NTO store every week to make sure Alpine's products are on the shelf, at the correct price, and in the correct number of facings.

Alpine's merchandisers want to:

- Know which products each store format carries, and what targets to hit
- Answer a set of standard questions at every store
- Get each week's visits planned for them, without scheduling by hand
- See how many facing and price exceptions a visit has before they leave the store

This example plans weekly shelf-compliance visits for two NTO stores, NTO Riverside (Big) and NTO Elm Street (Medium).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note Use this example as a planning guide, not a set of instructions. Where needed, we incude links to the setup topics that provide the procedural steps.

## Before You Begin

This example assumes that these one-time setup tasks for Retail Execution are complete:

Features and permissions

Retail Execution, Retail Execution Foundation, and Generic Visit Foundation are turned on. Users have a Retail Execution license and the permission sets for the work they do, such as Visit Planning, Visit Execution, and Visit and Activity Configuration.

Business unit and users

The internal organization unit Alpine Group US exists, with its calendar settings. Each merchandiser has an internal organization unit user record with the Retail User role, a default unit, and operating hours.

Products

The catalog, categories, products, and units of measure exist, and the products are available in Alpine Group US.

Store accounts

NTO Riverside and NTO Elm Street exist as accounts, each linked to Alpine Group US and each with an active Retail Store role.

Territories

Merchandisers are assigned to territories that include the NTO stores.

Desktop app

This example workflow uses desktop pages in the Retail Execution Hub app. In other apps, visit pages have different layouts without the survey tabs or the Exceptions chart.

## Example Overview: What Alpine Builds

The example is a series of five related topics that follow the order of dependencies. Each topic relies on the records created in the topics before it.

  
| Topic | What Alpine Builds | So That |
| --- | --- | --- |
| 1) [Assortment Design for Store Formats](https://help.salesforce.com/s/articleView?id=ind.cgre_assortment_design_for_store_formats.htm&release=264.0.0&type=5 "See how a fictional company uses one assortment to decide which products each store format carries, and what targets to hit.") | An assortment with products, listing modules, and targets, assigned to the NTO stores | Each store format carries the right products, with targets where Alpine measures them. |
| 2) [In-Store Activity Design](https://help.salesforce.com/s/articleView?id=ind.cgre_in_store_activity_design.htm&release=264.0.0&type=5 "In-store activities are the questions that merchandisers answer during store visits. See how a fictional company designs a shelf check: which questions to ask, which stores and products the check covers, and when it applies.") | Questions and an assessment task definition | Merchandisers answer the same questions at every store. |
| 3) [Visit Specification Design](https://help.salesforce.com/s/articleView?id=ind.cgre_visit_specification_design.htm&release=264.0.0&type=5 "A visit specification decides which checks appear at a visit and when it applies. See how a fictional company sets up one specification for all its Northern Trail Outfitters visits.") | A visit specification linked to the assessment task definition | Visits that use the visit specification show the in-store activities. |
| 4) [Weekly Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.cgre_weekly_visit_scheduling.htm&release=264.0.0&type=5 "Automatic visit planning turns a schedule into a week of visits for each merchandiser. See how a fictional company decides who visits which store, when, and how often.") | Visit schedule plans and team assignments | Visits are generated each week for the correct merchandiser. |
| 5) [Visit Execution and Exception Review](https://help.salesforce.com/s/articleView?id=ind.cgre_visit_execution_and_exception_review.htm&release=264.0.0&type=5 "The shelf check that Alpine designed now appears at planned visits. See how a merchandiser answers it, and how the visit summary counts the answers that differ from their targets.") | Nothing is built. Merchandisers run visits and review the results. | Merchandisers see how each record shapes the visit. |

When Alpine is done, a merchandiser can open a planned visit at NTO Riverside, answer the shelf check, and see how many facing and price answers differ from their targets.

- **[Assortment Design for Store Formats](https://help.salesforce.com/s/articleView?id=ind.cgre_assortment_design_for_store_formats.htm&release=264.0.0&type=5)**  
    See how a fictional company uses one assortment to decide which products each store format carries, and what targets to hit.
- **[In-Store Activity Design](https://help.salesforce.com/s/articleView?id=ind.cgre_in_store_activity_design.htm&release=264.0.0&type=5)**  
    In-store activities are the questions that merchandisers answer during store visits. See how a fictional company designs a shelf check: which questions to ask, which stores and products the check covers, and when it applies.
- **[Visit Specification Design](https://help.salesforce.com/s/articleView?id=ind.cgre_visit_specification_design.htm&release=264.0.0&type=5)**  
    A visit specification decides which checks appear at a visit and when it applies. See how a fictional company sets up one specification for all its Northern Trail Outfitters visits.
- **[Weekly Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.cgre_weekly_visit_scheduling.htm&release=264.0.0&type=5)**  
    Automatic visit planning turns a schedule into a week of visits for each merchandiser. See how a fictional company decides who visits which store, when, and how often.
- **[Visit Execution and Exception Review](https://help.salesforce.com/s/articleView?id=ind.cgre_visit_execution_and_exception_review.htm&release=264.0.0&type=5)**  
    The shelf check that Alpine designed now appears at planned visits. See how a merchandiser answers it, and how the visit summary counts the answers that differ from their targets.