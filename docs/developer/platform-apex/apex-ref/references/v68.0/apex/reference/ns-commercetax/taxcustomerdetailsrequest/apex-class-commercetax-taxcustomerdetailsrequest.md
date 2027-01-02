---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 515ca4f4f799262b49625e358cb399d6a48827cd43c78a66134f3b7084c34487
title: TaxCustomerDetailsRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/taxcustomerdetailsrequest/apex-class-commercetax-taxcustomerdetailsrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-taxcustomerdetailsrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f0a9a8fb35521e245e1bdea31e91b5c98a0b4d7f61e8b9123ebeb2b0cd9322d
products:
  - Salesforce Platform
---

# TaxCustomerDetailsRequest Class

Contains customer details used in tax calculation.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)





-   **[TaxCustomerDetailsRequest Constructors](#taxcustomerdetailsrequest-constructors)**  


    Learn more about the available constructors with the `TaxCustomerDetailsRequest` class.

-   **[TaxCustomerDetailsRequest Properties](#taxcustomerdetailsrequest-properties)**  


    Learn more about the available properties with the `TaxCustomerDetailsRequest` class.

-   **[TaxCustomerDetailsRequest Methods](#taxcustomerdetailsrequest-methods)**  


    Learn more about the available methods with the `TaxCustomerDetailsRequest` class.


## TaxCustomerDetailsRequest Constructors

Learn more about the available constructors with the `TaxCustomerDetailsRequest` class.

The `TaxCustomerDetailsRequest` class includes these constructors.

-   **[TaxCustomerDetailsRequest(accountId, code, exemptionNo, exemptionReason)](#taxcustomerdetailsrequestaccountid-code-exemptionno-exemptionreason)**  


    Initializes the `TaxCustomerDetailsRequest` object. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `TaxCustomerDetailsRequest(accountId, code, exemptionNo, exemptionReason)`

Initializes the `TaxCustomerDetailsRequest` object. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global TaxCustomerDetailsRequest(String accountId, String code, String exemptionNo, String exemptionReason)`



#### Parameters

-   **_accountId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The customer account ID for the line items sent for tax calculation.

-   **_code_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The tax code used during tax calculation.

-   **_exemptionNo_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The exemption number applied to any tax exempt line items.

-   **_exemptionReason_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The reason that certain line items are tax exempt.

-   **_taxCertificateId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of the tax certificate used in tax calculation.


## TaxCustomerDetailsRequest Properties

Learn more about the available properties with the `TaxCustomerDetailsRequest` class.

The `TaxCustomerDetailsRequest` class includes these properties.

-   **[accountId](#accountid)**  


    Customer account that contains the line items sent for tax calculation.

-   **[code](#code)**  


    Tax code used during tax calculation.

-   **[exemptionNo](#exemptionno)**  


    Number used to qualify a line item for tax exemption.

-   **[exemptionReason](#exemptionreason)**  


    Reason why a line item qualifies for tax exemption.

-   **[taxCertificateId](#taxcertificateid)**  


    ID of a tax certificate used for tax calculation.


### `accountId`

Customer account that contains the line items sent for tax calculation.

#### Signature

`global String accountId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `code`

Tax code used during tax calculation.

#### Signature

`global String code {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `exemptionNo`

Number used to qualify a line item for tax exemption.

#### Signature

`global String exemptionNo {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `exemptionReason`

Reason why a line item qualifies for tax exemption.

#### Signature

`global String exemptionReason {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `taxCertificateId`

ID of a tax certificate used for tax calculation.

#### Signature

`global String taxCertificateId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## TaxCustomerDetailsRequest Methods

Learn more about the available methods with the `TaxCustomerDetailsRequest` class.

The `TaxCustomerDetailsRequest` class includes these methods.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `TaxCustomerDetailsRequest` by determining the equality of external objects in a list. This method is dynamic and based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `TaxCustomerDetailsRequest` by determining the uniqueness of the external objects in a list.

-   **[toString()](#tostring)**  


    Converts a value to a string.


### `equals(obj)`

Maintains the integrity of lists of type `TaxCustomerDetailsRequest` by determining the equality of external objects in a list. This method is dynamic and based on the `equals()` method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `TaxCustomerDetailsRequest` by determining the uniqueness of the external objects in a list.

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

