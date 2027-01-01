---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92ed666e93c600c28fb89c8ac5f7b1109a6ea53a7d90e466009b78bb049f4b25
title: Considerations for Working with Multiple Pricing Recipes in B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_multiple_pricing_recipes_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_multiple_pricing_recipes_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b871830383d5f30fbbd7b48dc792b41c007013e5c3860f4a5761326997955873
description: If your org uses both Revenue Cloud and B2B Commerce, you likely have a Revenue Cloud default pricing recipe and a B2B Commerce default recipe. Note these considerations when managing multiple pricing recipes.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Considerations for Working with Multiple Pricing Recipes in B2B Stores

If your org uses both Revenue Cloud and B2B Commerce, you likely have a Revenue Cloud default pricing recipe and a B2B Commerce default recipe. Note these considerations when managing multiple pricing recipes.

- Only one pricing recipe can be set as the org’s default at a time. The pricing procedure uses values and mappings from the default recipe.
- Add custom decision tables to the default recipe. B2B pricing procedures use these values without code changes.
- B2B pricing procedures use mappings only from the default recipe. To use mappings from non-default recipes, update the pricing procedure code.
- Sync decision tables from the Pricing Recipes page to refresh data for a specific recipe. From Setup, in the Quick Find box, enter `Pricing Recipes`, and select **Pricing Recipes**. Locate the recipe, click the arrow icon, and select **Sync**. You can sync active and inactive recipes.