---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a4b6612f9830e0bd7fcf5b22490c9004302143a0e8a4b76836cccf4a3779289
title: PlaceQuote Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/apex-namespace-placequote.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-namespace-placequote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00e5c966b74846885dba56272e83e84995fac04f3e583c103c8ced30137c86a1
products:
  - Revenue Cloud
---

# PlaceQuote Namespace

The `PlaceQuote` namespace provides classes and methods to create or update quotes with pricing preferences and configuration options.

**note:** This namespace has been deprecated as of API version 63.0. In API version 63.0 and later, use the new [RevSalesTrxn](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_RevSalesTrxn.htm) namespace.

The `PlaceQuote` namespace includes these classes.

-   **[CatalogRatesPreferenceEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/guide/catalogratespreferenceenum/apex-enum-placequote-catalogratespreferenceenum.md)**  


    Specifies the rate card entries defined in the catalog that must be fetched for quote line items, with usage-based selling during the quote creation process.

-   **[ConfigurationInputEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/guide/configurationinputenum/apex-enum-placequote-configurationinputenum.md)**  


    Specifies the configuration input for the request to place a quote.

-   **[ConfigurationOptionsInput Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/configurationoptionsinput/apex-class-placequote-configurationoptionsinput.md#configurationoptionsinput-class)**  


    Contains methods and properties to set the configuration options for the input to the product configurator.

-   **[GraphRequest Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/graphrequest/apex-class-placequote-graphrequest.md#graphrequest-class)**  


    Contains constructors and properties to set the graph ID and a list of records to be ingested. The list of records is specified in a key-value map format that contains the field values of an order.

-   **[PlaceQuoteException Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/placequoteexception/apex-class-placequote-placequoteexception.md#placequoteexception-class)**  


    Contains methods to hold the exception details for the place quote request.

-   **[PlaceQuoteResponse Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/placequoteresponse/apex-class-placequote-placequoteresponse.md#placequoteresponse-class)**  


    Contains properties to hold the response to the place quote request.

-   **[PlaceQuoteRLMApexProcessor Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/placequoterlmapexprocessor/apex-class-placequote-placequoterlmapexprocessor.md#placequoterlmapexprocessor-class)**  


    Contains methods to place a quote with details of the graph request, pricing preferences, and configuration options.

-   **[PricingPreferenceEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/guide/pricingpreferenceenum/apex-enum-placequote-pricingpreferenceenum.md)**  


    Specifies the pricing preference during the create quote process.

-   **[RecordResource Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/recordresource/apex-class-placequote-recordresource.md#recordresource-class)**  


    Contains constructors and properties to create a record object from the field values of a quote.

-   **[RecordWithReferenceRequest Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/recordwithreferencerequest/apex-class-placequote-recordwithreferencerequest.md#recordwithreferencerequest-class)**  


    Contains constructors and properties to associate a record object with a reference identifier.


