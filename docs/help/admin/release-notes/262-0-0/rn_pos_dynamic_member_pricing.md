---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10f7214c04405ce4214d9145fdd3c5da558455c69a358be9a93489bfa68dd328
title: Reward Loyal Shoppers with Dynamic Member Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_dynamic_member_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_dynamic_member_pricing.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 988271a1b794e6336fb965f3fe3c39d5ea359be40b975333ae0580d63be880ea
description: Offer exclusive, better pricing to signed-up members compared to regular customers automatically. By setting up a Fixed Price promotion that references member pricing stored in your product data, the system dynamically applies member-specific prices at checkout. This automation ensures identified members receive the correct price while you manage all pricing details within your product fields.
products:
  - Cross Cloud
release: "262"
---
# Reward Loyal Shoppers with Dynamic Member Pricing

Offer exclusive, better pricing to signed-up members compared to regular customers automatically. By setting up a Fixed Price promotion that references member pricing stored in your product data, the system dynamically applies member-specific prices at checkout. This automation ensures identified members receive the correct price while you manage all pricing details within your product fields.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Promotions | Fixed Price**. Configure the Amount Expression field with the product field containing your member prices, and set the customer group type to define which customers receive member pricing.

![Fixed Price Promotion configuration screen showing Amount Expression field in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_12.2_pos_globalpricing.png) ![Fixed Price Promotion configuration screen showing Customer field in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_12.2_pos_globalcust.png)

#### See Also

- [_Salesforce Help:_ Create Promotions in Point of Sale CMS (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_promotions.htm&language=en_US)
- [_Salesforce Help:_ Common Promotions Examples in Point of Sale (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_common_promotion_examples.htm&language=en_US)