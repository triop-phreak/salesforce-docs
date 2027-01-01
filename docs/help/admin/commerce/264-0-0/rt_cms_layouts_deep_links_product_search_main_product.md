---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c5e884ccc4cba29cd47e1972bc78ec05355bee91981a6f23a2f972cd2d0996a
title: Product Search Deep Link Master Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_product_search_main_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_product_search_main_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c97619d8abae19296585c65b6506aaf6351cd135f44703d152fa66cc6f6a04b5
description: Use the master product deep link to show available products for a given variant group ID in a Point of Sale product search deep link. This is used, for example, to show other available sizes when the linked size is out of stock.
products:
  - Commerce
release: "264"
---
# Product Search Deep Link Master Product

Use the master product deep link to show available products for a given variant group ID in a Point of Sale product search deep link. This is used, for example, to show other available sizes when the linked size is out of stock.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Settings from the product search deep link "Search Parameters" and "Advanced Search" tabs are discarded when setting a Master Product deep link.

With a single product deep link, the specified product may become unavailable. This might be the case if a single product deep link corresponds to a size that becomes out of stock. However, the desired behavior might be for the app user to still see the PDP with other available sizes (that is, other product IDs that belong to the same variant group). The Master Product deep link solves this problem by showing available products for a given variant group ID.

- Copy the variant group ID (go to **Products** > **Products** > **View Products** > **View Details**).
- Use the variant group ID to create the Master Product deep link.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note For this feature to work, VariantGroupID should be a query field in the search config (**Products** > **Search Config**).