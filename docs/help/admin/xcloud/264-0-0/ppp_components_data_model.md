---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baa8313220b828955fb351b77c1acc2db6f1da7fa419bde188afc6f85fb4fff3
title: Pricing Components and Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_components_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_components_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e8505fcd6e439ed467ad65bd09c99cf6ded4178e0d61ddb25b4284caa81544c
description: See how Penny Perfect Pricing separates the metadata that defines pricing logic from the condition data loaded from your ERP.
products:
  - Manufacturing
release: "264"
---
# Pricing Components and Data Model

See how Penny Perfect Pricing separates the metadata that defines pricing logic from the condition data loaded from your ERP.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

Penny Perfect Pricing uses a modular, layered metadata architecture to define pricing logic and structured standard objects to stage and retrieve pricing conditions.

## Pricing Components

Five metadata components define how Penny Perfect Pricing evaluates and calculates prices:

Calculation Schema Determiner

Maps business context (order pricing type and Internal Organization Unit) to the correct Pricing Calculation Schema, routing each transaction to the right pricing logic. You can create these mappings directly, or set them up automatically by configuring a Procedure Plan Definition (in Setup) with criteria based on order pricing type and Internal Organization Unit — activating the plan version generates the underlying determiner records for you.

Pricing Calculation Schema

Defines the complete, ordered sequence of calculation steps performed during order pricing. It controls step execution sequence, references pricing specifications, stores interim subtotal values, and evaluates stop-processing logic.

Pricing Specification

Defines individual pricing elements (such as Base Price, Customer Discount, Freight Surcharge, or Sales Tax) and their calculation behavior. It specifies rounding precision, price impact (_Plus_ or _Minus_), and links to a Search Strategy for condition lookups.

Pricing Search Strategy

Defines the prioritized sequence of search steps (waterfall) used to find matching prices. Evaluation moves from the most specific key combination to least specific fallbacks, with support for exclusive (stop on first match) or non-exclusive execution.

Pricing Key Type

Defines the combination of context attributes (up to 10 keys, such as Account, Customer Group, Product, or Sales Org) that form the lookup keys for pricing condition queries.

## Pricing Data Model

The data model separates pricing metadata objects (logic configured by administrators) from pricing data objects (condition master rates loaded from your ERP).

![An entity-relationship diagram of the Penny Perfect Pricing data model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-penny_perfect_pricing-264-0-0-production-enus/405f89f1-1dac-4672-9eac-ab700b9a1408/penny_perfect_pricing/images/ppp_datamodel.png)

The above diagram shows the relationship between external pricing condition staging tables, the consolidated lookup view, and the underlying Expression Set metadata entities used for runtime calculation.

**Pricing Metadata Objects**

  
| Object | Purpose | Example |
| --- | --- | --- |
| Pricing Key Type | Defines the field attributes that form the lookup key. | Customer ID + Product ID |
| Pricing Search Strategy | Defines the prioritized condition lookup sequence. | Customer → Customer Group → Base Price |
| Pricing Specification | Defines calculation rules, rounding, and price impact for an element. | Volume Discount (-10%, Graduated Scale) |
| Pricing Calculation Schema | Assembles specifications into an ordered calculation procedure. | Base Price → Discount → Tax → Net Price |

**Pricing Data Objects**

  
| Object | Managed By | Purpose |
| --- | --- | --- |
| External Pricing Key Value | Loaded from ERP | Stores condition master records, including rates, currency, validity dates, and merge keys. |
| External Pricing Key Value Tier | Loaded from ERP | Stores scale and tier threshold boundaries for volume-based pricing conditions. |
| External Pricing Key Value Consolidated View | System Generated (Data Processing Engine) | Aggregates condition masters and tier data into an optimized, high-performance lookup table for runtime queries. |

## Object Relationships and Data Flow

Here's the relationship flow from ERP condition data loading to runtime pricing calculation:

- ERP Pricing Data Import loads into **External Pricing Key Value** and **External Pricing Key Value Tier**.
- The **External Pricing Key Value Consolidation** DPE job consolidates both into **External Pricing Key Value Consolidated View**.
- At runtime, **Order Submission** flows through **Procedure Plan** → **Calculation Schema** → **Search Strategy**, querying the consolidated view to produce the **Net Price Output**.