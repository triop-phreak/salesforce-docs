---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73edafa4b0bc348ca74da92d7586e61b9038f325e267c662b7f599e03be08aea
title: Where to Place B2C Commerce Einstein Product Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_recommenders_where_to_place.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders_where_to_place.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c83a204859b619a57bb0ee4b446e082d50c478425c2324305b22bcc16a5ccd7
description: Find which B2C Commerce Einstein recommender types work on each storefront page, and which content slot type to use in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Where to Place B2C Commerce Einstein Product Recommendations

Find which B2C Commerce Einstein recommender types work on each storefront page, and which content slot type to use in Business Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

This table lists storefront pages, the recommender types that each page supports, and the content slot type to use for each recommender.

      
| Storefront Page | Product to Product (Anchor ID: product ID required) | Products in a Category (Anchor ID: category ID required) | Products in All Categories (No Anchor Required) | Recently Viewed (No Anchor Required) | Complete the Set (Anchor ID: product ID required) | Content Slot Type in Business Manager |
| --- | --- | --- | --- | --- | --- | --- |
| Home page |   |   | ✓ | ✓ |   | Global |
| Category Landing page |   | ✓ |   | ✓ |   | Global |
| Category Landing page |   | ✓ |   | ✓ |   | Category |
| Product details page (PDP) | ✓ |   |   | ✓ | ✓ | Global |
| Cart | ✓ |   | ✓ | ✓ | ✓ | Global |
| Wishlist |   |   | ✓ | ✓ |   | Global |
| Checkout |   |   | ✓ | ✓ |   | Global |
| My Account |   |   | ✓ | ✓ |   | Global |
| My Recommendations |   |   | ✓ | ✓ |   | Global |
| 404 Error |   |   | ✓ | ✓ |   | Global |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Products in All Categories and Recently Viewed recommenders require no anchor, so they can appear on any page. Their recommendations aren't personalized to the product or category being viewed. On pages where an anchor is available, an anchor-based recommender produces more relevant results. If a page doesn't have product anchors, the recommendations don't generate and appear on the storefront.

#### See Also

- [B2C Commerce Einstein Recommender Types](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_types.htm&release=264.0.0&type=5 "B2C Commerce Einstein has five recommender types. Each type determines whether the recommender needs an anchor, and which strategies you can use.")
- [Show Product Recommendations in Content Slots in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_slots_for_predictive_recommendations.htm&release=264.0.0&type=5 "Create a slot configuration that points a content slot at a B2C Commerce Einstein recommender, so product recommendations appear in your storefront.")