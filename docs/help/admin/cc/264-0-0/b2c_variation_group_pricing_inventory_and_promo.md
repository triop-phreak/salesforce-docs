---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbec4a799aacc5199560c6870c549473f5aec51751baaad1f90d6e6ed9f320e7
title: Variation Group Pricing, Inventory, and Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_variation_group_pricing_inventory_and_promo.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_variation_group_pricing_inventory_and_promo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 541ece649a93fdd15919fc68d6816ef95677b175e1cf02075d1a880c1636865c
description: Assign promotions and pricing to B2C Commerce variations groups.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Variation Group Pricing, Inventory, and Promotions

Assign promotions and pricing to B2C Commerce variations groups.

Variation groups can have a SKU assigned to them. The SKU must be unique across all products in a catalog.

Variation groups don't have an inventory record. Inventory is calculated as the sum of all inventory records from the variation products in the group.

## Pricing and Promotions

Assign variation groups to promotions to adjust pricing through promotions.

However, variation groups can't have prices assigned in Business Manager. In this way, variation groups are similar to product sets.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important While it's technically possible to assign prices to the SKU of a variation group through the import, such prices have no effect in B2C Commerce.

In the API, the ProductPriceModel returned for a variation group represents the price of all the variants contained in the group, creating a price range. When determining the prices for variants in a variation group, B2C Commerce first checks the variation product. If the variation product doesn't have a price defined, the price falls back to the base product. The fallback doesn't consider any prices assigned to the variation group.