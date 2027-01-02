---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 192953d4334721a065962a3e8bb9c0a997297596739796e382f57ac3f580093a
title: TaxLineItemRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/taxlineitemrequest/apex-class-commercetax-taxlineitemrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-taxlineitemrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da7fb8605ecca8f7a659e8ff32dc361c139282704945a6dd295a036162fc3bc0
products:
  - Salesforce Platform
---

# TaxLineItemRequest Class

Contains line item details of a tax request.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

-   **[TaxLineItemRequest Constructors](#taxlineitemrequest-constructors)**  


    Learn more about the constructors available with the `TaxLineItemRequest` class.

-   **[TaxLineItemRequest Properties](#taxlineitemrequest-properties)**  


    Learn more about the available properties with the `TaxLineItemRequest` class.

-   **[TaxLineItemRequest Methods](#taxlineitemrequest-methods)**  


    Learn more about the available methods with the `TaxLineItemRequest` class.


## TaxLineItemRequest Constructors

Learn more about the constructors available with the `TaxLineItemRequest` class.

The `TaxLineItemRequest` class includes these constructors.

-   **[TaxLineItemRequest(addresses, amount, description, productCode, quantity, lineNumber, taxCode, effectiveDate)](#taxlineitemrequestaddresses-amount-description-productcode-quantity-linenumber-taxcode-effectivedate)**  


    Initializes the request for the tax line item. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `TaxLineItemRequest(addresses, amount, description, productCode, quantity, lineNumber, taxCode, effectiveDate)`

Initializes the request for the tax line item. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global TaxLineItemRequest(commercetax.LineTaxAddressesRequest addresses, Double amount, String description, String productCode, Double quantity, String lineNumber, String taxCode, Datetime effectiveDate)`

#### Parameters

-   **_addresses_**:

    Type: [LineTaxAddressesRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/linetaxaddressesrequest/apex-class-commercetax-linetaxaddressesrequest.md#linetaxaddressesrequest-class)

    Information about

    the addresses applied to each line item in a tax calculation request.

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    Total amount (in

    a given currency) represented by a line item sent for tax calculation.

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    User-defined description

    for a tax line item.

-   **_productCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Catalog code

    for the product represented by the tax line item.

-   **_quantity_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    Number of units of a given product that the tax line item represents.

-   **_lineNumber_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Unique number used to identify a tax line item.

-   **_taxCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Code used to identify how tax is calculated

    for a tax line item.

-   **_effectiveDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    This is a user-defined date used for reporting only. For negative invoice lines, this parameter represents the invoice date from the original invoice. In other cases, it represents the date when the tax transaction takes effect on the line item. The previous tax transaction type is always `Debit` for negative invoice lines.


## TaxLineItemRequest Properties

Learn more about the available properties with the `TaxLineItemRequest` class.

The `TaxLineItemRequest` class includes these properties.

-   **[addresses](#addresses)**  


    Contains the list of addresses of a line item.

-   **[amount](#amount)**  


    Total amount (in a given currency) represented by a line item sent for tax calculation.

-   **[customTaxAttributes](#customtaxattributes)**  


    Customised tax contract to include additional attributes at the line item level.

-   **[description](#description)**  


    User-defined description for a tax line item.

-   **[effectiveDate](#effectivedate)**  


    The date that a tax transaction takes effect on a line item. This is a user-defined date used for reporting only.

-   **[lineNumber](#linenumber)**  


    Unique number used to identify a tax line item.

-   **[productCode](#productcode)**  


    Catalog code for the product represented by the tax line item.

-   **[productSKU](#productsku)**  


    Unique identifier of a product that can be used to identify products that are exempted from tax.

-   **[quantity](#quantity)**  


    Number of units of a given product that the tax line item represents.

-   **[referenceDocumentCode](#referencedocumentcode)**  


    Identifier that combines the original invoice ID, previous tax transaction type, and tax engine ID, used in tax calculations for negative invoice lines.

-   **[taxCode](#taxcode)**  


    Code used to identify how tax is calculated for a tax line item.


### `addresses`

Contains the list of addresses of a line item.

#### Signature

`public commercetax.LineTaxAddressesRequest addresses {get; set;}`



#### Property Value

Type: [commercetax.LineTaxAddressesRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/linetaxaddressesrequest/apex-class-commercetax-linetaxaddressesrequest.md#linetaxaddressesrequest-class)

### `amount`

Total amount (in a given currency) represented by a line item sent for tax calculation.

#### Signature

`global Double amount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `customTaxAttributes`

Customised tax contract to include additional attributes at the line item level.

#### Signature

`global commercetax.TaxLineItemRequest customTaxAttributes {get; set;}`



#### Property Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object>

### `description`

User-defined description for a tax line item.

#### Signature

`global String description {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `effectiveDate`

The date that a tax transaction takes effect on a line item. This is a user-defined date used for reporting only.

#### Signature

`global Datetime effectiveDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `lineNumber`

Unique number used to identify a tax line item.

#### Signature

`global String lineNumber {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `productCode`

Catalog code for the product represented by the tax line item.

#### Signature

`global String productCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `productSKU`

Unique identifier of a product that can be used to identify products that are exempted from tax.

#### Signature

`global String productSKU {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `quantity`

Number of units of a given product that the tax line item represents.

#### Signature

`global Double quantity {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `referenceDocumentCode`

Identifier that combines the original invoice ID, previous tax transaction type, and tax engine ID, used in tax calculations for negative invoice lines.

For example, a referenceDocumentCode parameter value `3ttxx00000004Bh_Debit-4wAxx0000000001EAA` indicates `3ttxx00000004Bh` is the original invoice ID and `4wAxx0000000001EAA` is the tax engine ID. The previous tax transaction type is always `Debit` for negative invoice lines.

#### Signature

`global String referenceDocumentCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `taxCode`

Code used to identify how tax is calculated for a tax line item.

#### Signature

`global String taxCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## TaxLineItemRequest Methods

Learn more about the available methods with the `TaxLineItemRequest` class.

The `TaxLineItemRequest` class includes these methods.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `TaxLineItemRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `TaxLineItemRequest` by determining the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a value to a string.


### `equals(obj)`

Maintains the integrity of lists of type `TaxLineItemRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `TaxLineItemRequest` by determining the uniqueness of the external object records in a list.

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

