---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cabab64c003f5139ab9ab9928e1c8404a437fc67900d26c82aabc4af7d07665
title: CalculateTaxRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/calculatetaxrequest/apex-class-commercetax-calculatetaxrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-calculatetaxrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a443300cc78bb94fddc6a8e02c6619b62f7ee745b4166a54aab002ed715e9e48
products:
  - Salesforce Platform
---

# CalculateTaxRequest Class

Represents a request to an external tax engine to calculate tax. Extends the [TaxTransactionRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxtransactionrequest/apex-class-commercetax-taxtransactionrequest.md#taxtransactionrequest-class) class and is the top-level request class.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Usage

Keep these considerations in mind when you use this class.

-   If the `shouldVoidTax` property value is set to `true`, then the operation returns a response with `documentCode` property value updated to `referenceDocumentCode` property value that was originally sent in the request payload. The response also includes the `taxTransactionType` property value as `Void`. This indicates that the document specified in the `referenceDocumentCode` property value is voided.
-   If document is locked or you can't void the tax transaction for any reason, then you can use the Tax Calculation request to perform another transaction such as a Credit Tax request. In this scenario, the response includes the `documentCode` property value that was sent in the request payload.
-   If the document that's mentioned in the `referenceDocumentCode` property value isn't available in the tax engine, then an error response occurs with ResultCode value as `ReferenceDocumentCodeMissing`.

## Example

See [TaxEngineAdapter Example Implementation](https://developer.salesforce.com/docs/platform/apex-ref/references/taxengineadapter/apex-interface-commercetax-taxengineadapter.md#taxengineadapter-example-implementation) for more details on how to access information from the `CalculateTaxRequest` class.

-   **[CalculateTaxRequest Constructors](#calculatetaxrequest-constructors)**  


    Learn more about the constructors that are available with the `CalculateTaxRequest` class. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

-   **[CalculateTaxRequest Properties](#calculatetaxrequest-properties)**  


    Learn more about the available properties with the `CalculateTaxRequest` class.

-   **[CalculateTaxRequest Methods](#calculatetaxrequest-methods)**  


    Learn more about the available methods with the `CalculateTaxRequest` class.


## CalculateTaxRequest Constructors

Learn more about the constructors that are available with the `CalculateTaxRequest` class. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

The `CalculateTaxRequest` class includes these constructors.

-   **[CalculateTaxRequest(taxType)](#calculatetaxrequesttaxtype)**  


    This constructor is intended for test usage only and throws an exception if used outside of the Apex test context.


### `CalculateTaxRequest(taxType)`

This constructor is intended for test usage only and throws an exception if used outside of the Apex test context.

#### Signature

`global CalculateTaxRequest(commercetax.CalculateTaxType taxType)`



#### Parameters

-   **_taxType_**:

    Type: [CalculateTaxType](https://developer.salesforce.com/docs/platform/apex-ref/references/calculatetaxtype/apex-enum-commercetax-calculatetaxtype.md)

    Indicates whether the tax calculation is for estimated tax or actual tax.


## CalculateTaxRequest Properties

Learn more about the available properties with the `CalculateTaxRequest` class.

The `CalculateTaxRequest` class includes these properties.

-   **[isCommit](#iscommit)**  


    Indicates whether the tax calculation has to be committed or reported to government authorities.

-   **[isHeaderTaxRequested](#isheadertaxrequested)**  


    Indicates whether header tax is enabled in the tax engine (`true`) or not (`false`).

-   **[shouldVoidTax](#shouldvoidtax)**  


    Indicates whether to void the tax transaction associated with a document that's mentioned in the `referenceDocumentCode` property value with `taxType` property value set to `Actual` and `isCommit` property value set to `true`.

-   **[taxTransactionType](#taxtransactiontype)**  


    Shows whether the tax transaction is for a credit or debit transaction.

-   **[taxType](#taxtype)**  


    Shows whether the tax calculation is for estimated or actual tax wherein only actual tax can be submitted.


### `isCommit`

Indicates whether the tax calculation has to be committed or reported to government authorities.

#### Signature

`global Boolean isCommit {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `isHeaderTaxRequested`

Indicates whether header tax is enabled in the tax engine (`true`) or not (`false`).

#### Signature

`global Boolean isHeaderTaxRequested {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `shouldVoidTax`

Indicates whether to void the tax transaction associated with a document that's mentioned in the `referenceDocumentCode` property value with `taxType` property value set to `Actual` and `isCommit` property value set to `true`.

#### Signature

`global commercetax.CalculateTaxType shouldVoidTax {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `taxTransactionType`

Shows whether the tax transaction is for a credit or debit transaction.

#### Signature

`global commercetax.TaxTransactionType taxTransactionType {get; set;}`



#### Property Value

Type: [TaxTransactionType](https://developer.salesforce.com/docs/platform/apex-ref/references/taxtransactiontype/apex-enum-commercetax-taxtransactiontype.md)

### `taxType`

Shows whether the tax calculation is for estimated or actual tax wherein only actual tax can be submitted.

#### Signature

`global commercetax.CalculateTaxType taxType {get; set;}`



#### Property Value

Type: [CalculateTaxType](https://developer.salesforce.com/docs/platform/apex-ref/references/calculatetaxtype/apex-enum-commercetax-calculatetaxtype.md)

## CalculateTaxRequest Methods

Learn more about the available methods with the `CalculateTaxRequest` class.

The `CalculateTaxRequest` class includes these methods.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `CalculateTaxRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `CalculateTaxRequest` by determining the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a value to a string.


### `equals(obj)`

Maintains the integrity of lists of type `CalculateTaxRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `CalculateTaxRequest` by determining the uniqueness of the external object records in a list.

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

