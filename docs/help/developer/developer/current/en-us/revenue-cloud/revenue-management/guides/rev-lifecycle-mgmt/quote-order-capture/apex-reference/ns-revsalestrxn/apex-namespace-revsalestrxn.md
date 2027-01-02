---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bd3e4c19db9c2a961129f2aa9642f372f58b51fb2dab8ccac3826cfb7cfd970
title: RevSalesTrxn Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/apex-namespace-revsalestrxn.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-namespace-revsalestrxn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7be7425a9d32dfa8be668c99ffad208f1f79c9a435fb3a243c4eb215d5bef6a3
products:
  - Revenue Cloud
---

# RevSalesTrxn Namespace

Create a sales transaction, such as a quote or an order, with integrated pricing and configuration. Additionally, update an order or a quote, and insert and delete order or quote line items to calculate the estimated tax.

The `RevSalesTrxn` namespace includes these classes.

-   **[CatalogRatesPreferenceEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/catalogratespreferenceenum/apex-enum-revsalestrxn-catalogratespreferenceenum.md)**  


    Specifies the rate card entries defined in the catalog that must be fetched for quote line items, with usage-based selling during the place sales transaction process.

-   **[ConfigurationExecutionEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/configurationexecutionenum/apex-enum-revsalestrxn-configurationexecutionenum.md)**  


    Specifies the configuration method for the place sales transaction request.

-   **[ConfigurationOptionsInput Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/configurationoptionsinput/apex-class-revsalestrxn-configurationoptionsinput.md#configurationoptionsinput-class)**  


    Contains methods and properties to set the configuration options for the input to the product configurator.

-   **[GraphRequest Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/graphrequest/apex-class-revsalestrxn-graphrequest.md#graphrequest-class)**  


    Contains constructors and properties to set the graph ID and a list of records to be ingested. The list of records is specified in a key-value map format that contains field values.

-   **[GroupRampActionEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/grouprampactionenum/apex-enum-revsalestrxn-grouprampactionenum.md)**  


    Specifies the action ‌that you want to perform on group ramp segments. Additionally, you can also convert a non-ramped group into a ramped group.

-   **[PersistPreferenceEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/persistpreferenceenum/apex-enum-revsalestrxn-persistpreferenceenum.md)**  


    Specifies whether to persist pricing changes for each sales transaction record. Available in API version 65.0 and later.

-   **[PlaceSalesTransactionException Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/placesalestransactionexception/apex-class-revsalestrxn-placesalestransactionexception.md#placesalestransactionexception-class)**  


    Contains methods to hold the exception details for the place sales transaction request.

-   **[PlaceSalesTransactionExecutor Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/placesalestransactionexecutor/apex-class-revsalestrxn-placesalestransactionexecutor.md#placesalestransactionexecutor-class)**  


    Contains methods to place a sales transaction with details of the graph request, pricing preferences, and configuration options.

-   **[PlaceSalesTransactionResponse Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/placesalestransactionresponse/apex-class-revsalestrxn-placesalestransactionresponse.md#placesalestransactionresponse-class)**  


    Contains properties to hold the response to the place sales transaction request.

-   **[PricingPreferenceEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/pricingpreferenceenum/apex-enum-revsalestrxn-pricingpreferenceenum.md)**  


    Specifies the pricing preference during the creation of a sales transaction.

-   **[RecordResource Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/recordresource/apex-class-revsalestrxn-recordresource.md#recordresource-class)**  


    Contains constructors and properties to create a record object from the field values of a sales transaction.

-   **[RecordWithReferenceRequest Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/recordwithreferencerequest/apex-class-revsalestrxn-recordwithreferencerequest.md#recordwithreferencerequest-class)**  


    Contains constructors and properties to associate a record object with a reference identifier.

-   **[TaxPreferenceEnum Enum](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsalestrxn/taxpreferenceenum/apex-enum-revsalestrxn-taxpreferenceenum.md)**  


    Specifies whether to execute or skip the tax calculation step for each sales transaction record. Available in API version 65.0 and later.


