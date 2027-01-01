---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a431a6d8c77b57f0ce9b8252a8dc437da5653e355862e2df659424178f8998c1
title: Product Recommendation Sources in B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_product_recommendation_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_product_recommendation_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fbe5ae3f85e56be0b022ce051f1430c139dd6ca8c643f2fe040fc31889e061c
description: Learn about the available recommendation sources and types for product recommendations in B2B stores. The Source setting defines the context used to generate recommendations, and the available Recommender options vary based on that selection. Select the right source for each page to deliver more relevant recommendations and improve the shopper experience.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Product Recommendation Sources in B2B Stores

Learn about the available recommendation sources and types for product recommendations in B2B stores. The Source setting defines the context used to generate recommendations, and the available Recommender options vary based on that selection. Select the right source for each page to deliver more relevant recommendations and improve the shopper experience.

  
| Source | Intended Page | Supported Recommenders |
| --- | --- | --- |
| No Anchor | Home, Search, Error, My Profile, Service Not Available | Recently Viewed, Top Selling, Personalized for Buyer |
| Product ID | Product | Recently Viewed, Similar Products, Complementary Products, Customers Also Bought, Featured Products |
| Products in Cart | Cart, Checkout, Order Confirmation | Recently Viewed, Similar Products, Complementary Products, Customers Also Bought |
| Products Viewed | Product | Recently Viewed, Similar Products, Complementary Products, Customers Also Bought, Featured Products |
| Category ID | Category | Most Viewed By Category, User-Defined Category |
| Category Viewed | Category | Most Viewed By Category, User-Defined Category |

#### See Also

- [Add Recommended Products to B2B Store Pages](https://help.salesforce.com/s/articleView?id=commerce.comm_add_recommended_products.htm&release=264.0.0&type=5 "Increase engagement by showing personalized product recommendations on your store pages. Use a Carousel component with the Product Recommendations data source to show dynamic suggestions based on shopper activity.")
- [LWR Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm&release=264.0.0&type=5 "B2B stores created with the unified Commerce Store template share the same Commerce components in Experience Builder.")