---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f84b400c47b62c258bded3d61dac3ac94812e2da3d56b47821261458d90b9ee9
title: Transaction Management Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/qoc-business-apis.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/qoc-business-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d733f585ee0e20c2771502571824797f215e1d05a5808f648b8a5f0a2c7da378
products:
  - Revenue Cloud
---

# Transaction Management Business APIs

Use the Transaction Management Business APIs to fetch instant pricing data on a quote or an order, to create a quote, or to create an order.

This table lists the available Transaction Management resources.

|Resource|Description|
|--------|-----------|
|[`/connect/revenue-management/assets/actions/amend`](https://developer.salesforce.com/docs/revenue/asset-lifecycle/business-apis/resources/connect-resources-assets-amend.md) (POST)|Initiate and execute the amendment of a quote or an order.|
|[`/connect/revenue-management/assets/actions/cancel`](https://developer.salesforce.com/docs/revenue/asset-lifecycle/business-apis/resources/connect-resources-assets-cancel.md) (POST)|Initiate and execute the cancellation of an asset.|
|[`/connect/revenue-management/assets/actions/renew`](https://developer.salesforce.com/docs/revenue/asset-lifecycle/business-apis/resources/connect-resources-assets-renew.md) (POST)|Initiate and execute the renewal of an asset.|
|[`/industries/cpq/quotes/actions/get-instant-price`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-cpq-instant-pricing.md) (POST)|Fetch instant pricing data on the quote or order line data grid and associated summary component. This API offers capabilities to either create a context or update the existing one based on the provided context ID.|
|[`/commerce/sales-orders/actions/place`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-place-order.md) (POST)|Place orders with integrated pricing, configuration, and validation, and manage them throughout their entire lifecycle. Additionally, update an order or insert order items.|
|[`/commerce/quotes/actions/place`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-place-quote.md) (POST)|Create a quote to discover and price products and services. Additionally, insert, update, or delete a quote line item.|
|[`/connect/revenue-management/sales-transaction-contexts/{resourceId}/actions/ramp-deal-create`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-ramp-deal.md) (POST)|Create a ramp deal for a customer on a product. Sales reps can use ramp deals to provide yearly deals to a customer, resulting in long-term revenue and customer relationship. A customer can create, update, or view multiple segments of periods for their subscription term with different attributes for each segment.|
|[`/connect/revenue-management/sales-transaction-contexts/{resourceId}/actions/ramp-deal-update`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-update-ramp-deal.md) (POST)|Modify a ramp deal in scenarios where a segment has updates such as quantity, discount, or date change.|
|[`/connect/revenue-management/sales-transaction-contexts/{resourceId}/actions/ramp-deal-view`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-view-ramp-deal.md) (GET)|View a ramp deal related to a quote line item or an order item.|
|[`/connect/revenue-management/sales-transaction-contexts/{resourceId}/actions/ramp-deal-delete`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-delete-ramp-deal.md) (POST)|Delete a ramp deal to convert a ramped product to include a single quote line item or order item.|
|[`/connect/rev/sales-transaction/actions/place`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-place-sales-transaction.md) (POST)|Create a sales transaction, such as an order or a quote, with integrated pricing and configuration. Also, update an order or a quote, and insert and delete order or quote line items to calculate the estimated tax.|
|[`/connect/rev/sales-transaction/actions/clone`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-clone-sales-transaction.md) (POST)|Create a clone of a sales transaction, such as a quote or an order. You can also clone a quote line item or an order item record with its related records and configurations.|
|[`/connect/rev/sales-transaction/actions/place-supplemental-transaction`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-place-supplemental-transaction.md) (POST)|Create a supplemental order or change orders after they are submitted for processing, such as during the fulfillment process.|
|[`/connect/revenue/transaction-management/sales-transactions/actions/read`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-read-sales-transaction.md) (POST)|Retrieve sales transaction data efficiently from an initialized or a hydrated context.|
|[`/global-promotions-management/promotions`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-promotions.md) (GET, POST, PUT)|Get rewards based on a product selling model template.|
|[`/revenue/transaction-management/sales-transactions/actions/get-eligible-promotions`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-eligible-promotions.md) (POST)|Get eligible promotions for line items within a quote or an order.|
|[`/revenue/transaction-management/assets/actions/swap`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-initiate-swap.md) (POST)|Exchange one product for another of equivalent or different value. The change is tracked as a swap request with linked asset actions and a net-zero order total where applicable. The API creates an amendment quote and order with order actions and quote action subtypes.|
|[`/revenue/transaction-management/assets/actions/upgrade`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-initiate-upgrade.md) (POST)|Move a lower-tier product to a higher-tier product. The change is tracked as an upgrade request with linked asset actions and quote or order line linkage for reporting and auditing. This API creates an amendment quote and order with order actions and quote action subtypes.|
|[`/revenue/transaction-management/assets/actions/downgrade`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-initiate-downgrade.md) (POST)|Move to a lower-tier or lower-value product. The change is tracked as a downgrade request with linked asset actions and quote or order line linkage for reporting and auditing. This API creates an amendment quote and order with downgrade-specific order actions and quote action subtypes.|

-   **[Resources](https://developer.salesforce.com/docs/revenue/revenue-management/guide/qoc-business-apis-rest-references.md)**  


    Learn more about the available Quote and Order Capture resources.

-   **[Request Bodies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/requests/qoc-api-requests.md)**  


    Learn more about the available API request bodies.

-   **[Response Bodies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/responses/qoc-api-responses.md)**  


    Learn more about the available response bodies.


**See Also**  


-   [*Connect REST API Developer Guide*: Introduction](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm)

