---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2d18eee1ab92cffc5ba5f73645e1554255fdb0752f69e4ab2445a9eeb42b321
title: EnhancedPaymentDataInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/enhancedpaymentdatainput/apex-class-commercepayments-enhancedpaymentdatainput.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-enhancedpaymentdatainput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f73ae944b304c41c19b13870f98141b384813022415d298857c1130c7750be75
products:
  - Salesforce Platform
---

# EnhancedPaymentDataInput Class

Sends enhanced payment data, including Level 2 and Level 3 fields, to the gateway adapter as part of the service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

Supported only for third-party payment gateways; not supported for native payments.



-   **[EnhancedPaymentDataInput Properties](#enhancedpaymentdatainput-properties)**  

-   **[EnhancedPaymentDataInput Methods](#enhancedpaymentdatainput-methods)**  


## EnhancedPaymentDataInput Properties

The following are properties for `EnhancedPaymentDataInput`.

-   **[additionalAttributes](#additionalattributes)**  


    Map of gateway-specific or custom fields.

-   **[discountAmount](#discountamount)**  


    Discount amount.

-   **[dutyAmount](#dutyamount)**  


    The total amount charged as duty or import or export tariffs on the transaction.

-   **[invoiceNumber](#invoicenumber)**  


    Invoice number associated with the payment.

-   **[lineItems](#lineitems)**  


    Collection of individual line items associated with the payment.

-   **[referenceId](#referenceid)**  


    Customer reference or identifier.

-   **[salesTaxAmount](#salestaxamount)**  


    Sales tax amount.

-   **[shipFromZip](#shipfromzip)**  


    Origin postal code.

-   **[shipToCountry](#shiptocountry)**  


    Destination country code.

-   **[shipToZip](#shiptozip)**  


    Destination postal code.

-   **[shippingAmount](#shippingamount)**  


    Shipping or freight amount.

-   **[taxRate](#taxrate)**  


    Percentage rate of tax applied to the transaction or line item.

-   **[totalTaxAmount](#totaltaxamount)**  


    Total tax amount for the transaction.


### `additionalAttributes`

Map of gateway-specific or custom fields.

#### Signature

`public Map<String,String> additionalAttributes {get; set;}`



#### Property Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### `discountAmount`

Discount amount.

#### Signature

`public Double discountAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `dutyAmount`

The total amount charged as duty or import or export tariffs on the transaction.

#### Signature

`public Double dutyAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `invoiceNumber`

Invoice number associated with the payment.

#### Signature

`public String invoiceNumber {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `lineItems`

Collection of individual line items associated with the payment.

#### Signature

`public List<commercepayments.LineItemInput> lineItems {get; set;}`



#### Property Value

Type: List\<commercepayments.[LineItemInput](https://developer.salesforce.com/docs/platform/apex-ref/references/lineiteminput/apex-class-commercepayments-lineiteminput.md#lineiteminput-class)>

### `referenceId`

Customer reference or identifier.

#### Signature

`public String referenceId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `salesTaxAmount`

Sales tax amount.

#### Signature

`public Double salesTaxAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `shipFromZip`

Origin postal code.

#### Signature

`public String shipFromZip {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `shipToCountry`

Destination country code.

#### Signature

`public String shipToCountry {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `shipToZip`

Destination postal code.

#### Signature

`public String shipToZip {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `shippingAmount`

Shipping or freight amount.

#### Signature

`public Double shippingAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `taxRate`

Percentage rate of tax applied to the transaction or line item.

#### Signature

`public Double taxRate {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `totalTaxAmount`

Total tax amount for the transaction.

#### Signature

`public Double totalTaxAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

## EnhancedPaymentDataInput Methods

The following are methods for `EnhancedPaymentDataInput`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `EnhancedPaymentDataInput` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `EnhancedPaymentDataInput`.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### `equals(obj)`

Maintains the integrity of lists of type `EnhancedPaymentDataInput` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

#### Signature

`public Boolean equals(Object obj)`



#### Parameters

-   **_obj_**: Type: Object External object whose key is to be validated.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `EnhancedPaymentDataInput`.

#### Signature

`public Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `toString()`

Converts a date to a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

