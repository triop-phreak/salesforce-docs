---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5ab80864df605ec8463aa4ed357276ee1c1c47ff0d3afc67b319e37d63e53d5
title: Pin Products to Category Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_pin_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_pin_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f4e045d1637405f14a0a8b919540768a062576120ff086a1d98e6fdd09f2f00
description: Pin up to 10 products to fixed positions on B2B category pages to ensure that high-priority products appear first. Pinned products override the sorting order and always appear first in the order you define. By pinning products to category pages, you can prioritize high-margin items, contract SKUs, safety-critical products, or seasonal promotions without developer support. Pinning rules apply per category and can vary by store and locale.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Pin Products to Category Pages

Pin up to 10 products to fixed positions on B2B category pages to ensure that high-priority products appear first. Pinned products override the sorting order and always appear first in the order you define. By pinning products to category pages, you can prioritize high-margin items, contract SKUs, safety-critical products, or seasonal promotions without developer support. Pinning rules apply per category and can vary by store and locale.

While creating the Pin Products rule, keep these considerations in mind.

- You can create one pinning rule per category, pin up to 10 products per category, and control the order in which they appear.
- Pinning applies only to category pages, not search results.
- Pinning works only when shoppers view the default sort order of Best Match. If shoppers change the sort order, for example, to Price: Low to High, all products sort normally and pinning doesn't apply.
- You can preview your pinning rules without reindexing by selecting the category, locale, and date.
- If a product is both pinned and included in a boost and bury rule for the same category, the pinning is prioritized.
- For products grouped by parent or Best Match, pin either parent or variant products. Pinned products show as grouped tiles.
- For ungrouped products, pin variant products. Parent products don't appear on the product listing pages.

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Merchandising** | **Product Curation**.
3. Click **New Rule**.
4. Select the type as **Category**, and select a target.
5. Enter a name for the pinning rule.
6. Select a locale.
7. Select the configuration action as **Pin**.
8. Click **Pin Products**, and select up to ten products.
9. Reorder your product selection and save the rule.
10. Preview your rule to see how it affects product positioning.
    
    Rule changes appear on your storefront within 3-5 minutes.

#### See Also

- [Create Boost and Bury Rules](https://help.salesforce.com/s/articleView?id=commerce.comm_create_merchandising_rules.htm&release=264.0.0&type=5 "A strategic management of product listings in B2B makes sure that shoppers see the most relevant products first. Use boost and bury rules to align your search results and category pages with your business goals, like stock management, new product promotions, or selling high-value products. Select specific products manually or define attribute-based conditions to apply rules to matching products dynamically.")