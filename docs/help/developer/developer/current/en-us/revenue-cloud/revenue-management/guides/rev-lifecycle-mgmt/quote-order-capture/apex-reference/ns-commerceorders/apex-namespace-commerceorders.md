---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3a1bd54d7f2f9d9fa97cfc8d7dfc0e5a57b7a9629a6cbf9ab979cd82b4b7cff
title: CommerceOrders Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-commerceorders/apex-namespace-commerceorders.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-namespace-commerceorders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2bab59f74b8b701c4805210dc44279a739af4c7973305fc7ff5bf3c986b23e5
products:
  - Revenue Cloud
---

# CommerceOrders Namespace

The `CommerceOrders` namespace provides classes and methods to place orders with integrated pricing, configuration, and validation.

**note:** This namespace has been deprecated as of API version 63.0. In API version 63.0 and later, use the new [RevSalesTrxn](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_RevSalesTrxn.htm) namespace.

The `CommerceOrders` namespace includes these classes.

-   **[CatalogRatesPreferenceEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/guide/catalogratespreferenceenum/apex-enum-commerceorders-catalogratespreferenceenum.md)**  


    Specifies the rate card entries defined in the catalog that must be fetched for order items, with usage-based selling during the order creation process.

-   **[ConfigurationInputEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/guide/configurationinputenum/apex-enum-commerceorders-configurationinputenum.md)**  


    Specifies the configuration input for the request to place an order.

-   **[ConfigurationOptionsInput Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/configurationoptionsinput/apex-class-commerceorders-configurationoptionsinput.md#configurationoptionsinput-class)**  


    Contains methods and properties to set the configuration options for the input to the product configurator.

-   **[GraphRequest Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/graphrequest/apex-class-commerceorders-graphrequest.md#graphrequest-class)**  


    Contains constructors and properties to set the graph ID and a list of records to be ingested. The list of records is specified in a key-value map format that contains the field values of an order.

-   **[PlaceOrderExecutor Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/placeorderexecutor/apex-class-commerceorders-placeorderexecutor.md#placeorderexecutor-class)**  


    Contains methods to place an order with details of the graph request, pricing preferences, and configuration options.

-   **[PlaceOrderResult Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/placeorderresult/apex-class-commerceorders-placeorderresult.md#placeorderresult-class)**  


    Contains properties to hold the response to the place order request.

-   **[PricingPreferenceEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/guide/pricingpreferenceenum/apex-enum-commerceorders-pricingpreferenceenum.md)**  


    Specifies the pricing preference during the create order process.

-   **[RecordResource Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/recordresource/apex-class-commerceorders-recordresource.md#recordresource-class)**  


    Contains constructors and properties to create a record object from field values of an order.

-   **[RecordWithReferenceRequest Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/recordwithreferencerequest/apex-class-commerceorders-recordwithreferencerequest.md#recordwithreferencerequest-class)**  


    Contains constructors and properties to associate a record object with a reference identifier.


