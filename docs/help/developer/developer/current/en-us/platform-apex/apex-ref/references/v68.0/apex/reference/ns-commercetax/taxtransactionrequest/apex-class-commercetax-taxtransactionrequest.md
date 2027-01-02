---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70ff16fbb43ee930ea169cd545a2d688ef209c2d5573897a7d449e47a2926fb0
title: TaxTransactionRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/taxtransactionrequest/apex-class-commercetax-taxtransactionrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-taxtransactionrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cca950061a3dae8e0838eb206c2c8fd4159aa872f86ca8de082ae546ccb9f37
products:
  - Salesforce Platform
---

# TaxTransactionRequest Class

Abstract class for storing customer details used in tax calculation and estimation requests.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Usage

Specify the `CommerceTax` namespace when creating an instance of this class. The constructor of this class takes no arguments. For example, let's say you create an instance of `CalculateTaxRequest` class, which extends the `TaxTransactionRequest` class.



-   **[TaxTransactionRequest Constructors](#taxtransactionrequest-constructors)**  


    Learn more about the available constructors with the `TaxTransactionRequest` class.

-   **[TaxTransactionRequest Properties](#taxtransactionrequest-properties)**  


    Learn more about the available properties with the `TaxTransactionRequest` class.

-   **[TaxTransactionRequest Methods](#taxtransactionrequest-methods)**  


## TaxTransactionRequest Constructors

Learn more about the available constructors with the `TaxTransactionRequest` class.

The `TaxTransactionRequest` class includes these constructors.

-   **[TaxTransactionRequest(addresses, currencyIsoCode, customerDetails, description, documentCode, referenceDocumentCode, transactionDate, effectiveDate, lineItems, referenceEntityId, sellerDetails, customTaxAttributes)](#taxtransactionrequestaddresses-currencyisocode-customerdetails-description-documentcode-referencedocumentcode-transactiondate-effectivedate-lineitems-referenceentityid-sellerdetails-customtaxattributes)**  


    Initializes the request for the tax transaction. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `TaxTransactionRequest(addresses, currencyIsoCode, customerDetails, description, documentCode, referenceDocumentCode, transactionDate, effectiveDate, lineItems, referenceEntityId, sellerDetails, customTaxAttributes)`

Initializes the request for the tax transaction. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global TaxTransactionRequest(commercetax.HeaderTaxAddressesRequest addresses, String currencyIsoCode, commercetax.TaxCustomerDetailsRequest customerDetails, String description, String documentCode, String referenceDocumentCode, Datetime transactionDate, Datetime effectiveDate, List<commercetax.TaxLineItemRequest> lineItems, String referenceEntityId, commercetax.TaxSellerDetailsRequest sellerDetails,Map<String,Object> customTaxAttributes)`



#### Parameters

-   **_addresses_**:

    Type: [HeaderTaxAddressesRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/headertaxaddressesrequest/apex-class-commercetax-headertaxaddressesrequest.md#headertaxaddressesrequest-class)

    Tax addresses, such as Ship To and Bill From.

-   **_currencyIsoCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Three-letter ISO 4217 currency code associated with the `TaxTransactionRequest`.

-   **_customerDetails_**:

    Type: [TaxCustomerDetailsRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxcustomerdetailsrequest/apex-class-commercetax-taxcustomerdetailsrequest.md#taxcustomerdetailsrequest-class)

    Customer information used in tax calculation.

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Optional user-defined description for providing more information about the tax transaction request.

-   **_documentCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Code

    for documents that are used to provide more information in the tax calculation process.

-   **_referenceDocumentCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Identifier that combines

    the original invoice ID, previous tax transaction type, and tax engine ID, used in tax calculations for negative invoice lines. For example, a referenceDocumentCode parameter value `3ttxx00000004Bh_Debit-4wAxx0000000001EAA` indicates `3ttxx00000004Bh` is the original invoice ID and `4wAxx0000000001EAA` is the tax engine ID.

-   **_transactionDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    The date that the tax transaction occurred.

-   **_effectiveDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    The date that the tax transaction takes effect. User-defined and used only for reporting purposes.

-   **_lineItems_**:

    Type: List\<[TaxLineItemRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxlineitemrequest/apex-class-commercetax-taxlineitemrequest.md#taxlineitemrequest-class)\>

    A list of line items on which tax is calculated.

-   **_referenceEntityId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of an object related to the line items sent for tax calculation.

-   **_sellerDetails_**:

    Type: [TaxSellerDetailsRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxsellerdetailsrequest/apex-class-commercetax-taxsellerdetailsrequest.md#taxsellerdetailsrequest-class)

    Contains tax code information used in a tax calculation request.

-   **_customTaxAttributes_**:

    Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\> Customised tax contract to include additional attributes at the header level.


## TaxTransactionRequest Properties

Learn more about the available properties with the `TaxTransactionRequest` class.

The `TaxTransactionRequest` class includes these properties.

-   **[addresses](#addresses)**  


    A list of addresses (such as Ship To and Sold To) used as part of the tax transaction.

-   **[currencyIsoCode](#currencyisocode)**  


    Three-letter ISO 4217 currency code associated with the `TaxTransactionRequest`.

-   **[customerDetails](#customerdetails)**  


    Customer information used in tax calculation.

-   **[customTaxAttributes](#customtaxattributes)**  


    Customised tax contract to include additional attributes at the header level.

-   **[description](#description)**  


    Optional user-defined description for providing more information about the tax transaction request.

-   **[documentCode](#documentcode)**  


    Code for documents used to provide more information in the tax calculation process.

-   **[effectiveDate](#effectivedate)**  


    The date that the tax transaction takes effect. User-defined and used only for reporting purposes.

-   **[lineItems](#lineitems)**  


    A list of line items on which tax will be calculated.

-   **[referenceDocumentCode](#referencedocumentcode)**  


    Identifier that combines the original invoice ID, previous tax transaction type, and tax engine ID, used in tax calculations for negative invoice lines.

-   **[referenceEntityId](#referenceentityid)**  


    ID of an object related to the line items sent for tax calculation.

-   **[sellerDetails](#sellerdetails)**  


    Contains tax code information used in a tax calculation request.

-   **[transactionDate](#transactiondate)**  


    The date that the tax transaction occurred.


### `addresses`

A list of addresses (such as Ship To and Sold To) used as part of the tax transaction.

#### Signature

`global commercetax.HeaderTaxAddressesRequest addresses {get; set;}`



#### Property Value

Type: [HeaderTaxAddressesRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/headertaxaddressesrequest/apex-class-commercetax-headertaxaddressesrequest.md#headertaxaddressesrequest-class)

### `currencyIsoCode`

Three-letter ISO 4217 currency code associated with the `TaxTransactionRequest`.

#### Signature

`global String currencyIsoCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `customerDetails`

Customer information used in tax calculation.

#### Signature

`global CommerceTax.TaxCustomerDetailsRequest customerDetails {get; set;}`



#### Property Value

Type: [TaxCustomerDetailsRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxcustomerdetailsrequest/apex-class-commercetax-taxcustomerdetailsrequest.md#taxcustomerdetailsrequest-class)

### `customTaxAttributes`

Customised tax contract to include additional attributes at the header level.

#### Signature

`global commercetax.TaxTransactionRequest customTaxAttributes {get; set;}`



#### Property Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object>

### `description`

Optional user-defined description for providing more information about the tax transaction request.

#### Signature

`global String description {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `documentCode`

Code for documents used to provide more information in the tax calculation process.

#### Signature

`global String documentCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `effectiveDate`

The date that the tax transaction takes effect. User-defined and used only for reporting purposes.

#### Signature

`global Datetime effectiveDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `lineItems`

A list of line items on which tax will be calculated.

#### Signature

`global List<CommerceTax.TaxLineItemRequest> lineItems {get; set;}`



#### Property Value

Type: List\<[TaxLineItemRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxlineitemrequest/apex-class-commercetax-taxlineitemrequest.md#taxlineitemrequest-class)>

### `referenceDocumentCode`

Identifier that combines the original invoice ID, previous tax transaction type, and tax engine ID, used in tax calculations for negative invoice lines.

For example, a referenceDocumentCode parameter value `3ttxx00000004Bh_Debit-4wAxx0000000001EAA` indicates `3ttxx00000004Bh` is the original invoice ID and `4wAxx0000000001EAA` is the tax engine ID.

#### Signature

`global String referenceDocumentCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `referenceEntityId`

ID of an object related to the line items sent for tax calculation.

#### Signature

`global String referenceEntityId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `sellerDetails`

Contains tax code information used in a tax calculation request.

#### Signature

`global commercetax.TaxSellerDetailsRequest sellerDetails {get; set;}`



#### Property Value

Type: [TaxSellerDetailsRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxsellerdetailsrequest/apex-class-commercetax-taxsellerdetailsrequest.md#taxsellerdetailsrequest-class)

### `transactionDate`

The date that the tax transaction occurred.

#### Signature

`global Datetime transactionDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

## TaxTransactionRequest Methods

The following are methods for `TaxTransactionRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `TaxTransactionRequest` by determining the equality of external objects in a list. This method is dynamic and based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `TaxTransactionRequest` by determining the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a value to a string.


### `equals(obj)`

Maintains the integrity of lists of type `TaxTransactionRequest` by determining the equality of external objects in a list. This method is dynamic and based on the `equals()` method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type: Object


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `TaxTransactionRequest` by determining the uniqueness of the external object records in a list.

#### Signature

`global Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `toString()`

Converts a value to a string.

#### Signature

`global String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

