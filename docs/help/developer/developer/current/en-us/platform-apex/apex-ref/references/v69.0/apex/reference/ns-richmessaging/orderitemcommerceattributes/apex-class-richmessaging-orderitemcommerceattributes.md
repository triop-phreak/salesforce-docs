---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0efd79797729609583ae4f295456786f97ee3ea4aab81952b95df38189863599
title: OrderItemCommerceAttributes Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/orderitemcommerceattributes/apex-class-richmessaging-orderitemcommerceattributes.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-orderitemcommerceattributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ced910da0dc51fb13a23e362f67ee91bd9caa5f9d3f275ccaedfbbd9f23e41b8
products:
  - Salesforce Platform
---

# OrderItemCommerceAttributes Class

Represents the commerce attributes of an order item.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[OrderItemCommerceAttributes Properties](#orderitemcommerceattributes-properties)**  


## OrderItemCommerceAttributes Properties

The following are properties for `OrderItemCommerceAttributes`.

-   **[retailerId](#retailerid)**  


    The retailer ID of the order item.

-   **[retailerIdValue](#retaileridvalue)**  


    The retailer ID variable for the order item.

-   **[category](#category)**  


    The category of the order item.

-   **[categoryValue](#categoryvalue)**  


    The category variable for the order item.

-   **[importer](#importer)**  


    The importer information of the order item.

-   **[importerValue](#importervalue)**  


    The importer variable for the order item.


### `retailerId`

The retailer ID of the order item.

#### Signature

`public String retailerId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `retailerIdValue`

The retailer ID variable for the order item.

#### Signature

`public String retailerIdValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `category`

The category of the order item.

#### Signature

`public String category {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `categoryValue`

The category variable for the order item.

#### Signature

`public RichMessaging.OrderItemCategory categoryValue {get; set;}`



#### Property Value

Type: [RichMessaging.OrderItemCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/orderitemcategory/apex-enum-richmessaging-orderitemcategory.md)

### `importer`

The importer information of the order item.

#### Signature

`public RichMessaging.OrderItemImporter importer {get; set;}`



#### Property Value

Type: [RichMessaging.OrderItemImporter](https://developer.salesforce.com/docs/platform/apex-ref/references/orderitemimporter/apex-class-richmessaging-orderitemimporter.md#orderitemimporter-class)

### `importerValue`

The importer variable for the order item.

#### Signature

`public RichMessaging.OrderItemImporter importerValue {get; set;}`



#### Property Value

Type: [RichMessaging.OrderItemImporter](https://developer.salesforce.com/docs/platform/apex-ref/references/orderitemimporter/apex-class-richmessaging-orderitemimporter.md#orderitemimporter-class)

