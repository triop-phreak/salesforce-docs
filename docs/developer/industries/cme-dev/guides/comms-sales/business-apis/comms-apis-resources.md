---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc1468c2d58f5c6d634b5e6471b473e5e91a989d905aa1c4e0e6c2949c7383dc
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/comms-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/comms-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 448dbe476e832c859ddf10e3f80fb05929ec8e2cc40e238042f0f818529592e1
products:
  - Industry Solutions
---

# Resources

Here’s a list of API resources available across CME Clouds on the Salesforce platform.

-   **[Retrieve Multiple Product Details (POST)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-bulk-product-details.md)**  


    Use the Bulk Product Details API to provide customers with details of multiple products for comparing features and prices side by side. The API gets the details of multiple products at once based on the product IDs provided. The API takes multiple product IDs as a request and provides the details of all products as per the requested resource.

-   **[Initiate Asset Amend (POST)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-consumer-initiate-amend.md)**  


    Initiate a consumer asset amendment request and return the resulting order or cart context from Revenue ARC.

-   **[Get Linear Relationship Candidates (GET)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-linear-relationship-candidates.md)**  


    Retrieve eligible related line items and applicable Relies On rules for a source line item.

-   **[Manage Links (POST)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-manage-link.md)**  


    Link or unlink related line items for one or more source line items under Relies On rules.

-   **[Manage Product Relationship Rules (POST)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-manage-product-relationship-rules.md)**  


    Create, update, or delete Product Relationship Rule records in a single all-or-nothing request.

-   **[Create Sales Transaction (POST)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-place-sales-transaction.md)**  


    Use the Place Sales Transaction API to create a sales transaction with integrated pricing and configuration, and manage the transaction throughout its lifecycle. This API enables users to create, configure, price, and tax a cart or an order efficiently. It offers significant performance and scalability by managing the state of the shopping session.

-   **[Search Product Relationship Rules (GET)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-product-relationship-rule.md)**  


    List or search Relies On product relationship rules in a quote or order using a single scope filter.

-   **[Manage Product Configuration (POST)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-product-configurator-configure.md)**  


    Use the Product Configuration API to retrieve and update a product’s configuration from a configurator. This API runs configuration rules and notifies users of any violations for changes to product bundles, attributes, or product quantities within a bundle. Additionally, this API gets pricing details for the configured bundle. The API takes a transaction line ID, transaction ID, correlation ID, and configurator options as a request and provides the details of updated product configuration in a configurator as per the requested resource.

-   **[Retrieve Product Details (POST)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-product-details.md)**  


    Use the Product Details API to provide customers with product details, such as attributes, hierarchy, or cardinality of individual product records or ‌‌bundle-based product records, such as price, features, terms, and eligibility rules. The API gets the product details based on a specified product ID. The API takes a product ID as a request and provides the details of catalogs, categories, or products as per the requested resource.

-   **[Get Redeemed Coupons (GET)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-redeemed-coupons.md)**  


    Retrieve coupons already redeemed on a transaction and the promotions those coupons apply to.

-   **[Retrieve Products List (POST)](https://developer.salesforce.com/docs/industries/cme-dev/guide/resources/connect-resources-products-list.md)**  


    Use the Products List API to retrieve a list of products for a specified catalog, category, or subcategory. As a composite Product Discovery API, it aggregates and returns relevant product data to support efficient browsing and selection.

-   **[Create Order (POST)](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-cart-order.md)**  


    Use the Create Order API to create an order from a cart ID. When you provide both the inputs, the cart ID takes precedence. This API runs in synchronous mode to support only one order. The API takes a cart ID as a request and creates an order from a webcart as per the requested resource.

-   **[Recipient Group](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-recipient-group.md)**  


    Update a recipient group by adding or removing recipients who are associated with offers or products that share the same configuration.

-   **[Split Quote Line Item](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-split-quote-line-item.md)**  


    Enable the splitting of a quote line item associated with a recipient group into multiple quote line items—one for each recipient within the group.


