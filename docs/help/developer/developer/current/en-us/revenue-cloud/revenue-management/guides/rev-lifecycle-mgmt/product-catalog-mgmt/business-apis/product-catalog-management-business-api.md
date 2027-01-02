---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0239cd744a1206fb028fdba51ed9a8cb7cd7e8c310c38b0a8b6e994891a5402f
title: Product Catalog Management Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/product-catalog-management-business-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-business-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 128d5dedc59f67cca67e24e1de82fdb3499f09420387d47e6acfb618da77cc89
products:
  - Revenue Cloud
---

# Product Catalog Management Business APIs

Use primitive APIs of Product Catalog Management that serve catalog definitions to users or applications.

This table lists the available Product Catalog Management resources.

|Resource|Description|
|--------|-----------|
|[`/connect/pcm/catalogs`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-catalogs.md) (POST)|Retrieve, search, filter, or sort catalog records.|
|[`/connect/pcm/catalogs/{catalogId}`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-catalogs-by-id.md) (GET)|Retrieve details of catalog records based on a catalog ID.|
|[`/connect/pcm/catalogs/{catalogId}/categories`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-categories.md) (GET)|Retrieve the root-level categories of a catalog based on a catalog ID, or subcategories based on a parent category. You can also search, filter, or sort the categories.|
|[`/connect/pcm/categories/{categoryId}`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-category-by-id.md) (GET)|Retrieve details of individual category records based on a category ID.|
|[`/connect/pcm/products`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-products.md) (POST)|Retrieve products. You can also search, filter, or sort the products.|
|[`/connect/pcm/products/{productId}`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-product-by-id.md) (GET)|Retrieve details of individual product records or a bundle based on a product ID.|
|[`/revenue/product-catalog-management/product-classifications/details`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-product-classification.md) (POST)|Retrieve the details for a list of product classification records.|
|[`/revenue/product-discovery/products/recommendations`](https://developer.salesforce.com/docs/revenue/product-discovery/business-apis/resources/connect-resources-product-recommendations.md) (POST)|Get a list of recommended products based on your underlying business rules.|
|[`/revenue/product-configurator/rules/actions/execute`](https://developer.salesforce.com/docs/revenue/prod-configurator/business-apis/resources/connect-resources-config-rules.md) (POST)|This API is used in Product Catalog Management to disable rules, get product recommendations, and get message rules.|
|[`/connect/pcm/products/bulk`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-product-catalog-bulk-product-details.md) (POST)|Retrieve details for multiple products.|
|[`/connect/pcm/products/variants`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-product-variants.md) (POST)|Retrieve the variation product associated with one or more parent variant products.|
|[`/connect/pcm/index/configurations`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-index-configuration.md) (GET, PUT)|Retrieve the saved index configurations. Additionally, you can persist the index configuration.|
|[`/connect/pcm/relatedRecords/{entityName}`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-related-records.md) (POST)|Retrieve related ProductRampSegment or ProductUsageGrant records for Product2 object.|
|[`/connect/pcm/index/snapshots`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-snapshot-get.md) (GET)|Retrieve the created snapshots and snapshot indexes.|
|[`/connect/pcm/index/deploy`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-snapshot-deploy.md) (POST)|Create indexes for a snapshot. Indexes improve search results and make it easier to find products at run time through search terms.|
|[`/connect/pcm/index/setting`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-index-settings.md) (GET, PATCH)|Fetch and update settings related to indexing and search.|
|[`/connect/pcm/index/error`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-index-errors.md) (GET)|Get the count and details of the errors that occurred during the indexing process.|
|[`/connect/pcm/deep-clone`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-deep-clone.md) (POST)|Copy related records of an object along with the main product record.|
|[`/connect/pcm/unit-of-measure/info`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-unit-of-measure-info.md) (GET)|Get details about the unit of measure for a specific set of records.|
|[`/connect/pcm/unit-of-measure/rounded-data`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-unit-of-measure-rounded-data.md) (POST)|Round off and scale decimal data for a specific set of fields.|

-   **[Resources](https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-api-resources.md)**  


    Learn more about the available Product Catalog Management API resources.

-   **[Request Bodies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-api-requests.md)**  


    Learn more about the available Product Catalog Management API request bodies.

-   **[Response Bodies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-api-responses.md)**  


    Learn more about the available Product Catalog Management API response bodies.


**See Also**  


-   [*Connect REST API Developer Guide*: Introduction](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm)

