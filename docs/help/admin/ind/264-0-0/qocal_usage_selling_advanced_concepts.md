---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43f451388978b78107c25c6eef0aa2ebcb14b4c3d9f1cf34a9e88bd5e7617f6a
title: Usage Selling Advanced Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_usage_selling_advanced_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_usage_selling_advanced_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd89ac6ca858cbc03243e8429303e0786953cdd5ec79344f2bd613610d37b7fc
description: Determine the scope of resource pooling with grant binding, and manage resource consumption and rating using anchors and packs. You can also define drawdown logic, rate applicability rules, and discounted commitment models.
products:
  - Revenue Cloud
release: "264"
---
# Usage Selling Advanced Concepts

Determine the scope of resource pooling with grant binding, and manage resource consumption and rating using anchors and packs. You can also define drawdown logic, rate applicability rules, and discounted commitment models.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

- **[Grant Binding](https://help.salesforce.com/s/articleView?id=ind.qocal_grant_binding.htm&release=264.0.0&type=5)**  
    Grant binding determines how the grants of resources contained in an asset are pooled and consumed. In simpler terms, the binding decides whether a purchased service (like 1,000 text messages) is related to a single asset or shared across a wider group, such as an organization or a specific contract.
- **[Anchor Product with Packs](https://help.salesforce.com/s/articleView?id=ind.qocal_understanding_rate_on_packs.htm&release=264.0.0&type=5)**  
    An anchor product represents the primary usage-based product, such as QuantumBit Database Service. A pack is an add-on product that provides additional quantities of resources or offers different rates for the resources, such as a top-up or booster pack. For a pack to function as a top-up for the anchor, you must either bind the pack to an anchor or bind both the anchor and the pack to the same binding target, such as the same account.
- **[Anchor Product with Token Commitments](https://help.salesforce.com/s/articleView?id=ind.qocal_token_support.htm&release=264.0.0&type=5)**  
    A token acts as a virtual currency, such as Flex credits or Salesforce credits. In the token-commitment model, your user purchases a quantity of tokens that has a standard conversion rate to a dollar for each service, such as SMS and data.
- **[Anchor Product with Quantity Commitments](https://help.salesforce.com/s/articleView?id=ind.qocal_anchor_with_quantity_commit.htm&release=264.0.0&type=5)**  
    In a quantity commitment, the customer agrees to consume a specific number of units for a specific resource, for example, 100 GB of storage or 10,000 API calls.
- **[Anchor Product with Monetary Commitments](https://help.salesforce.com/s/articleView?id=ind.qocal_anchor_with_monetary_commit.htm&release=264.0.0&type=5)**  
    In a monetary commitment, your customer agrees to spend a specific dollar amount, for example, $1,000 per month. Monetary commitment products are used when your customer wants a discount on the overall spend and doesn’t want the discount to be tied to a specific resource type, such as SMS or storage.
- **[Saving Usage Rates for Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_saving_usage_rates_for_quotes_and_orders.htm&release=264.0.0&type=5)**  
    Automatically save current usage rates by generating rate card entries when you save a quote or order. This process helps maintain rate consistency during the sale, even if the product catalog is updated later.