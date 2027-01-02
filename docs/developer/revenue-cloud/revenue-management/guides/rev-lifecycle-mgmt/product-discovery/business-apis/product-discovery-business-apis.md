---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b32b78d9bd35f401e41e3b2665789c32420d16f841c56ea25c7a7a1a2c4830b
title: Product Discovery Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/product-discovery-business-apis.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-discovery-business-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 216d64a40440c195be888dde01242cda032257364698b232e92eeaf377f7afef
products:
  - Revenue Cloud
---

# Product Discovery Business APIs

Use the Product Discovery Business APIs, which are composite APIs, to search products or to discover catalogs, products, and categories during the product browsing experience.

This table lists the available Product Discovery resources.

|Resource|Description|
|--------|-----------|
|[`/connect/cpq/catalogs/{catalogId}`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-catalog-details.md) (POST)|Get catalog details for a specified catalog ID. This API is a composite API for Product Discovery.|
|[`/connect/cpq/catalogs`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-catalog-list.md) (POST)|Get a paginated list of catalogs. This API is a composite API for Product Discovery.|
|[`/connect/cpq/categories`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-categories-list.md) (POST)|Get a list of categories and subcategories of a specified catalog. This API is a composite API for Product Discovery.|
|[`/connect/cpq/categories/{categoryId}`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-category-details.md) (POST)|Get details of a category for a specified category ID. This API is a composite API for Product Discovery.|
|[`/connect/cpq/qualification`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-cpq-qualification.md) (POST)|Run the qualification procedure on a list of product IDs. This API is a composite API for Product Discovery.|
|[`/connect/cpq/products/search`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-global-search.md) (POST)|Retrieves a list of products based on a search query or search term. This API is a composite API for Product Discovery.|
|[`/connect/cpq/products/{productId}`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-product-details.md) (POST)|Get product details, such as attributes, hierarchy, or cardinality, for a specified product ID. This API is a composite API for Product Discovery.|
|[`/connect/cpq/products`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-products-list.md) (POST)|Get a list of products for a specified catalog, category, or subcategory. This API is a composite API for Product Discovery.|
|[`/connect/cpq/products/bulk`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-bulk-product-details.md) (POST)|Retrieve details for multiple products. This API is a composite API for Product Discovery.|
|[`/connect/cpq/products/guided-selection`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-guided-product-selection.md) (POST)|Retrieve a list of products based on the response identifier or search terms of a guided selection. Guided selection captures user requirements to show suitable products.|
|[`/revenue/product-discovery/products/recommendations`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-product-recommendations.md) (POST)|Get a list of recommended products based on your underlying business rules.|

-   **[Resources](https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-discovery-api-resources.md)**  


    Learn more about the available Product Discovery API resources.

-   **[Request Bodies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-discovery-api-requests.md)**  


    Learn more about the available Product Discovery API request bodies.

-   **[Response Bodies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-discovery-api-responses.md)**  


    Learn more about the available Product Discovery API response bodies.


