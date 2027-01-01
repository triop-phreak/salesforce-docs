---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d4ca1d2c42a813343f3ba650a92464a3147f83bad49795219913f431800210b
title: Add Recommended Products to B2B Store Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_add_recommended_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_add_recommended_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57bef60b31e7c435a2a235885c5d7ea6c3471204b25146bc5aeff3eba5e44fb5
description: Increase engagement by showing personalized product recommendations on your store pages. Use a Carousel component with the Product Recommendations data source to show dynamic suggestions based on shopper activity.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add Recommended Products to B2B Store Pages

Increase engagement by showing personalized product recommendations on your store pages. Use a Carousel component with the Product Recommendations data source to show dynamic suggestions based on shopper activity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. From your store, go to **Website Design** | **Experience Builder**.
2. Select the page where you want to add product recommendations.
3. From the Components panel, drag the **Carousel** component to the page.
4. Select the Carousel component and configure its properties:
    1. Set Data Source to **Product Recommendations**.
    2. For Source, select the anchor that determines which products to recommend. For example, select **Product Viewed** to show recommendations based on the current product.
    3. Select the type of recommendations to show. Options include Recently Viewed, Similar Products, Complementary Products, Customers Also Bought, and Featured Products.
    4. Use **Hide Fewer Than** to specify the minimum number of products required before the carousel appears. The default is 1.
5. From the Components panel, drag the **Product Card** component into the Carousel.
6. Configure product card properties to control which product details appear.
7. (Optional) To add a header to the recommendations section, drag a **Text Block** component above the Carousel and enter a title, such as Recently Viewed.
8. Preview your changes to verify that the recommendations appear correctly.
9. Publish your store to make the changes live.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note Product recommendations rely on shopper activity data. Sometimes, if there isn't enough data for the selected recommender, the carousel doesn't appear or shows fallback recommendations.

Shoppers see personalized product recommendations based on their activity and the selected recommender type, helping increase discovery and conversions.

#### See Also

- [Product Recommendation Sources in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_product_recommendation_sources.htm&release=264.0.0&type=5 "Learn about the available recommendation sources and types for product recommendations in B2B stores. The Source setting defines the context used to generate recommendations, and the available Recommender options vary based on that selection. Select the right source for each page to deliver more relevant recommendations and improve the shopper experience.")
- [LWR Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm&release=264.0.0&type=5 "B2B stores created with the unified Commerce Store template share the same Commerce components in Experience Builder.")