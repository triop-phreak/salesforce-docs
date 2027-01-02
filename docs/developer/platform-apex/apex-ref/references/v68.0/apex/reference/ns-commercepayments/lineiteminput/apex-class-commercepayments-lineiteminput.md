---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00e39a12f00b983f260510719e6424e245602ef0c8f592113072dadf999e17ec
title: LineItemInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/lineiteminput/apex-class-commercepayments-lineiteminput.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-lineiteminput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f63fef4e7fea96d8bdab7960f7614d8cb2f95597c5d09fab030a5614cb02e89f
products:
  - Salesforce Platform
---

# LineItemInput Class

Sends the list of individual line items associated with the payment to the gateway adapter.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)





-   **[LineItemInput Properties](#lineiteminput-properties)**  

-   **[LineItemInput Methods](#lineiteminput-methods)**  


## LineItemInput Properties

The following are properties for `LineItemInput`.

-   **[additionalAttributes](#additionalattributes)**  


    Map of additional attributes.

-   **[commodityCode](#commoditycode)**  


    Commodity code.

-   **[description](#description)**  


    Description of the product.

-   **[discount](#discount)**  


    Discount applied to the line item level.

-   **[discountIndicator](#discountindicator)**  


    Specifies whether a discount was applied to the specific line item.

-   **[dutyAmount](#dutyamount)**  


    Duty or tariff applied specifically to a item (not the whole order).

-   **[grossNetIndicator](#grossnetindicator)**  


    Specifies if the line item amount is Gross (before discounts) or Net (after discounts).

-   **[lineItemId](#lineitemid)**  


    Line item identifier. Specify when multiple items are present.

-   **[lineItemTotal](#lineitemtotal)**  


    Total amount for that line item.

-   **[name](#name)**  


    Product or service name.

-   **[quantity](#quantity)**  


    Quantity purchased.

-   **[shippingAmount](#shippingamount)**  


    Shipping or freight cost allocated to that line item.

-   **[sku](#sku)**  


    SKU or product code.

-   **[taxAmount](#taxamount)**  


    Line-level tax amount.

-   **[taxRate](#taxrate)**  


    Tax percentage applied to that specific line item.

-   **[unitPrice](#unitprice)**  


    Unit price.

-   **[uom](#uom)**  


    Unit of measure. For example, EA, HRS, and KG.


### `additionalAttributes`

Map of additional attributes.

#### Signature

`public Map<String,String> additionalAttributes {get; set;}`



#### Property Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### `commodityCode`

Commodity code.

#### Signature

`public String commodityCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `description`

Description of the product.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `discount`

Discount applied to the line item level.

#### Signature

`public Double discount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `discountIndicator`

Specifies whether a discount was applied to the specific line item.

#### Signature

`public Boolean discountIndicator {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `dutyAmount`

Duty or tariff applied specifically to a item (not the whole order).

#### Signature

`public Double dutyAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `grossNetIndicator`

Specifies if the line item amount is Gross (before discounts) or Net (after discounts).

#### Signature

`public String grossNetIndicator {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `lineItemId`

Line item identifier. Specify when multiple items are present.

#### Signature

`public String lineItemId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `lineItemTotal`

Total amount for that line item.

#### Signature

`public Double lineItemTotal {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `name`

Product or service name.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `quantity`

Quantity purchased.

#### Signature

`public Integer quantity {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `shippingAmount`

Shipping or freight cost allocated to that line item.

#### Signature

`public Double shippingAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `sku`

SKU or product code.

#### Signature

`public String sku {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `taxAmount`

Line-level tax amount.

#### Signature

`public Double taxAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `taxRate`

Tax percentage applied to that specific line item.

#### Signature

`public Double taxRate {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `unitPrice`

Unit price.

#### Signature

`public Double unitPrice {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `uom`

Unit of measure. For example, EA, HRS, and KG.

#### Signature

`public String uom {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## LineItemInput Methods

The following are methods for `LineItemInput`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `LineItemInput` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `LineItemInput`.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### `equals(obj)`

Maintains the integrity of lists of type `LineItemInput` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

#### Signature

`public Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `LineItemInput`.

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

