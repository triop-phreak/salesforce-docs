---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e08d3115e3f0624c2ae552cca98f5cc1ddf635cbea6bb0833c1419bfaef795c
title: Considerations for B2B Commerce Product Bundles and Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_merchant_considerations_for_product_bundles_and_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_merchant_considerations_for_product_bundles_and_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3b2f0c314ef23a6a92ccc100ac52bc0f763d374f2ae8c7c13236d8797536263
description: A Commerce product bundle or set is a simple product that can contain simple products and variation products as child products. When you have bundles or sets and run Product Readiness for your catalog, Commerce checks for different product scenarios related to the parent and child products. Certain scenarios limit readiness. Before you create and configure a product bundle or product set for your store, keep these considerations in mind to increase readiness and support for other features, like search.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Considerations for B2B Commerce Product Bundles and Sets

A Commerce product bundle or set is a simple product that can contain simple products and variation products as child products. When you have bundles or sets and run Product Readiness for your catalog, Commerce checks for different product scenarios related to the parent and child products. Certain scenarios limit readiness. Before you create and configure a product bundle or product set for your store, keep these considerations in mind to increase readiness and support for other features, like search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

 
| Consideration | More Information |
| --- | --- |
| For bundles containing simple products, mark both the parent product and child products as active. | [Products](https://help.salesforce.com/s/articleView?id=commerce.comm_products_intro.htm&type=5&language=en_US) |
| For bundles containing variation products, mark both the variation product and its parent product as active. | [Product Variations and Attributes](https://help.salesforce.com/s/articleView?id=commerce.comm_var_att_intro.htm&type=5&language=en_US) |
| Bundles can be simple products only. | A bundle can be a simple product only. Bundles can’t be a variation products or variation parents. To make different bundles, create a separate bundle. |
| Assign a parent product and its child products to the store catalog. Assign parent products and child products to categories associated with the store catalog. However, parent and child products need not be in the same category. | To use a product set in multiple stores, assign the product set and its child products to categories from the catalogs for each store. See [Catalogs for a Store](https://help.salesforce.com/s/articleView?id=commerce.comm_catalogs_intro.htm&type=5&language=en_US) and [Product Categories](https://help.salesforce.com/s/articleView?id=commerce.comm_categories_intro.htm&type=5&language=en_US). |
| A bundle’s parent product must be entitled for a shopper or buyer to view all the products in the bundle. To sell the child products separately, add an entitlement policy and price book to each child component. | [Entitlement Policies](https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies_intro.htm&type=5&language=en_US) |
| Assign product sets and their child products to the same entitlement policy as your store. | To use a product set in multiple stores, assign one entitlement policy per store. See [Entitlement Policies](https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies_intro.htm&type=5&language=en_US). |
| Set the Quantity Scaling Method for child products to proportional. | When you edit individual child product settings, make sure that the quantity for child products ties proportionally to the quantity of the bundle. For example, if you set a child product’s quantity to 2 and increase the bundle quantity from 1 to 2, the child product’s quantity increases to 4. See [Create and Configure a Product Bundle for a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_and_configure_a_product_bundle.htm&type=5&language=en_US). |
| Set pricing for child products to inclusive. | Inclusive pricing makes sure that the price of the child product isn't listed with the bundle. See [Create and Configure a Product Bundle for a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_and_configure_a_product_bundle.htm&type=5&language=en_US). |
| A product bundle can include up to 200 child products. A product set can include up to 100 child products. A live storefront can display a max of 20 child products at a time. | To increase this limit, contact Salesforce Customer Support. |
| If a new product bundle or set isn’t immediately visible in your store, update your store’s search index. | [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&type=5&language=en_US) |
| Search results only match queries for the bundle’s parent product. | For example, you create a product bundle named Shirts. Within the product bundle, you include red shirts, yellow shirts, and blue shirts. If you search for yellow, the search doesn't return a match. Einstein semantic search includes bundles. See [AI-Powered Search for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_ai_search.htm&type=5&language=en_US). |
| To make it easy for customers to add product bundles to their carts directly from the search results page, configure the Add to Cart button on the Results or Results Grid component in your store. | [Enable Customers to Add Products to Their Cart from Search Results](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_add_to_cart_button.htm&type=5&language=en_US) |
| A bundle is promoted at the parent level. You can’t promote child products within a bundle, and child products within a bundle can't contribute to a qualifying criteria for a promotion. | [Considerations for Commerce Promotions](https://help.salesforce.com/s/articleView?language=en_US&id=sf.comm_promotions_get_to_know.htm) |
| Product bundles and sets are fully supported for inventory. | [Set Up Inventory for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_inventory.htm&release=264.0.0&type=5 "To integrate inventory with your store, use Omnichannel Inventory or a custom provider. Use the Commerce Setup Assistant to quickly configure default settings in Omnichannel Inventory. You can also manually configure your store to add custom integrations.") |
| You can’t nest bundles. | For example, you can’t add an existing product bundle as a child product to a new bundle. |
| Enable the Cart Calculate API (CCA) | As of the Spring '24 release, CCA is enabled by default for LWR stores. See [Cart Calculate API](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/cart-calculate-api.html?q=CCA). |
| You can use bundles with the Salesforce Order Management service flows and Salesforce Routing. | If you’ve made copies of these flows before Spring ’25, download the [Order Routing Package](https://help.salesforce.com/s/articleView?id=commerce.om_package_links.htm&language=en_US) again and [configure your flows for bundles](https://help.salesforce.com/s/articleView?id=commerce.om_flow_enable_product_bundles.htm&language=en_US). |

#### See Also

- [Create and Configure a Product Bundle](https://help.salesforce.com/s/articleView?id=commerce.comm_create_and_configure_a_product_bundle.htm&type=5&language=en_US)
- [Create and Configure a Product Set](https://help.salesforce.com/s/articleView?id=commerce.comm_create_and_configure_a_product_set.htm&type=5&language=en_US)