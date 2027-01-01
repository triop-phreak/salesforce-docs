---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21f3af19e73013647aef73f3a6eaa00c04a5730a97a82cea762ca7045aab4376
title: Create Featured Product Collections for Your B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_featured_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_featured_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b44ecdd152546cbfd7490607ba71e13925b7e232479045d8b0de487402345627
description: Upsell or cross-sell your products by associating a product with up to 10 featured products. Create multiple user-defined collections, such as Complementary Products, Best Sellers, New Arrivals, and more. Showcase these static product recommendations on your B2B store's home page, product listing pages, or product detail pages.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create Featured Product Collections for Your B2B Store

Upsell or cross-sell your products by associating a product with up to 10 featured products. Create multiple user-defined collections, such as Complementary Products, Best Sellers, New Arrivals, and more. Showcase these static product recommendations on your B2B store's home page, product listing pages, or product detail pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you assign featured products to your product, see [Guidelines to Assign Featured Products to a Product](https://help.salesforce.com/s/articleView?id=commerce.comm_guidelines_featuredprod.htm&release=264.0.0&type=5 "Consider these validations when you’re assigning featured products to a product.").

- **[Guidelines to Assign Featured Products to a Product in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_guidelines_featuredprod.htm&release=264.0.0&type=5)**  
    Consider these validations when you’re assigning featured products to a product.

#### See Also

- [Show Product Collection from Any Category on the Home Page](https://help.salesforce.com/s/articleView?id=commerce.comm_featured_category.htm&release=264.0.0&type=5 "Show products from any category in a collection on your D2C store's the home page. For example, show all the new arrival products from a category by adding them to a Carousel component on the home page.")
- [Product Classes, Variations, and Attributes](https://help.salesforce.com/s/articleView?id=commerce.comm_product_class.htm&release=264.0.0&type=5 "A product class determines whether a product is sold individually or has variations. You can assign a product variation up to five attributes. Each variation has its own SKU so that you can track it.")

## Define Featured Product Collections for B2B Stores

1. From the Setup page, click **Object Manager**.
2. From the object management settings for Product Featured Product, go to **Fields & Relationships**.
3. Click **Featured Product Relationship Type**, and under Featured Product Relationship Type Picklist Values, click **New** and add picklist values that define your product collection.
4. Save your changes.

## Add Featured Products Related List for the Products Object

1. From the Setup page, click **Object Manager**.
2. From the object management settings for Product, go to **Page Layouts**.
3. Click **Commerce Product Layout**.
4. Click **Related Lists**.
5. Drag Featured Products to the Related Lists section.
6. Save your changes.

## Assign Featured Products to a Product in B2B Store

1. From your Commerce org, in the navigation sidebar, select a store from the Store dropdown.
2. Click **Merchandising** | **Products**, and select a product.
3. Click **Go to global product record**.
4. Under the Related tab, for Featured Products, click **New**.
5. Enter and select a featured product, select the relationship types, and enter the sequence for the featured product in the collection.![\[New Featured Product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_productfeaturedproduct.png)
6. Save your featured product.
7. Add up to 10 featured products.
    
    You can assign a product to multiple featured product collections.

## Show Featured Product Collection on Your B2B Store Home Page or Product Page

1. Go to your store, and from the navigation sidebar, click **Website Design**, and then click **Experience Builder**.
2. Add the featured product collection on your B2B store home page or product page.
    1. For a B2B store, from the Home or Product page, click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/community_builder_components_icon.png), enter and select **Grid**, and drag the Grid component to the page.
    2. For a D2C store, from the Home or Product page, click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/community_builder_components_icon.png), enter and select **Grid** or **Carousel**, and drag the component to the page.
3. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/community_builder_components_icon.png) again, enter and select **Product Card**, and drag the component within the Grid or Carousel component.
4. Click the Grid or the Carousel component block to edit.
5. Under the Settings tab, for the Data Source dropdown list, select **Product Recommendations**.
6. Select a source.
    - To show products based on the shopper's current exploration, select **Product Viewed**.
    - To show the featured products for a specific product, select **Product ID** and enter the ID.
        
        To find the Product ID, from your **Store** | **Merchandising** | **Products**, click a product, click **Go to global product record**, and from your browser URL, copy the Product ID at the end of the URL.
        
        ![Product ID in the URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_url_productid.png)
7. Select the Recommender as **Featured Products**.
8. From the Product Relationship dropdown list, select a featured product collection.
9. Highlight the Product Card component, and from the left menu, click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/exp_builder_pagestructure_icon.png), and change the Data Binding value from {!Item} to {!Recommendation}.
10. Preview and publish your store.

The store shows the featured product collection on your home page.![Featured Product Collection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_featuredproducts.png)