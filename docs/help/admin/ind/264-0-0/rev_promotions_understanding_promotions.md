---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fec335f131c636e314f49ca317f9a47dedc84704411142353010c3fe27b290e2
title: Understanding Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_promotions_understanding_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_promotions_understanding_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebfd4a49de20a5bc70073b97f404a9792de5d8119007fb4ac25920b899aa30b6
description: A promotion is a rule-based discount that Revenue Cloud evaluates and applies to eligible products and categories on a transaction. Pricing designers define what the promotion rewards and who's eligible, and Revenue Cloud applies the reward during price calculation. Understand these terms and objects before you set up promotions.
products:
  - Revenue Cloud
release: "264"
---
# Understanding Promotions

A promotion is a rule-based discount that Revenue Cloud evaluates and applies to eligible products and categories on a transaction. Pricing designers define what the promotion rewards and who's eligible, and Revenue Cloud applies the reward during price calculation. Understand these terms and objects before you set up promotions.

- **[How Promotions Work](https://help.salesforce.com/s/articleView?id=ind.rev_promotions_how_promotions_work.htm&release=264.0.0&type=5)**  
    Revenue Cloud uses Global Promotions Management to evaluate and apply promotions. A rule library maps your sales transaction context to the fields that define promotions and eligibility. When a user adds a product to a quote or order, Revenue Cloud checks the eligible promotions for that product and its categories, and applies the rewards according to your pricing procedure and evaluation method.
- **[Promotion Scope](https://help.salesforce.com/s/articleView?id=ind.rev_promotions_promotion_scope.htm&release=264.0.0&type=5)**  
    Define promotions for simple products, bundled products, and all products in a category, based on the product selling model. When you design a promotion for a bundled product, choose whether to discount the root product, child products, or both. Promotions on child products apply only when the customer buys them as part of the bundle.
- **[Manual and Automatic Promotions](https://help.salesforce.com/s/articleView?id=ind.rev_promotions_manual_and_automatic_promotions.htm&release=264.0.0&type=5)**  
    Choose how each promotion is applied.
- **[Evaluation Methods for Multiple Promotions](https://help.salesforce.com/s/articleView?id=ind.rev_promotions_evaluation_methods_for_multiple_promotions.htm&release=264.0.0&type=5)**  
    Learn how the evaluation method determines which promotions apply when more than one is eligible for the same line.