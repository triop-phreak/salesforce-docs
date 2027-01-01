---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa0acf09b7f28fa888629a20a5f161a8dcc4e05400f0696a58ec06b66e9d6133
title: Decomposition Relationship Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_decomposition_relationship_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_decomposition_relationship_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3852f68a35a3cda5a25329f77b830f95bfffd8717c3d5897b7ac8bc843e86cc
description: Dynamic Revenue Orchestrator (DRO) supports one-to-one, one-to-many, many-to-one, and many-to-many decomposition relationships.
products:
  - Revenue Cloud
release: "264"
---
# Decomposition Relationship Types

Dynamic Revenue Orchestrator (DRO) supports one-to-one, one-to-many, many-to-one, and many-to-many decomposition relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Use a one-to-many relationship to fulfill a commercial product as several technical products. Use a many-to-one relationship to consolidate several commercial products into one technical product.

Set the decomposition scope on the technical product to control how often the fulfillment line item is created.

You can also pick a different technical product based on an attribute value. See [Define Execution Rules for a Decomposition Rule](https://help.salesforce.com/s/articleView?id=ind.dro_define_conditions_for_a_decomposition_rule.htm&release=264.0.0&type=5 "To apply logic that determines when a specific decomposition rule runs, define execution rules that specify the conditions for the rule. By default, products decompose into fulfillment line items independent of execution rules.").

## One-to-One Decomposition

A commercial product maps to exactly one technical product. This link is defined by a decomposition rule, which ensures the commercial product decomposes into that specific technical product.

For example, the QuantumBit Database commercial product decomposes to a Database Provisioning technical product.

![A commercial product, QuantumBit Database, decomposes into a single technical product, Database Provisioning.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_decomposition_rel_one_to_one.png)

Use the Order Line Item decomposition scope so that each commercial product line item produces its own technical product.

## One-to-Many Decomposition

A one-to-many relationship decomposes a single commercial product into multiple technical products. Create a separate decomposition rule from the commercial product to each technical product.

![A commercial product, QuantumBit Complete, decomposes into three technical products: Order Processing, Provisioning and Activation, and Shipping for the PowerSwerve R750 server.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_decomposition_rel_one_to_many.png)

For example, the QuantumBit Complete commercial product decomposes to three technical products on the same order:

- Order Processing
- Provisioning and Activation
- Shipping for the PowerSwerve R750 server

You can define an execution rule to base the technical product based on an attribute value. For example, the PowerSwerve R750 decomposes to a 1 TB NLSAS drive when the Storage Tier attribute is Standard, or to an 8 TB NLSAS drive when it's Premium.

![A commercial product, PowerSwerve R750 server , decomposes to one of the two technical products based on the Storage Tier attribute.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_decomposition_rel_one_to_many_attributes.png)

## Many-to-One Decomposition

A many-to-one relationship consolidates multiple commercial products into a single technical product. Create a decomposition rule from each commercial product to the same technical product.

![Four commercial products, PowerSwerve R750 server, RDIMM Memory, NLSAS Drive, and Intel X710 NIC, decompose a single technical product, Shipping Service.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_decomposition_rel_many_to_one.png)

For example, several QuantumBit hardware products on an order need shipping, but you want only one shipping request.

- To get one line item per order, map each product to the technical product, and set its decomposition scope to Order.
- To decompose multiple commercial products of the same bundle into one technical product, set the decomposition scope to Bundle.
- To decompose commercial products across the account, independent of the bundle, into a single technical product, set the decomposition scope to Account.

## Many-to-Many Decomposition

A many-to-many relationship maps multiple commercial products to multiple technical products. It combines one-to-many fan-out with many-to-one consolidation: author a decomposition rule for each commercial product and technical product pair that you need.

![Two commercial products, QuantumBit Complete and PowerSwerve R750 decompose into two technical products, Order Processing and Provisioning And Activation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_decomposition_rel_many_to_many.png)

For example, the QuantumBit Complete and PowerSwerve R750 commercial products both decompose to the Order Processing and Provisioning and Activation technical products. Set the Decomposition Scope on each technical product to control how the matching commercial products are consolidated.

The relationship type you configure while designing the decomposition defines the possible decomposition. The decomposition result depends on the commercial products present on that specific order and on whether the conditions on the decomposition rules qualify. For example, a many-to-one consolidation occurs only when multiple qualifying commercial products are actually on the same order.