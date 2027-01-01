---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcf7cee8b36cd262b5915869d603c04666712e414bc534e904ca3ea14be4df8d
title: In-Store Activity Design
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_in_store_activity_design.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_in_store_activity_design.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1660e959cf24d95fd475ca3d1b1ff6d70d25a4b9d1d4609cf0bcefe48cb8d500
description: "In-store activities are the questions that merchandisers answer during store visits. See how a fictional company designs a shelf check: which questions to ask, which stores and products the check covers, and when it applies."
products:
  - Consumer Goods
release: "264"
---
# In-Store Activity Design

In-store activities are the questions that merchandisers answer during store visits. See how a fictional company designs a shelf check: which questions to ask, which stores and products the check covers, and when it applies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

This help topic is part of an example that sets up weekly shelf-compliance visits for Alpine Group, a fictional consumer goods company. Alpine has defined which products Northern Trail Outfitters (NTO) Big and Medium stores carry, and what targets to hit.

In this step, Alpine designs the questions that its merchandisers answer during visits.

An assessment task definition holds the in-store activities. It defines the questions, the products and stores that they apply to, and the dates when they're valid. A definition can be valid for a short period, such as the weeks of a promotion, or for longer periods. Alpine's shelf check runs for all of 2027.

Each question's Assessment Context decides whether it's a store or a product question. Alpine picks the \*Standard (Customer, Products) template, which presets the Include settings and a Sales business function.

## Store, Product, and Section Questions

In-store activities can include three kinds of questions. Alpine uses two of them.

Store questions

Answered once per visit. Alpine asks whether its display is fully stocked.

Product questions

Answered for each relevant product. Alpine asks for the number of facings, the shelf price, and whether the product is on the shelf.

Merchandising section questions

Apply to one section of the store, such as a cooler or a promotional display. A cooler section can include a temperature check. Alpine doesn't track store sections, so it doesn't use them.

The assortment holds two kinds of targets: facings and price. The Facings and Shelf price questions compare with the targets. The third question, On shelf, has no target value. Being on the listing is the target. Every listed product that's valid for the store that day is expected to be on the shelf, so Alpine uses On shelf to record which listed products are missing.

Each question has an answer type, such as Boolean, picklist, number, decimal, or text. Alpine uses a Boolean for the display and the shelf check, a picklist for the reasons, a number for facings, and a decimal for the price. Every question belongs to an internal organization unit, so Alpine creates its questions in Alpine Group US.

## Assessment Context, Assessment KPI, and Presetting

Three settings on each question decide where it appears, what it measures, and where its target comes from:

Assessment Context

The context decides where a question appears. Alpine sets its store questions to Store, so they appear on the Store Survey tab. It sets its product questions to Store and Merchandising Section, so they appear on the Product Survey tab. Merchandising Section by itself is for section questions that aren't tied to a product.

Assessment KPI

Alpine sets each product question to the KPI that matches what it measures: Facings, Price Survey, or Distribution. Target Value fills in a target only for a question that has a KPI. Facings get the target facings, and Shelf price gets the target price.

Presetting

Presetting fills in a question's answer before the merchandiser starts, and it has two options. Target Value fills the answer with the product's target from the assortment. Last Value fills it with the answer from the previous visit, and it works for store, product, and merchandising questions. Alpine sets Target Value on the Facings and Shelf price questions, so the merchandiser changes only the values that differ. It sets Last Value on the display question. Target Value works only when Include Assortments is turned on for the definition.

## Conditional Store Check Questions

When a display isn't fully stocked, Alpine wants to know why. It adds a follow-up question that appears only when the answer is No. The follow-up asks what's missing, with a picklist of reasons. The follow-up can depend on the parent question only when the parent is active. Alpine marks the parent question as mandatory so that merchandisers can't skip it.

![Conditional Logic settings for the What's missing? follow-up question, shown when Is the Alpine display fully stocked? equals False](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/store_visit_03_conditional_question_configure_refine.png)

## Save the Presets or Not

With Target Value presetting, Salesforce saves only the fields that the merchandiser changes. A product that meets its target leaves no record, and it doesn't count as an exception. Alpine can turn on Save Preset Value for a question to change that. When the merchandiser completes the visit, Salesforce saves the preset for every product on the survey list, including the ones that the merchandiser didn't touch.

The trade-off is volume. Saving presets gives Alpine a record for every compliant product, which a compliance rate needs. It also adds one record for each product and question at every visit. Alpine's range is about 300 products, so a single question can add hundreds of records. Alpine turns Save Preset Value on for a question only if it needs compliant products on record and the product list is small.

## Products, Stores, and Activation

The product survey list combines everything that adds products to it. It includes the products from the store's assortment, plus any products that were assigned by hand to the visit's activities. The definition has a setting for each source, so Alpine decides which ones to turn on.

Alpine turns on Include Assortments. The assortment holds the products that Alpine measures, so each store gets its own format's list, with targets, and Alpine doesn't select products on the definition. Include Assortments is also what brings the assortment's targets into the visit. Without it, Target Value presetting has nothing to read.

Alpine leaves Include Planned Products off. That setting is for products that aren't in the assortment, such as a competitor's product or a new product that Alpine wants to check before it joins the range.

Checks apply to specific stores, so Alpine turns on Include Specified Accounts and selects the two NTO stores.

For a chain with hundreds of stores, selecting each store gets tedious. With Actionable Lists, Alpine groups its stores and selects the list. An admin can create an Actionable List manually, from a Data 360 segment, or through an integration.

Alpine activates the definition when the setup is done. While it's active, Alpine can't change its questions, products, accounts, or Actionable Lists. To make a change, Alpine deactivates the definition, edits it, and activates it again.

## Required Records

  
| Record | Alpine's Values | Why It's Required |
| --- | --- | --- |
| Questions (assessment indicator definitions) | Store: "Is the Alpine display fully stocked?" (Boolean, mandatory) and "What's missing?" (picklist, follow-up to the first question). Product: "Facings" (number, KPI Facings), "Shelf price" (decimal, KPI Price Survey), and "On shelf" (Boolean, KPI Distribution). Store questions use the Store context. Product questions use Store and Merchandising Section. All have a description and are in Alpine Group US. | Provides the questions that merchandisers answer |
| Assessment Task Definition | Weekly Shelf Check, Inventory Check task type, with the \*Standard (Customer, Products) template. Valid January 1 through December 31, 2027, with Include Specified Accounts and Include Assortments turned on. Requires a description. | Holds the in-store activities and controls where they apply |
| Question associations | The five questions, with the conditional questions under its parent. Presetting is Target Value on Facings and Shelf price, and Last Value on the display question. Save Preset Value is No on the product questions. | Defines the order and logic of the check and brings the assortment targets into the visit |
| Account associations | NTO Riverside and NTO Elm Street | Defines which stores show the check |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note This example uses the definition to design a check that visits to these stores show while the definition is valid. It doesn't cover non-standard assessment tasks, which are assigned to specific accounts and users.

## Steps in the Example

Previous: [Assortment Design for Store Formats](https://help.salesforce.com/s/articleView?id=ind.cgre_assortment_design_for_store_formats.htm&release=264.0.0&type=5 "See how a fictional company uses one assortment to decide which products each store format carries, and what targets to hit.")

Next: [Visit Specification Design](https://help.salesforce.com/s/articleView?id=ind.cgre_visit_specification_design.htm&release=264.0.0&type=5 "A visit specification decides which checks appear at a visit and when it applies. See how a fictional company sets up one specification for all its Northern Trail Outfitters visits.")

## Learn More

- [Assessment Task Definition](https://help.salesforce.com/s/articleView?id=ind.cgre_assessment_task_definition.htm&release=264.0.0&type=5 "Assessment Task Definition lets you define the questions and surveys field reps work through during store visits, and control which products, accounts, and account sets each assessment task definition applies to.")
- [Configure & Refine](https://help.salesforce.com/s/articleView?id=ind.cgre_configure_and_refine_questions.htm&release=264.0.0&type=5 "The Configure & Refine tab lists every question linked to the assessment task definition and lets you arrange them into a parent/child hierarchy with conditional logic.")