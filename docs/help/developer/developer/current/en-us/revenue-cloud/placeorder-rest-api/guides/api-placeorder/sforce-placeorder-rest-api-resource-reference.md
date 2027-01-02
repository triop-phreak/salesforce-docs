---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd8844ebaa46347ab9b3f51adeca0e6fbddef6a4e89c118fb40d81e589dcc262
title: Salesforce Place Order REST API Resource Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-resource-reference.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-resource-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9030530bbd6770bd66c68e06033721bd64e726f51005f90f9c1f1b0a3d4f197
products:
  - Revenue Cloud
---

# Salesforce Place Order REST API Resource Reference

Each Salesforce Place Order REST API resource is a URI used with an HTTP method (such as GET).

Resources for the Salesforce Place Order REST API are:

`/services/data/latest API version/commerce/sale`

-   **Supported HTTP Method**: [POST](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contractorder-post.md)
-   **Description**: Add new orders, order products, and custom objects to a new contract.

`/services/data/latest API version/commerce/sale/contract ID`

-   **Supported HTTP Method**: [PATCH, GET](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contractorder.md)
-   **Description**: Add new orders, order products, and custom objects to an existing contract. Retrieve a contract’s child orders, order products, and custom objects.

`/services/data/latest API version/commerce/sale/order`

-   **Supported HTTP Method**: [POST](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-standalone-post.md)
-   **Description**: Add new order products and custom objects to a new order.

`/services/data/latest API version/commerce/sale/order/order ID`

-   **Supported HTTP Method**: [PATCH, GET](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-standalone.md)
-   **Description**: Add new order products and custom objects to an existing order. Retrieve an order’s child order products and custom objects.

