---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6658d86518216740c87e98e3d8d8595ba2daa6458ee52db3f5a9590544360a21
title: Ensure Accurate BOGO Pricing and Simplify Returns with Lowest-Price Discounting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_bogo_discounts_lowest_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_bogo_discounts_lowest_item.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23e0ad36db903684988d7fdcfa72a6165db7ff1f8dd340565775c707e75ead7d
description: Eliminate pricing inconsistencies at checkout and streamline returns and exchanges by applying Buy One, Get One (BOGO) discounts to the lowest-priced qualifying item in the cart. Previously, the POS applied discounts to the first qualifying item added, which caused pricing discrepancies during returns and exchanges, leading to customer friction and potential revenue loss. Now, the POS automatically calculates the discount based on the lowest-priced qualifying item, ensuring accurate pricing every time, reducing cashier errors, and delivering a seamless customer experience across purchases, returns, and exchanges.
products:
  - Cross Cloud
release: "262"
---
# Ensure Accurate BOGO Pricing and Simplify Returns with Lowest-Price Discounting

Eliminate pricing inconsistencies at checkout and streamline returns and exchanges by applying Buy One, Get One (BOGO) discounts to the lowest-priced qualifying item in the cart. Previously, the POS applied discounts to the first qualifying item added, which caused pricing discrepancies during returns and exchanges, leading to customer friction and potential revenue loss. Now, the POS automatically calculates the discount based on the lowest-priced qualifying item, ensuring accurate pricing every time, reducing cashier errors, and delivering a seamless customer experience across purchases, returns, and exchanges.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Store Settings | Promotion**. Turn on **Apply BOGO Discount to Lowest Price Item**.

![Apply BOGO Discount to Lowest Price Item toggle in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_comm_pos_bogo_discounts_lowest_item.png)

#### See Also

- [_Salesforce Help:_ Create Promotions in Point of Sale CMS (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_promotions.htm&language=en_US)