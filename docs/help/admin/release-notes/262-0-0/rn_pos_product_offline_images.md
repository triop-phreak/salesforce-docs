---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8900759927de2023894801433c9ba8743dc55ea520d956159b16df5bd83e7760
title: Improve Sales in Offline Mode with Accurate Product Images
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_product_offline_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_product_offline_images.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83a526d84070c106a9dfadf39c073481b17fb9ef5ad9bb8accd0fac96711fee5
description: Show product images on the POS app during offline transactions. Previously, offline mode showed only a default image instead of the product image, which made it harder to identify items. Now, you can find products faster and continue serving customers without interruption during offline transactions.
products:
  - Cross Cloud
release: "262"
---
# Improve Sales in Offline Mode with Accurate Product Images

Show product images on the POS app during offline transactions. Previously, offline mode showed only a default image instead of the product image, which made it harder to identify items. Now, you can find products faster and continue serving customers without interruption during offline transactions.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Offline Configuration**. Turn on **Enable Product Image in Offline**. Go to **Fields | Field Mappings | Products** and map your image URL field to **offline\_image\_link**.

![Enable Product Image in Offline Setting in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_comm_pos_offline_images.png)

#### See Also

- [_Salesforce Help:_ Product Image Specifications (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_image_specs_products.htm&language=en_US)