---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1710132aa2d2ae53de35475aeda010dbfd43f00b75732a3e0d1c7b259c728b6e
title: Configure Event Streams and Data Models for Maximize Revenue with Promotions Recommenders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_event_streams_and_data_models_for_max_rev_with_prom.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_event_streams_and_data_models_for_max_rev_with_prom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab4d89b7140830ca0dc5affb1977e3417b2c1cc7e1eedfa2204817b83595edcf
description: Set up the required event streams and data models to enable the Maximize Revenue with Promotion recommender to surface high-impact offers based on real-time engagement and purchase patterns.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Event Streams and Data Models for Maximize Revenue with Promotions Recommenders

Set up the required event streams and data models to enable the Maximize Revenue with Promotion recommender to surface high-impact offers based on real-time engagement and purchase patterns.

1. To ingest promotion content into Data 360, create a data stream.
    - If your promotion content is stored in Salesforce, install the [Loyalty Management data bundle](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_mappings_loyalty_management.htm&type=5&language=en_US) or [Global Promotions data bundle](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_setup_data_cloud_kit_components.htm&type=5&language=en_US).
    - If your promotion content is stored outside the Promotions object in Salesforce, [Configure and Map Data Streams](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_configure_and_map_data_streams.htm&release=264.0.0&type=5 "Installing the data kits add the objects and fields that store marketing data. However, the data kits only deploy datastreams used for analytics and attribution. To bring external data and make it available to your marketing tools and processes, you must deploy data streams and map them to the Data 360 objects.") from the source and map the resulting data to the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-promotion-dmo.html?q=promotion) in Data Cloud.
2. From the SDK event stream, data streams from offline purchases, or both, record the use of promotions tied to product orders and other engagements.
    
    - For promotions based on the overall order details, store Promotion ID in the ProductOrderEngagement DMO.
    - For promotions tied to a line item on the order, store `PromotionID` in the SalesOrderProductEngagement DMO.
    - To prioritize promotions with indirect relationship to products, store product interactions, such as browsing or adding to cart, as engagements in Product Browse and Shopping Cart Engagement DMOs.
    - For engagements where an individual interacts with a promotion directly, such as clicking to add a promotion, store promotion engagements in the Website Engagement DMO. Even if promotion data is not ingested for this purpose, we’ll need this DMO for configuration.
3. Ingest the following events from the SDK or through another data stream.
    
    | DMO | Purpose |
    | --- | --- |
    | ProductBrowseEngagement | To record product browse events |
    | ProductOrderEngagement | To record purchase orders and promotions that are used in the orders |
    | SalesOrderProductEngagement | To record purchase order line items and, if applicable, promotions that are tied directly to a line item |
    | ShoppingCartEngagement | To record addition and removal events on the shopping cart. Product ID can be recorded here to include line item details of an order, or you can capture the ProductId in ShoppingCartProductEngagement. |
    | ShoppingCartProductEngagement | (Optional) To record items that are added or removed from a shopping cart. You can use this DMO or ShoppingCartEngagement to record the item details. However, if you are planning to consider cases that require an engagement-aware cart, such as an abandoned cart, we recommend using ShoppingCartProductEngagement. |
    | Website Engagement | To record website engagement events, such as page browse, views, and clicks. If users can engage with promotions directly, for instance clicking to add a promotion, then we record such activities. |
    | Offer Product Order Engagement | To record the relationship between an order and promotions or offers applied to the order |
    | Offer Sales Order Product Engagement | To record the relationship between an order line items and promotions or offers applied to the order line items |
4. Map the promotion and engagement DMOs based on the table and your business needs.
    
    - For ProductOrderEngagement and SalesOrderProductEngagement, map Offer Product Order Engagement DMO and Offer Sales Order Product Engagement DMO, respectively. This creates a one to many relationship between the order and order line items.
    - Map Offer Product Order Engagement DMO and Offer Sales Order Product Engagement DMO to the Promotion DMO.
    - For ProductBrowseEngagement, ShoppingCartEngagement, and Website Engagement DMOs, record the promotion ID directly on the engagement record as it will maintain a one to one relationship. The promotionID on these DMOs must then map to the Promotion DMO directly.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:20%">
                <col style="width:20%">
                <col style="width:20%">
                <col style="width:20%">
                <col style="width:20%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30239e224">DMO</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30239e227">Field</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30239e230">Cardinality</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30239e233">Related DMO</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30239e236">Related Field</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e224 ">Product Order Engagement</td>

                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Individual ID</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Individual</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Individual.Id</td>

                </tr>
                <tr class="">
                  <td data-label="DMO" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d30239e224 ">Offer Product Order Engagement</td>

                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Product Order Engagement ID</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">ProductOrderEngagement</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Product Order Engagement ID</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Promotion ID</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Promotion</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Promotion ID</td>

                </tr>
                <tr class="">
                  <td data-label="DMO" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d30239e224 ">Offer Sales Order Product Engagement</td>

                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Sales Order Product Engagement ID</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Sales Order Product Engagement</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Sales Order Product Engagement ID</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Promotion ID</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Promotion</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Promotion ID</td>

                </tr>
                <tr class="">
                  <td data-label="DMO" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d30239e224 ">Sales Order Product Engagement</td>

                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Product Order Engagement</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Product Order Engagement</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Product Order Engagement.Id</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Product</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Product</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Product ID</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Individual ID</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Individual</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Individual ID</td>

                </tr>
                <tr class="">
                  <td data-label="DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e224 ">Product Browse Engagement</td>

                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Product SKU</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Product</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Product ID</td>

                </tr>
                <tr class="">
                  <td data-label="DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e224 ">Shopping Cart Engagement</td>

                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Product</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Product</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Product ID</td>

                </tr>
                <tr class="">
                  <td data-label="DMO" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d30239e224 ">Shopping Cart Product Engagement (optional)</td>

                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Individual ID</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Individual</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Individual ID</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Product</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Product</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Product SKU</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">ShoppingCartEngagementEventId</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Shopping Cart Engagement</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">ShoppingCartEngagementId</td>

                </tr>
                <tr class="">
                  <td data-label="DMO" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d30239e224 ">Website Engagement</td>

                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Individual ID</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Individual</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Individual ID</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Product</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Product</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Product ID</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e227 ">Promotion</td>

                  <td data-label="Cardinality" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e230 ">ManyToOne</td>

                  <td data-label="Related DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e233 ">Promotion</td>

                  <td data-label="Related Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30239e236 ">Promotion ID</td>

                </tr>
              </tbody>
            </table>

#### See Also

- [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-promotion-dmo.html?q=promotion)
- [Product Order Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product-order-engagement-dmo.html)
- [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-order-product-dmo.html)
- [Shopping Cart Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-shopping-cart-engagement-dmo.html)
- [Shopping Cart Product Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-shopping-cart-product-engagement-dmo.html)
- [Product Browse Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product-browse-engagement-dmo.html)
- [Website Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-website-engagement-dmo.html)
- [Offer Product Order Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerproductorderengagementdmo-dmo.html)
- [Offer Sales Order Product Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offersalesorderproductengagementdmo-dmo.html)