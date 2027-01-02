---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 057935516e80c1ebf3e6a09663165ed40c639c5f4823d666cb69b8e248d3ac1a
title: OrderItemImporter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/orderitemimporter/apex-class-richmessaging-orderitemimporter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-orderitemimporter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0b9b6e54cc8b08e2622a9a5ccfc6ba41035db501c2778c8d08b323f7c3f4d4e
products:
  - Salesforce Platform
---

# OrderItemImporter Class

Represents the importer information for an order item.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[OrderItemImporter Properties](#orderitemimporter-properties)**  


## OrderItemImporter Properties

The following are properties for `OrderItemImporter`.

-   **[countryOfOrigin](#countryoforigin)**  


    The country of origin for the imported order item.

-   **[countryOfOriginValue](#countryoforiginvalue)**  


    The country of origin variable for the imported order item.

-   **[name](#name)**  


    The name of the importer.

-   **[nameValue](#namevalue)**  


    The name variable of the importer.

-   **[address](#address)**  


    The address of the importer.

-   **[addressValue](#addressvalue)**  


    The address variable of the importer.


### `countryOfOrigin`

The country of origin for the imported order item.

#### Signature

`public String countryOfOrigin {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `countryOfOriginValue`

The country of origin variable for the imported order item.

#### Signature

`public String countryOfOriginValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `name`

The name of the importer.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `nameValue`

The name variable of the importer.

#### Signature

`public String nameValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `address`

The address of the importer.

#### Signature

`public RichMessaging.Address address {get; set;}`



#### Property Value

Type: [RichMessaging.Address](https://developer.salesforce.com/docs/platform/apex-ref/references/address/apex-class-richmessaging-address.md#address-class)

### `addressValue`

The address variable of the importer.

#### Signature

`public RichMessaging.Address addressValue {get; set;}`



#### Property Value

Type: [RichMessaging.Address](https://developer.salesforce.com/docs/platform/apex-ref/references/address/apex-class-richmessaging-address.md#address-class)

