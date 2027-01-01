---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f30fa40eb1236c642c17561ca5de69c86d44e8db669cbaae617719fbea9ca0e9
title: How Promotions Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_promotions_how_promotions_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_promotions_how_promotions_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76e9c3a32f01d0590d620f5c4d552b39b70bf449bd4b3c2a8d47b4622589964d
description: Revenue Cloud uses Global Promotions Management to evaluate and apply promotions. A rule library maps your sales transaction context to the fields that define promotions and eligibility. When a user adds a product to a quote or order, Revenue Cloud checks the eligible promotions for that product and its categories, and applies the rewards according to your pricing procedure and evaluation method.
products:
  - Revenue Cloud
release: "264"
---
# How Promotions Work

Revenue Cloud uses Global Promotions Management to evaluate and apply promotions. A rule library maps your sales transaction context to the fields that define promotions and eligibility. When a user adds a product to a quote or order, Revenue Cloud checks the eligible promotions for that product and its categories, and applies the rewards according to your pricing procedure and evaluation method.

## Key Objects

Revenue Cloud uses these objects to define and track promotions.

 
| Object | Role |
| --- | --- |
| Promotion | The discount definition, including its reward, scope, and eligibility rules. |
| Coupon | The code a user enters to apply a manual promotion. |
| Rule Library | Maps context definition tags to the fields used to define promotions and eligibility criteria. |
| Promotion Execution Evaluation Group | Groups the promotions that Revenue Cloud evaluates together during price calculation. |
| Asset Action Source Price Adjustment | Tracks a promotion applied to an asset during an initial sale, amendment, or renewal. |