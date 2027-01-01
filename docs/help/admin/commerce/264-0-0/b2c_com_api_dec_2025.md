---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4a0921d12a3dc5b4725552aa01149997ab3ed787a49b21b15c3bf2d6659cdff
title: December 2025
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_com_api_dec_2025.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_com_api_dec_2025.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f6731f8c8d3782e3fd7af4e69642a283e0684d316f48fdcb61d5e31794c3fa9
description: SCAPI Release
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# December 2025

SCAPI Release

With B2C Commerce version 26.1:

- Added Custom APIs to the [Timeouts API](https://developer.salesforce.com/docs/commerce/commerce-api/references/timeouts?meta=Summary). This allows configuration of request timeouts for Custom API requests up to a maximum of 120 seconds.
- New SCAPI APIs and endpoints:
    - [Customers](https://developer.salesforce.com/docs/commerce/commerce-api/references/customers?meta=Summary)
        - PUT customer-groups/{customerGroupId}/members
            - Adds multiple customers to a customer group by their customer numbers in a single batch operation.
        - DELETE customer-groups/{customerGroupId}/members
            - Removes multiple customers from a customer group by their customer numbers in a single batch operation.
        - GET /customer-groups
            - Retrieves customer groups with support for pagination (offset/limit) and field selection via the select parameter.
    - [Price Books](https://developer.salesforce.com/docs/commerce/commerce-api/references/price-books?meta=Summary)
        - POST /price-book-search
            - Searches for price books using query-based criteria, enabling discovery and filtering of price book configurations.
    - [Products](https://developer.salesforce.com/docs/commerce/commerce-api/references/products?meta=Summary)
        - POST /unassigned-product-search
            - Searches for products that aren't assigned to any catalog.
    - [SCAPI Schemas](https://developer.salesforce.com/docs/commerce/commerce-api/references/scapi-schemas?meta=Summary)
        - GET /schemas
            - Retrieves a list of available SCAPI OAS schemas.
        - GET /schemas/{apiFamily}/{apiName}/{apiVersion}
            - Retrieves the OAS schema identified by API family, name, and version.
    - [Shopper Experience](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-experience?meta=Summary)
        - GET /contents/{id}
            - Retrieves a single content asset by ID with optional locale parameter for localized content.
        - GET /contents
            - Retrieves multiple content assets by their IDs in a single batch request, supporting locale-based content retrieval.
        - GET /folders/{id}
            - Retrieves a content folder by ID with support for hierarchical navigation via the levels parameter and optional locale.
        - GET /folders
            - Retrieves multiple content folders by their IDs in batch, with support for hierarchical levels and localization.
        - GET content-search
            - Searches content assets using query parameters with support for sorting, pagination (offset/limit), refinements, and locale-specific results.
    - [Shopper Customers](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-customers?meta=Summary)
        - GET /product-lists/{listId}/items
            - Retrieves all items in a product list, for example: wish list and gift registry, with support for expansion parameters to include product details, availability, images, and prices.
    - [Shopper Payments](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-payments?meta=Summary)
    - [Shopper Products](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-products)
        - New expansion shipping\_methods for /products and /products/{id}. Adds shipping method information to product responses, allowing clients to retrieve available shipping options for products.
        - New expansion set\_products and bundled\_products for /products. Enables retrieval of product set members and bundled product details within product responses.
    - [Sites](https://developer.salesforce.com/docs/commerce/commerce-api/references/sites?meta=Summary)
        - POST /site-search
            - Searches for sites using a query-based search with configurable search criteria in the request body.