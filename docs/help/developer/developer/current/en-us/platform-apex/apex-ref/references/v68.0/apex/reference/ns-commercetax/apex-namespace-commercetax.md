---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e8e1f37fea9e6b1f63e38a747473ae43449c96c04bfaea007abaf75cb36e077
title: CommerceTax Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/apex-namespace-commercetax.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-commercetax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c01020354d3752e7f631add54ce5dc094f57c04bdef06ba25124158e9f4800a1
products:
  - Salesforce Platform
---

# CommerceTax Namespace

Manage the communication between Salesforce and an external tax engine.

The `CommerceTax` namespace includes these classes.

-   **[AbstractTransactionResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/abstracttransactionresponse/apex-class-commercetax-abstracttransactionresponse.md#abstracttransactionresponse-class)**  


    Abstract class that contains methods for setting tax fields based on the external tax provider's response. Response classes that extend `AbstractTransactionResponse` inherit these methods.

-   **[AddressesResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/addressesresponse/apex-class-commercetax-addressesresponse.md#addressesresponse-class)**  


    Sets the tax address fields based on a response from the external tax engine. Contains setter methods for the Ship From, Ship To, and Sold To addresses.

-   **[AddressResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/addressresponse/apex-class-commercetax-addressresponse.md#addressresponse-class)**  


    Contains a location code sent from the external tax engine.

-   **[AmountDetailsResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/amountdetailsresponse/apex-class-commercetax-amountdetailsresponse.md#amountdetailsresponse-class)**  


    Sets tax amount fields based on a response from the external tax engine.

-   **[CalculateTaxRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/calculatetaxrequest/apex-class-commercetax-calculatetaxrequest.md#calculatetaxrequest-class)**  


    Represents a request to an external tax engine to calculate tax. Extends the [TaxTransactionRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/taxtransactionrequest/apex-class-commercetax-taxtransactionrequest.md#taxtransactionrequest-class) class and is the top-level request class.

-   **[CalculateTaxResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/calculatetaxresponse/apex-class-commercetax-calculatetaxresponse.md#calculatetaxresponse-class)**  


    Sets the values of the tax transaction following a response from the external tax engine. Extends the [AbstractTransactionResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/abstracttransactionresponse/apex-class-commercetax-abstracttransactionresponse.md#abstracttransactionresponse-class) class and is the top-level response class.

-   **[CalculateTaxType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/calculatetaxtype/apex-enum-commercetax-calculatetaxtype.md)**  


    Shows whether a tax calculation request is for estimated or actual tax.

-   **[CustomTaxAttributesResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/customtaxattributesresponse/apex-class-commercetax-customtaxattributesresponse.md#customtaxattributesresponse-class)**  


    Sets additional data or custom attributes in the tax response.

-   **[ErrorResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/errorresponse/apex-class-commercetax-errorresponse.md#errorresponse-class)**  


    Use to respond with an error after receiving errors from the PaymentGatewayAdapter methods of the [CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercepayments/apex-namespace-commercepayments.md) namespace, such as request-forbidden responses, custom validation errors, or expired API tokens.

-   **[HeaderTaxAddressesRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/headertaxaddressesrequest/apex-class-commercetax-headertaxaddressesrequest.md#headertaxaddressesrequest-class)**  


    Captures the address values that are applicable for the quote or order transaction.

-   **[ImpositionResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/impositionresponse/apex-class-commercetax-impositionresponse.md#impositionresponse-class)**  


    Stores details of tax impositions from the external tax engine.

-   **[JurisdictionResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/jurisdictionresponse/apex-class-commercetax-jurisdictionresponse.md#jurisdictionresponse-class)**  


    Stores details from the external tax engine about the tax jurisdiction used in the tax calculation process. A tax jurisdiction represents a government entity that collects tax.

-   **[LineItemResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/lineitemresponse/apex-class-commercetax-lineitemresponse.md#lineitemresponse-class)**  


    Response class that stores details of a list of one or more line items on which the tax engine has calculated tax.

-   **[LineTaxAddressesRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/linetaxaddressesrequest/apex-class-commercetax-linetaxaddressesrequest.md#linetaxaddressesrequest-class)**  


    Stores details of the addresses applied per line item in a tax calculation request.

-   **[RequestType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/requesttype/apex-enum-commercetax-requesttype.md)**  


    Shows the type of tax request made to the tax engine.

-   **[ResultCode Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/resultcode/apex-enum-commercetax-resultcode.md)**  


    Code that represents the results of a tax request made to the tax engine.

-   **[RuleDetailsResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/ruledetailsresponse/apex-class-commercetax-ruledetailsresponse.md#ruledetailsresponse-class)**  


    Contains details about the tax rules used for tax calculation.

-   **[TaxAddressesRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxaddressesrequest/apex-class-commercetax-taxaddressesrequest.md#taxaddressesrequest-class)**  


    Contains methods to get and set tax address values.

-   **[TaxAddressRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)**  


    Contains address details used for tax calculation.

-   **[TaxApiException Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxapiexception/apex-class-commercetax-taxapiexception.md#taxapiexception-class)**  


    Contains details about any exceptions during the tax calculation process. Extends the `ApexBaseException` class.

-   **[TaxCustomerDetailsRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxcustomerdetailsrequest/apex-class-commercetax-taxcustomerdetailsrequest.md#taxcustomerdetailsrequest-class)**  


    Contains customer details used in tax calculation.

-   **[TaxDetailsResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxdetailsresponse/apex-class-commercetax-taxdetailsresponse.md#taxdetailsresponse-class)**  


    Stores details of the tax values that an external tax engine calculates in response to a tax calculation request.

-   **[TaxEngineAdapter Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxengineadapter/apex-interface-commercetax-taxengineadapter.md#taxengineadapter-interface)**  


    Retrieves information from the tax engine and evaluates the information to define tax details.

-   **[TaxEngineContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxenginecontext/apex-class-commercetax-taxenginecontext.md#taxenginecontext-class)**  


    Wrapper class that stores details about the type of a tax calculation request.

-   **[TaxLineItemRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxlineitemrequest/apex-class-commercetax-taxlineitemrequest.md#taxlineitemrequest-class)**  


    Contains line item details of a tax request.

-   **[TaxSellerDetailsRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxsellerdetailsrequest/apex-class-commercetax-taxsellerdetailsrequest.md#taxsellerdetailsrequest-class)**  


    Contains tax code details used in the tax calculation request.

-   **[TaxTransactionRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxtransactionrequest/apex-class-commercetax-taxtransactionrequest.md#taxtransactionrequest-class)**  


    Abstract class for storing customer details used in tax calculation and estimation requests.

-   **[TaxTransactionStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxtransactionstatus/apex-enum-commercetax-taxtransactionstatus.md)**  


    Shows whether the tax transaction has been committed or uncommitted.

-   **[TaxTransactionType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commercetax/taxtransactiontype/apex-enum-commercetax-taxtransactiontype.md)**  


    Shows whether the tax transaction is for a credit or debit transaction.


