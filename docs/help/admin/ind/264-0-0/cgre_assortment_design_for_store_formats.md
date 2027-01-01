---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40e9d7c5ef58807b1c31151ead34f3a5fe5b648c37b2efe0dd22b950c584d4dd
title: Assortment Design for Store Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_assortment_design_for_store_formats.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_assortment_design_for_store_formats.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d425b103312f67fff40667795fa7917217513569e62add2825933a0736bccfce
description: See how a fictional company uses one assortment to decide which products each store format carries, and what targets to hit.
products:
  - Consumer Goods
release: "264"
---
# Assortment Design for Store Formats

See how a fictional company uses one assortment to decide which products each store format carries, and what targets to hit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

This help topic is part of an example that sets up weekly shelf-compliance visits for Alpine Group, a fictional consumer goods company. Alpine's merchandisers visit Northern Trail Outfitters (NTO) stores, which come in two formats, Big and Medium.

In this first step, Alpine defines the products that NTO stores carry, which of them each format carries, and what price and shelf space to aim for.

An assortment is the range of products that a group of stores carries. The assortment also holds the targets that the visit later measures against. For example, a target price and a target number of facings, for the products that Alpine wants to measure.

## Assortments and Listing Modules

Alpine creates one assortment, NTO Standard Range 2027, for all NTO stores. It holds Alpine's full range for NTO, about 300 products. Not every store has room for all of them. Big stores carry the full range, and Medium stores carry about 230 products.

Alpine uses listing modules to make that split. A listing module represents a store format. Each module includes the products that stores of that format carry, so one assortment serves every format. A module can also give a product a different target price or target facings. Big stores have more shelf space, so Alpine asks for more facings there.

Alpine creates an assortment specification first and then creates the assortment from it. Alpine leaves the assortment's authorization list open. The open or closed setting affects order capture, not visits, so the shelf check is the same either way.

This example follows three products that both Big and Medium stores carry:

- Alpine Sparkling Water
- Alpine Citrus Soda
- Alpine Sea Salt Chips

## Products and Targets by Store Format

Alpine creates two retail listing modules, Big and Medium, and adds products to each. The Big module includes the full range of about 300 products. The Medium module includes about 230. A store's shelf check includes only the products in that store's module.

To classify each NTO store by format, Alpine creates an account product category classification that links the store, a product category, and the module. It then adds both modules to the assortment, with a display order for each.

Alpine then sets a target price and a target number of facings for the products that it measures in each module.

![Alpine Sparkling Water targets by listing module: Big has 8 facings at 5.49, and Medium has 4 facings at 5.99](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/store_visit_02_listing_module_targets.png)

## Which Stores Get the Assortment

Alpine assigns the assortment once, to NTO's parent account, with the Direct Assignment type. Each NTO store then gets the assortment through the account hierarchy, in two steps.

Flattening saves each store's full chain of parent accounts in one record. Propagation reads those records and gives each store its own Automated Assignment.

Salesforce doesn't run either step on its own. Alpine schedules both to run regularly, flattening first. Both steps handle only assignments that are valid on the day they run. An assortment that starts in the future reaches the stores only when propagation runs on or after its start date.

Developers or admins can run both flattening and propagation through the Retail Execution Platform Connect API.

## Required Records

  
| Record | Alpine's Values | Why It's Required |
| --- | --- | --- |
| Retail Listing Module | Big and Medium | Defines which products each store format carries and gives a product its own target in each format |
| Account Product Category Classification | One for each NTO store and product category (Beverages and Snacks). NTO Riverside links to Big, and NTO Elm Street links to Medium. Usage Type is Retail | Ties each store to its format |
| Assortment Specification | NTO Standard Range, in Alpine Group US | Provides the specification that the assortment is created from |
| Assortment | NTO Standard Range 2027, Authorization List type, open, valid January 1 through December 31, 2027 | Holds the products and targets for the year |
| Assortment Product | Alpine's full NTO range, about 300 products | Defines what the shelf check measures |
| Assortment Listing Module | Big (display order 1) and Medium (display order 2) | Applies each format's product list and targets to the assortment |
| Products by Listing Module | Big includes the full range, and Medium includes about 230 products. Alpine Sparkling Water is in both, with targets of $5.49 and eight facings in Big and $5.99 and four facings in Medium | Puts each product in the formats that carry it and provides the targets that the visit summary compares with the answers |
| Account Account Relationship | One for each NTO store, from NTO's parent account to the store, with the Trade Org Hierarchy relationship type, active January 1 through December 31, 2027 | Places each store under the parent account, so that flattening and propagation can pass the assortment down |
| Store Assortment | NTO's parent account, Direct Assignment, valid January 1 through December 31, 2027 | Makes the assortment apply to every NTO store through the account hierarchy |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note Add the listing modules to the assortment before you add products to them and set targets. After an assortment has one or more modules, set targets for products in each module.

## Steps in the Example

Previous: [Shelf Compliance Store Visit Example](https://help.salesforce.com/s/articleView?id=ind.cgre_shelf_compliance_store_visit_example.htm&release=264.0.0&type=5 "Follow a fictional company as it sets up weekly store visits that check shelf compliance. This example shows which records each step needs, how they depend on each other, and which business decisions shape them.")

Next: [In-Store Activity Design](https://help.salesforce.com/s/articleView?id=ind.cgre_in_store_activity_design.htm&release=264.0.0&type=5 "In-store activities are the questions that merchandisers answer during store visits. See how a fictional company designs a shelf check: which questions to ask, which stores and products the check covers, and when it applies.")

## Learn More

- [Create and Assign Assortments](https://help.salesforce.com/s/articleView?id=ind.cgre_create_and_assign_assortments.htm&release=264.0.0&type=5 "Create assortments after the product catalog, listing modules, and account hierarchy are in place.")
- [Create Retail Listing Modules](https://help.salesforce.com/s/articleView?id=ind.cgre_create_retail_listing_modules.htm&release=264.0.0&type=5 "If you classify stores by format, create retail listing modules before you create store classifications. You can define modules for different store sizes.")
- [Assortment Setup](https://help.salesforce.com/s/articleView?id=ind.cgre_assortment_setup.htm&release=264.0.0&type=5 "An assortment defines the products a store carries and their targets, such as target price and target facing. Use listing modules to set format-specific targets for the same product, and configure assortments in the Retail Execution Planner app.")
- [Flatten Account Internal Organization Unit Hierarchy (dev doc)](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_flatten_account_iou_hierarchy.html)
- [Propagate Store Assortment (dev doc)](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_propagate_store_assortment.html)