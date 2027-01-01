---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5931fbf00a90c2f0b717fc85fef483f2da40a1f5c364965599b408ee172f614
title: Plan Your Promotion Scope and Method in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e94392d5b3b4c5021e697c3f5ae47ea99a0c201317ef78222b736b38fcfb75b4
description: When you design a promotion, consider who you want to target and how. Start by mapping your requirements to the options in the Quick Promotion guided flow.
products:
  - Revenue Cloud
release: "264"
---
# Plan Your Promotion Scope and Method in Revenue Cloud

When you design a promotion, consider who you want to target and how. Start by mapping your requirements to the options in the Quick Promotion guided flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Channels

If your admin has configured channels, you can specify on which channels to offer the promotion.

## Product Scope

You can define promotions for simple products, bundled products, and all products in a category based on the product selling model. When a user adds a product to a transaction, Revenue Cloud shows all eligible promotions.

When you design a promotion for bundled products, you can decide whether to provide a discount on the root product, child products, or both. Promotions specified for child products are available only when the customer buys them as a part of the bundle.

## Manual versus Automatic Promotions

Specify whether users apply the promotion manually by using a coupon code or whether Revenue Cloud applies eligible promotions automatically. Automatic promotions simplify the sales process. Manual promotions offer sales reps more flexibility.

## Evaluation Method for Multiple Promotions

Define how to evaluate promotions when multiple promotions are applied.

- Stacked: When multiple promotions are applied, the discounts for all the promotions are calculated independently and then aggregated.
- First Eligible Promotion: When multiple promotions are applied, the discount is calculated only for the first eligible promotion based on priority.

For examples, see [Line Level Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_business_req_line.htm&type=5&language=en_US).