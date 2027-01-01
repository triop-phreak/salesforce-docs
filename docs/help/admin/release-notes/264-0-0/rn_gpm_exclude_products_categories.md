---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40002b9781f545751afa85a1d49d8b5876b2126c486a2ef3eb8b06ef049e4886
title: Exclude Specific Products and Categories from All Promotions in a Rule Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_gpm_exclude_products_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_exclude_products_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8be93f2efca65a74f476db1acee7c6c263fce0c1c9f3c30b73861cf7043aab22
description: Marketing managers can set up promotions faster and prevent configuration errors such as accidentally discounting low-margin merchandise, gift cards, or product launches. Instead of manually adding exclusions to every new promotion rule, create a global category for items that must never qualify for eligibility and discounts. At checkout, the Eligible Promotions API and the Promotion Evaluation and Execution API automatically skip these items so discounts apply only to the remaining eligible cart amount.
products:
  - Cross Cloud
release: "264"
---
# Exclude Specific Products and Categories from All Promotions in a Rule Library

Marketing managers can set up promotions faster and prevent configuration errors such as accidentally discounting low-margin merchandise, gift cards, or product launches. Instead of manually adding exclusions to every new promotion rule, create a global category for items that must never qualify for eligibility and discounts. At checkout, the Eligible Promotions API and the Promotion Evaluation and Execution API automatically skip these items so discounts apply only to the remaining eligible cart amount.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited and Developer editions where Global Promotions Management is enabled.

**How:** Create a category whose name begins with the rule library’s API name and two underscores (\_\_), for example, MyRuleLibrary\_\_Clearance. Then, add the products and categories that you want to exclude to that category.