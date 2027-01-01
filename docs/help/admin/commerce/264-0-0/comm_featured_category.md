---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38699f2fb4f78caabb764012aaaf7a3017a7e1a42ad29ce4a6190301d8b6233b
title: Show Product Collection from Any Category on the Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_featured_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_featured_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c19bb47caa3d70155508b11a6b3bc00d8ad96888a11e7ca182f419bfd6d58dd
description: Show products from any category in a collection on your D2C store's the home page. For example, show all the new arrival products from a category by adding them to a Carousel component on the home page.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Show Product Collection from Any Category on the Home Page

Show products from any category in a collection on your D2C store's the home page. For example, show all the new arrival products from a category by adding them to a Carousel component on the home page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. In the navigation sidebar, select a new store from the Store dropdown list.
2. From the navigation sidebar, click **Website Design**, and then click **Experience Builder**.
3. From the Home page, click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/community_builder_components_icon.png), enter and select **Carousel**, and drag the Carousel component to the home page.
4. Click the component block to edit.
5. Select the Data Source as **Product Recommendations**, and select a source.
    - To show products based on the category the shopper is exploring, select **Category Viewed**.
    - To show products based on Category ID, select **Category ID**, and enter the ID.
        
        To find the Category ID, go to **Store** | **Merchandising** | **Categories**, click a category, and from your browser URL, copy the Category ID at the end of the URL.
        
        ![Product Category in the URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_url_productcat.png)
6. Select the Recommender as **User-Defined Category**.
7. Preview and publish your store.

#### See Also

- [Create Featured Product Collections for Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_featured_products.htm&release=264.0.0&type=5 "Upsell or cross-sell your products by associating a product with up to 10 featured products. Create multiple user-defined collections, such as Complementary Products, Best Sellers, New Arrivals, and more. Showcase these static product recommendations on your B2B store's home page, product listing pages, or product detail pages.")