---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d79d0ce80ee64c7f37538247b144b8fe7cb0faa22c24bfd5be7d3b1a40e7d5e8
title: Understand Penny Perfect Pricing (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_understand_penny_perfect_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_penny_perfect_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6d4b73c918944fbe958c847fff380c348946fe765e2f029174afac7052b460b
description: Learn the architecture of Penny Perfect Pricing for Consumer Goods Cloud and how schemas, templates, search strategies, and keys interact to calculate precise order prices.
products:
  - Consumer Goods
release: "264"
---
# Understand Penny Perfect Pricing (Enhanced Model)

Learn the architecture of Penny Perfect Pricing for Consumer Goods Cloud and how schemas, templates, search strategies, and keys interact to calculate precise order prices.

## Versions of Penny Perfect Pricing

Penny Perfect Pricing is available in two versions. This topic covers the version in the Consumer Goods Cloud Enhanced Model, which is delivered as a managed package. This version calculates order prices in the Consumer Goods Cloud desktop app and the Consumer Goods Cloud offline mobile app. Its pricing objects use the `cgcloud__` namespace, such as `cgcloud__CP_Calculation_Schema__c`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note The on-platform version of Penny Perfect Pricing is shared by Consumer Goods Cloud, Manufacturing Cloud, and Automotive Cloud. It uses standard objects, such as Pricing Calculation Schema and External Pricing Key Value. If your org uses the on-platform version, see [Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_parent.htm&language=en_US). If you're not sure which version your org uses, check with your Salesforce admin.

## Penny Perfect Pricing for the Consumer Goods Managed Package

Penny Perfect Pricing ensures financial accuracy by using a structured chain of logic that replicates your backend ERP’s pricing behavior. The building blocks of the pricing engine work together to retrieve specific pricing conditions for every line item.

The _calculation schema_ is a list of steps for calculating the price. You create these steps for each order scenario you need—based on markets, customer types, volume discounts, and so on. If you need more than one calculation schema, create a schema determination table to select pricing schema based on information such as customer pricing type, order pricing type, and market.

Each calculation step within the schema is linked to a Pricing Condition Template that defines the information needed for the step (for example, a base price or a specific customer discount):

- A key type representing a combination of key attributes. For example: customer group plus product ID, to price a product for a specific group of customers.
- A search strategy that determines a sequence of places to look based on the keys

At order time, the key values are pulled from the live order, then used to look up a value in the database. This value is the pricing condition used in the calculation step.

When you create these building blocks, it’s easiest to start with the smallest components (key attributes and key types) and work your way up to the calculation schema and the schema determination.

- **[Calculation Steps and Condition Templates in Penny Perfect Pricing (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_calculation_steps.htm&release=264.0.0&type=5)**  
    A calculation step is a container for a pricing condition template, which determines the behavior of the step and how to retrieve the data required to perform the calculation.