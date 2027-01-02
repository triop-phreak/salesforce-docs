---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3636efd1006d4c76d855cd53bd14450c2164a7e3fb4b73dec0ca35d057b0f232
title: Importing Order Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-import-data.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-import-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6be34e0085638b2fe36d805c140e2350e670c58f7d14728dd87f9b55e2afa712
products:
  - Salesforce Order Management
---

# Importing Order Data

Salesforce Order Management handles order data imported from your storefront. You can bulk load historical order data from a legacy system into a new Order Management org or implement a custom import process for new orders from your storefront.

-   **[Importing Data into Order Management](https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-importing-data-into-data-mgmt.md)**  


    In Order Management, each order is represented by an OrderSummary record and a set of supporting records, such as OrderItemSummaries and OrderDeliveryGroupSummaries. When you import order data, you create the Order record and supporting records, including OrderItems and OrderDeliveryGroups. Then process the order with the Create Order Summary flow core action or API to create the OrderSummary and its supporting records.

-   **[Creating Order Summaries for Imported Orders](https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-creating-order-summaries-imported-orders.md)**  


    You can create order summaries for imported orders in a few ways.

-   **[Importing Custom Order Data](https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-importing-custom-order-data.md)**  


    To import custom order data, add a custom field to Order, OrderItem, or OrderDeliveryGroup and a matching custom field to the corresponding summary object. When you set the custom value on the base record, the Create Order Summary action or API copies it to the matching field on the corresponding summary record.

-   **[Importing Data When Using Salesforce B2C Commerce](https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-importing-data-using-b2c-commerce.md)**  


    If you import data that’s used by the B2C Commerce integration, such as product or shopper data, keep it synchronized with your B2C Commerce data. Otherwise, the integration can’t recognize it.

-   **[High-Scale Orders and Deduplication](https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-high-scale-deduplication.md)**  


    High-Scale Orders uses the Pending Order Summaries REST API to create summaries from order summary graphs. Entities included in the request parameter aren't subject to deduplication rules.


