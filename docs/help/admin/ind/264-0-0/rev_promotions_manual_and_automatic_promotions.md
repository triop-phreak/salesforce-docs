---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 164d1cb670dedcf76754fb033b4ed867dbd26ce8482e78918e68cba980cea112
title: Manual and Automatic Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_promotions_manual_and_automatic_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_promotions_manual_and_automatic_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec1bff6367abefbdcdce8f0af54e4d410a4ea475259832b827aaedbaf76d3a93
description: Choose how each promotion is applied.
products:
  - Revenue Cloud
release: "264"
---
# Manual and Automatic Promotions

Choose how each promotion is applied.

- Automatic: Revenue Cloud applies the promotion to eligible lines with no user action. Automatic promotions simplify the sales process.
- Manual: A user applies the promotion with a coupon code. Manual promotions give your sales reps more flexibility.

A manual promotion can have one or more coupon codes. When a promotion has multiple coupon codes, the sales rep enters the specific coupon code in the line item side panel of the Transaction Line Editor to apply the corresponding discount. Coupon codes apply at the line-item level, so reps can apply different promotions to different lines on the same transaction.

In both cases, Revenue Cloud sets the promotion applied date to the system date at the moment the promotion is applied—by pricing for automatic promotions, or by the user for manual promotions.